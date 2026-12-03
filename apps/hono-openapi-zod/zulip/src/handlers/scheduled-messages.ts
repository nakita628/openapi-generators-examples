import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ScheduledMessageSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  NonExistingChannelIdErrorSchema,
  RequiredContentSchema,
  SimpleSuccessResponse,
} from '../components'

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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      scheduled_messages: z
                        .array(ScheduledMessageSchema)
                        .meta({
                          description:
                            "Returns all of the current user's undelivered scheduled\nmessages, ordered by `scheduled_delivery_timestamp`\n(ascending).\n",
                        })
                        .exactOptional(),
                    })
                    .meta({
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
                    }),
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      scheduled_message_id: z
                        .int()
                        .meta({
                          description:
                            'The unique ID of the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ examples: [{ msg: '', scheduled_message_id: 42, result: 'success' }] }),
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
                z.xor([
                  z.intersection(
                    NonExistingChannelIdErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A typical failed JSON response for when a channel message is scheduled\nto be sent to a channel that does not exist:\n',
                      }),
                  ),
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A typical failed JSON response for when a direct message is scheduled\nto be sent to a user that does not exist:\n',
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Invalid user ID 10', result: 'error' },
                        ],
                      }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        type: z
          .enum(['direct', 'channel', 'stream', 'private'])
          .meta({
            description:
              'The type of scheduled message to be sent. `"direct"` for a direct\nmessage and `"stream"` or `"channel"` for a channel message.\n\nNote that, while `"private"` is supported for scheduling direct\nmessages, clients are encouraged to use to the modern convention of\n`"direct"` to indicate this message type, because support for\n`"private"` may eventually be removed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate the type of a channel\nmessage.\n',
            examples: ['direct'],
          }),
        to: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ])
          .meta({
            description:
              "The scheduled message's tentative target audience.\n\nFor channel messages, the integer ID of the channel.\nFor direct messages, a list containing integer user IDs.\n",
            examples: [[9, 10]],
          }),
        content: RequiredContentSchema,
        topic: z
          .string()
          .meta({
            description:
              'The topic of the message. Only required for channel messages\n(`"type": "stream"` or `"type": "channel"`), ignored otherwise.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
            examples: ['Castle'],
          })
          .exactOptional(),
        scheduled_delivery_timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'The UNIX timestamp for when the message will be sent,\nin UTC seconds.\n',
            examples: [3165826990],
          }),
        read_by_sender: z
          .stringbool()
          .meta({
            description:
              'Whether the message should be initially marked read by its\nsender. If unspecified, the server uses a heuristic based\non the client name and the recipient.\n\n**Changes**: New in Zulip 8.0 (feature level 236).\n',
            examples: [true],
          })
          .exactOptional(),
      }),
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
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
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
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        scheduled_message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                    })
                    .meta({ examples: [{ result: 'success', msg: '' }] }),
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
                z.xor([
                  z.intersection(
                    NonExistingChannelIdErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A typical failed JSON response for when a channel message is scheduled\nto be sent to a channel that does not exist:\n',
                      }),
                  ),
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A typical failed JSON response for when a direct message is scheduled\nto be sent to a user that does not exist:\n',
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Invalid user ID 10', result: 'error' },
                        ],
                      }),
                  ),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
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
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        scheduled_message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        type: z
          .enum(['direct', 'channel', 'stream', 'private'])
          .meta({
            description:
              'The type of scheduled message to be sent. `"direct"` for a direct\nmessage and `"stream"` or `"channel"` for a channel message.\n\nWhen updating the type of the scheduled message, the `to` parameter\nis required. And, if updating the type of the scheduled message to\n`"stream"`/`"channel"`, then the `topic` parameter is also required.\n\nNote that, while `"private"` is supported for scheduling direct\nmessages, clients are encouraged to use to the modern convention of\n`"direct"` to indicate this message type, because support for\n`"private"` may eventually be removed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate the type of a channel\nmessage.\n',
            examples: ['stream'],
          })
          .exactOptional(),
        to: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ])
          .meta({
            description:
              "The scheduled message's tentative target audience.\n\nFor channel messages, the integer ID of the channel.\nFor direct messages, a list containing integer user IDs.\n\nRequired when updating the `type` of the scheduled message.\n",
            examples: [11],
          })
          .exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The updated content of the scheduled message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n',
            examples: ['Hello'],
          })
          .exactOptional(),
        topic: z
          .string()
          .meta({
            description:
              'The updated topic of the scheduled message.\n\nRequired when updating the `type` of the scheduled message to\n`"stream"` or `"channel"`. Ignored when the existing or updated\n`type` of the scheduled message is `"direct"` (or `"private"`).\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
            examples: ['Castle'],
          })
          .exactOptional(),
        scheduled_delivery_timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The UNIX timestamp for when the message will be sent,\nin UTC seconds.\n\nRequired when updating a scheduled message that the server\nhas already tried and failed to send. This state is indicated\nwith `"failed": true` in `scheduled_messages` objects; see\nresponse description at\n[`GET /scheduled_messages`](/api/get-scheduled-messages#response).\n',
            examples: [3165826990],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
