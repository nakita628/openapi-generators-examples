import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(CollectionResponseWithTotalPublicChannelIntegrationChannelSchema),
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
      type({
        'after?': 'string',
        'defaultPageLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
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
              schema: resolver(PublicChannelIntegrationChannelSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator('json', PublicChannelIntegrationChannelCreateSchema),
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
              schema: resolver(PublicChannelIntegrationChannelSchema),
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
              schema: resolver(PublicChannelIntegrationChannelSchema),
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', PublicChannelIntegrationChannelPatchSchema),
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
              schema: resolver(PublicChannelAccountStagingTokenSchema),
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
      type({
        accountToken: 'string',
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', PublicChannelAccountStagingTokenUpdateRequestSchema),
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
              schema: resolver(CollectionResponseWithTotalPublicChannelAccountSchema),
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'after?': 'string',
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'defaultPageLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deliveryIdentifierType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'HS_EMAIL_ADDRESS' | 'HS_PHONE_NUMBER' | 'HS_SHORT_CODE' | 'CHANNEL_SPECIFIC_OPAQUE_ID'",
          ).array(),
        ),
        'deliveryIdentifierValue?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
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
            'application/json': { schema: resolver(PublicChannelAccountSchema), example: null },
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', PublicChannelAccountEggSchema),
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
            'application/json': { schema: resolver(PublicChannelAccountSchema), example: null },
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
      type({
        channelAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
            'application/json': { schema: resolver(PublicChannelAccountSchema), example: null },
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
      type({
        channelAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', PublicChannelAccountUpdateRequestSchema),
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
              schema: resolver(PublicConversationsMessageSchema),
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ChannelIntegrationMessageEggSchema),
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
              schema: resolver(PublicConversationsMessageSchema),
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        messageId: 'string',
      }),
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
              schema: resolver(PublicConversationsMessageSchema),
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
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        messageId: 'string',
      }),
    ),
    validator('json', PublicChannelIntegrationMessageUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
