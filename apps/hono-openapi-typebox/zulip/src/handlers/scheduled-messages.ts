import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ScheduledMessageSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  NonExistingChannelIdErrorSchema,
  RequiredContentSchema,
  SimpleSuccessResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const scheduledMessagesHandler = new Hono()
  .get(
    '/scheduled_messages',
    describeRoute({
      operationId: 'get-scheduled-messages',
      tags: ['scheduled_messages'],
      summary: 'Get scheduled messages',
      description:
        'Fetch all [scheduled messages](/help/schedule-a-message) for\nthe current user.\n\nScheduled messages are messages the user has scheduled to be\nsent in the future via the send later feature.\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        scheduled_messages: Type.Optional(
                          Type.Array(ScheduledMessageSchema, {
                            description:
                              "Returns all of the current user's undelivered scheduled\nmessages, ordered by `scheduled_delivery_timestamp`\n(ascending).\n",
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            result: 'success',
                            msg: '',
                            scheduled_messages: [
                              {
                                scheduled_message_id: 27,
                                to: 14,
                                type: 'stream',
                                content: 'Hi',
                                rendered_content: '<p>Hi</p>',
                                topic: 'Introduction',
                                scheduled_delivery_timestamp: 1681662420,
                                failed: false,
                              },
                            ],
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scheduled_messages',
    describeRoute({
      operationId: 'create-scheduled-message',
      tags: ['scheduled_messages'],
      summary: 'Create a scheduled message',
      description:
        'Create a new [scheduled message](/help/schedule-a-message).\n\n**Changes**: In Zulip 7.0 (feature level 184), moved support for\n[editing a scheduled message](/api/update-scheduled-message) to a\nseparate API endpoint, which removed the `scheduled_message_id`\nparameter from this endpoint.\n\nNew in Zulip 7.0 (feature level 179).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        scheduled_message_id: Type.Optional(
                          Type.Integer({
                            description:
                              'The unique ID of the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [{ msg: '', scheduled_message_id: 42, result: 'success' }],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      NonExistingChannelIdErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for when a channel message is scheduled\nto be sent to a channel that does not exist:\n',
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for when a direct message is scheduled\nto be sent to a user that does not exist:\n',
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Invalid user ID 10', result: 'error' },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union(
            [
              Type.Literal('direct'),
              Type.Literal('channel'),
              Type.Literal('stream'),
              Type.Literal('private'),
            ],
            {
              description:
                'The type of scheduled message to be sent. `"direct"` for a direct\nmessage and `"stream"` or `"channel"` for a channel message.\n\nNote that, while `"private"` is supported for scheduling direct\nmessages, clients are encouraged to use to the modern convention of\n`"direct"` to indicate this message type, because support for\n`"private"` may eventually be removed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate the type of a channel\nmessage.\n',
              examples: ['direct'],
            },
          ),
          to: Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ],
            {
              description:
                "The scheduled message's tentative target audience.\n\nFor channel messages, the integer ID of the channel.\nFor direct messages, a list containing integer user IDs.\n",
              examples: [[9, 10]],
            },
          ),
          content: RequiredContentSchema,
          topic: Type.Optional(
            Type.String({
              description:
                'The topic of the message. Only required for channel messages\n(`"type": "stream"` or `"type": "channel"`), ignored otherwise.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
              examples: ['Castle'],
            }),
          ),
          scheduled_delivery_timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          read_by_sender: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scheduled_messages/:scheduled_message_id',
    describeRoute({
      operationId: 'delete-scheduled-message',
      tags: ['scheduled_messages'],
      summary: 'Delete a scheduled message',
      description:
        'Delete, and therefore cancel sending, a previously [scheduled\nmessage](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'A typical failed JSON response for when no scheduled message exists\nwith the provided ID:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Scheduled message does not exist',
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scheduled_message_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scheduled_messages/:scheduled_message_id',
    describeRoute({
      operationId: 'update-scheduled-message',
      tags: ['scheduled_messages'],
      summary: 'Edit a scheduled message',
      description:
        'Edit an existing [scheduled message](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 184).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false, examples: [{ result: 'success', msg: '' }] },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      NonExistingChannelIdErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for when a channel message is scheduled\nto be sent to a channel that does not exist:\n',
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for when a direct message is scheduled\nto be sent to a user that does not exist:\n',
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Invalid user ID 10', result: 'error' },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'A typical failed JSON response for when no scheduled message exists\nwith the provided ID:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Scheduled message does not exist',
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scheduled_message_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('direct'),
                Type.Literal('channel'),
                Type.Literal('stream'),
                Type.Literal('private'),
              ],
              {
                description:
                  'The type of scheduled message to be sent. `"direct"` for a direct\nmessage and `"stream"` or `"channel"` for a channel message.\n\nWhen updating the type of the scheduled message, the `to` parameter\nis required. And, if updating the type of the scheduled message to\n`"stream"`/`"channel"`, then the `topic` parameter is also required.\n\nNote that, while `"private"` is supported for scheduling direct\nmessages, clients are encouraged to use to the modern convention of\n`"direct"` to indicate this message type, because support for\n`"private"` may eventually be removed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate the type of a channel\nmessage.\n',
                examples: ['stream'],
              },
            ),
          ),
          to: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              ],
              {
                description:
                  "The scheduled message's tentative target audience.\n\nFor channel messages, the integer ID of the channel.\nFor direct messages, a list containing integer user IDs.\n\nRequired when updating the `type` of the scheduled message.\n",
                examples: [11],
              },
            ),
          ),
          content: Type.Optional(
            Type.String({
              description:
                'The updated content of the scheduled message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n',
              examples: ['Hello'],
            }),
          ),
          topic: Type.Optional(
            Type.String({
              description:
                'The updated topic of the scheduled message.\n\nRequired when updating the `type` of the scheduled message to\n`"stream"` or `"channel"`. Ignored when the existing or updated\n`type` of the scheduled message is `"direct"` (or `"private"`).\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
              examples: ['Castle'],
            }),
          ),
          scheduled_delivery_timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
