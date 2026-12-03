import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ChannelIntegrationMessageEggSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
  PublicChannelAccountSchema,
  PublicChannelAccountEggSchema,
  PublicChannelAccountStagingTokenSchema,
  PublicChannelAccountStagingTokenUpdateRequestSchema,
  PublicChannelAccountUpdateRequestSchema,
  PublicChannelIntegrationChannelSchema,
  PublicChannelIntegrationChannelCreateSchema,
  PublicChannelIntegrationChannelPatchSchema,
  PublicChannelIntegrationMessageUpdateRequestSchema,
  PublicConversationsMessageSchema,
  ErrorResponse,
} from '../components'

export const conversationsHandler = new Hono()
  .get(
    '/conversations/custom-channels/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Channels',
      description:
        'Retrieve a list of custom conversation channels for the specified version. This endpoint allows you to paginate through the results and sort them according to your preferences.',
      operationId: 'get-/conversations/custom-channels/2026-09_/conversations/custom-channels/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          defaultPageLength: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/custom-channels/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a new custom channel integration in your HubSpot account. This endpoint allows you to define the capabilities and properties of the custom channel, such as its name, description, and webhook URL. The request must include a JSON body with the necessary details for the new channel integration.',
      operationId: 'post-/conversations/custom-channels/2026-09_/conversations/custom-channels/v3',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(PublicChannelIntegrationChannelCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get a custom channel',
      description:
        "Retrieve the details about a custom channel. This API allows you to see a custom channel's current capabilties and other configuration metadata",
      operationId: 'get-/conversations/custom-channels/2026-09/{channelId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/custom-channels/2026-09/:channelId',
    describeRoute({
      tags: ['Channels'],
      summary: 'Archive a custom channel',
      description: 'Archive an existing registered custom channel',
      operationId: 'delete-/conversations/custom-channels/2026-09/{channelId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId',
    describeRoute({
      tags: ['Channels'],
      summary: 'Update a custom channel',
      description:
        "Update the capabilities for an existing. You can also use it to update the channel's webhookUri and its channelAccountConnectionRedirectUrl.",
      operationId: 'patch-/conversations/custom-channels/2026-09/{channelId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicChannelIntegrationChannelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/channel-account-staging-tokens/:accountToken',
    describeRoute({
      tags: ['Channel accounts'],
      summary: 'Update a channel account staging token',
      description:
        "Update a channel account staging token's account name and delivery identifier. This information will be applied to the channel account created from this staging token. This is used for public apps.",
      operationId:
        'patch-/conversations/custom-channels/2026-09/{channelId}/channel-account-staging-tokens/{accountToken}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelAccountStagingTokenSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['conversations.custom_channels.read'] },
        { oauth2: ['conversations.custom_channels.write'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountToken: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(PublicChannelAccountStagingTokenUpdateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts',
    describeRoute({
      tags: ['Channel accounts'],
      summary: 'Get accounts for a channel',
      description: 'Retrieve a list of accounts for a custom channel.',
      operationId: 'get-/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicChannelAccountSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['conversations.custom_channels.read'] },
        { oauth2: ['conversations.custom_channels.write'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          defaultPageLength: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          deliveryIdentifierType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'HS_EMAIL_ADDRESS',
                    'HS_PHONE_NUMBER',
                    'HS_SHORT_CODE',
                    'CHANNEL_SPECIFIC_OPAQUE_ID',
                  ]).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          deliveryIdentifierValue: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts',
    describeRoute({
      tags: ['Channel accounts'],
      summary: 'Create a channel account',
      description:
        'Create a new account for a channel. Multiple accounts can communicate over a single channel using different delivery identifiers.',
      operationId: 'post-/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelAccountSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['conversations.custom_channels.read'] },
        { oauth2: ['conversations.custom_channels.write'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicChannelAccountEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts/:channelAccountId',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get a channel account by id',
      description:
        'Retrieve the details for a specific channel account. This contains all the metadata about your channel account, including its channel, associated inbox id, and delivery identifier information.',
      operationId:
        'get-/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelAccountSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['conversations.custom_channels.read'] },
        { oauth2: ['conversations.custom_channels.write'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelAccountId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts/:channelAccountId',
    describeRoute({
      tags: ['Channel accounts'],
      summary: 'Update a channel account',
      description:
        "This API is used to update the name of the channel account and it's isAuthorized status. Setting to isAuthorized flag to False disables the channel account.",
      operationId:
        'patch-/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelAccountSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['conversations.custom_channels.read'] },
        { oauth2: ['conversations.custom_channels.write'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelAccountId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicChannelAccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/custom-channels/2026-09/:channelId/messages',
    describeRoute({
      tags: ['Messages'],
      summary: 'Publish a message',
      description: 'Publish a message over your custom channel',
      operationId: 'post-/conversations/custom-channels/2026-09/{channelId}/messages',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicConversationsMessageSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['conversations.custom_channels.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelIntegrationMessageEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/messages/:messageId',
    describeRoute({
      tags: ['Messages'],
      summary: 'Get a message',
      description: 'Get the details for a specific message sent over a custom channel',
      operationId: 'get-/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicConversationsMessageSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['conversations.custom_channels.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/messages/:messageId',
    describeRoute({
      tags: ['Messages'],
      summary: 'Update a message ',
      description:
        "Update a message's status to indicate if it was successfully sent, failed to send, or was read. For failed messages, this can also include the error message for the failure.",
      operationId: 'patch-/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicConversationsMessageSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['conversations.custom_channels.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(PublicChannelIntegrationMessageUpdateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
