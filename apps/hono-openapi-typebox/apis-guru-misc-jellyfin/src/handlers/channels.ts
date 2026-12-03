import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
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

export const channelsHandler = new Hono()
  .get(
    '/Channels',
    describeRoute({
      operationId: 'GetChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
          description: 'Channels returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available channels.',
      tags: ['Channels'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description: 'User Id to filter by. Use System.Guid.Empty to not filter by user.',
              }),
              Type.Null(),
            ]),
          ),
          startIndex: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          supportsLatestItems: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          supportsMediaDeletion: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          isFavorite: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Channels/Features',
    describeRoute({
      operationId: 'GetAllChannelFeatures',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelFeaturesSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelFeaturesSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelFeaturesSchema))),
            },
          },
          description: 'All channel features returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get all channel features.',
      tags: ['Channels'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Channels/Items/Latest',
    describeRoute({
      operationId: 'GetLatestChannelItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
          description: 'Latest channel items returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets latest channel items.',
      tags: ['Channels'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(
            Type.Union([
              Type.String({ format: 'uuid', description: 'Optional. User Id.' }),
              Type.Null(),
            ]),
          ),
          startIndex: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          filters: Type.Optional(
            Type.Union([
              Type.Array(ItemFilterSchema, {
                description: 'Optional. Specify additional filters to apply.',
              }),
              Type.Null(),
            ]),
          ),
          fields: Type.Optional(
            Type.Union([
              Type.Array(ItemFieldsSchema, {
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
              Type.Null(),
            ]),
          ),
          channelIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), {
                description: "Optional. Specify one or more channel id's, comma delimited.",
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Channels/:channelId/Features',
    describeRoute({
      operationId: 'GetChannelFeatures',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelFeaturesSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ChannelFeaturesSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ChannelFeaturesSchema)),
            },
          },
          description: 'Channel features returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get channel features.',
      tags: ['Channels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ channelId: Type.String({ format: 'uuid', description: 'Channel id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Channels/:channelId/Items',
    describeRoute({
      operationId: 'GetChannelItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
          description: 'Channel items returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get channel items.',
      tags: ['Channels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ channelId: Type.String({ format: 'uuid', description: 'Channel Id.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folderId: Type.Optional(
            Type.Union([
              Type.String({ format: 'uuid', description: 'Optional. Folder Id.' }),
              Type.Null(),
            ]),
          ),
          userId: Type.Optional(
            Type.Union([
              Type.String({ format: 'uuid', description: 'Optional. User Id.' }),
              Type.Null(),
            ]),
          ),
          startIndex: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          sortOrder: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional. Sort Order - Ascending,Descending.' }),
              Type.Null(),
            ]),
          ),
          filters: Type.Optional(
            Type.Union([
              Type.Array(ItemFilterSchema, {
                description: 'Optional. Specify additional filters to apply.',
              }),
              Type.Null(),
            ]),
          ),
          sortBy: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
              }),
              Type.Null(),
            ]),
          ),
          fields: Type.Optional(
            Type.Union([
              Type.Array(ItemFieldsSchema, {
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
