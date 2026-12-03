import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          defaultPageLength: Type.Optional(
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
          limit: Type.Optional(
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
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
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
              schema: resolver(toStandardSchemaV1(PublicChannelIntegrationChannelSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator('json', toStandardSchemaV1(PublicChannelIntegrationChannelCreateSchema)),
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
              schema: resolver(toStandardSchemaV1(PublicChannelIntegrationChannelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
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
              schema: resolver(toStandardSchemaV1(PublicChannelIntegrationChannelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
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
    validator('json', toStandardSchemaV1(PublicChannelIntegrationChannelPatchSchema)),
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
              schema: resolver(toStandardSchemaV1(PublicChannelAccountStagingTokenSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          accountToken: Type.String({ examples: [null] }),
          channelId: Codec(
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
    validator('json', toStandardSchemaV1(PublicChannelAccountStagingTokenUpdateRequestSchema)),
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
                toStandardSchemaV1(CollectionResponseWithTotalPublicChannelAccountSchema),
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          defaultPageLength: Type.Optional(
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
          deliveryIdentifierType: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('HS_EMAIL_ADDRESS'),
                  Type.Literal('HS_PHONE_NUMBER'),
                  Type.Literal('HS_SHORT_CODE'),
                  Type.Literal('CHANNEL_SPECIFIC_OPAQUE_ID'),
                ],
                { examples: [null] },
              ),
              { examples: [null] },
            ),
          ),
          deliveryIdentifierValue: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
          limit: Type.Optional(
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
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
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
              schema: resolver(toStandardSchemaV1(PublicChannelAccountSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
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
    validator('json', toStandardSchemaV1(PublicChannelAccountEggSchema)),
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
              schema: resolver(toStandardSchemaV1(PublicChannelAccountSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelAccountId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          channelId: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
              schema: resolver(toStandardSchemaV1(PublicChannelAccountSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelAccountId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          channelId: Codec(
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
    validator('json', toStandardSchemaV1(PublicChannelAccountUpdateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(PublicConversationsMessageSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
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
    validator('json', toStandardSchemaV1(ChannelIntegrationMessageEggSchema)),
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
              schema: resolver(toStandardSchemaV1(PublicConversationsMessageSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          messageId: Type.String({ examples: [null] }),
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
              schema: resolver(toStandardSchemaV1(PublicConversationsMessageSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          messageId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicChannelIntegrationMessageUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
