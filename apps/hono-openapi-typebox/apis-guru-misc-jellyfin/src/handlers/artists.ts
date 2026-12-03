import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ProblemDetailsSchema,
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

export const artistsHandler = new Hono()
  .get(
    '/Artists',
    describeRoute({
      operationId: 'GetArtists',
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
          description: 'Artists returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all artists from a given item, folder, or the entire library.',
      tags: ['Artists'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          minCommunityRating: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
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
          searchTerm: Type.Optional(
            Type.Union([Type.String({ description: 'Optional. Search term.' }), Type.Null()]),
          ),
          parentId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description:
                  'Specify this to localize the search to a specific item or folder. Omit to use the root.',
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
          excludeItemTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
              }),
              Type.Null(),
            ]),
          ),
          includeItemTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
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
          mediaTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
              Type.Null(),
            ]),
          ),
          genres: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          genreIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          officialRatings: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          tags: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          years: Type.Optional(
            Type.Union([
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
                {
                  description:
                    'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
                },
              ),
              Type.Null(),
            ]),
          ),
          enableUserData: Type.Optional(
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
          imageTypeLimit: Type.Optional(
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
          enableImageTypes: Type.Optional(
            Type.Union([
              Type.Array(ImageTypeSchema, {
                description: 'Optional. The image types to include in the output.',
              }),
              Type.Null(),
            ]),
          ),
          person: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person.',
              }),
              Type.Null(),
            ]),
          ),
          personIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
              }),
              Type.Null(),
            ]),
          ),
          personTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
              Type.Null(),
            ]),
          ),
          studios: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          studioIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          userId: Type.Optional(
            Type.Union([Type.String({ format: 'uuid', description: 'User id.' }), Type.Null()]),
          ),
          nameStartsWithOrGreater: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional filter by items whose name is sorted equally or greater than a given input string.',
              }),
              Type.Null(),
            ]),
          ),
          nameStartsWith: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional filter by items whose name is sorted equally than a given input string.',
              }),
              Type.Null(),
            ]),
          ),
          nameLessThan: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional filter by items whose name is equally or lesser than a given input string.',
              }),
              Type.Null(),
            ]),
          ),
          enableImages: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          enableTotalRecordCount: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
  .get(
    '/Artists/AlbumArtists',
    describeRoute({
      operationId: 'GetAlbumArtists',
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
          description: 'Album artists returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all album artists from a given item, folder, or the entire library.',
      tags: ['Artists'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          minCommunityRating: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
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
          searchTerm: Type.Optional(
            Type.Union([Type.String({ description: 'Optional. Search term.' }), Type.Null()]),
          ),
          parentId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description:
                  'Specify this to localize the search to a specific item or folder. Omit to use the root.',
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
          excludeItemTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
              }),
              Type.Null(),
            ]),
          ),
          includeItemTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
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
          mediaTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
              Type.Null(),
            ]),
          ),
          genres: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          genreIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          officialRatings: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          tags: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          years: Type.Optional(
            Type.Union([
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
                {
                  description:
                    'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
                },
              ),
              Type.Null(),
            ]),
          ),
          enableUserData: Type.Optional(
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
          imageTypeLimit: Type.Optional(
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
          enableImageTypes: Type.Optional(
            Type.Union([
              Type.Array(ImageTypeSchema, {
                description: 'Optional. The image types to include in the output.',
              }),
              Type.Null(),
            ]),
          ),
          person: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person.',
              }),
              Type.Null(),
            ]),
          ),
          personIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
              }),
              Type.Null(),
            ]),
          ),
          personTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
              Type.Null(),
            ]),
          ),
          studios: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          studioIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
              }),
              Type.Null(),
            ]),
          ),
          userId: Type.Optional(
            Type.Union([Type.String({ format: 'uuid', description: 'User id.' }), Type.Null()]),
          ),
          nameStartsWithOrGreater: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional filter by items whose name is sorted equally or greater than a given input string.',
              }),
              Type.Null(),
            ]),
          ),
          nameStartsWith: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional filter by items whose name is sorted equally than a given input string.',
              }),
              Type.Null(),
            ]),
          ),
          nameLessThan: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional filter by items whose name is equally or lesser than a given input string.',
              }),
              Type.Null(),
            ]),
          ),
          enableImages: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          enableTotalRecordCount: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
  .get(
    '/Artists/:id/InstantMix',
    describeRoute({
      operationId: 'GetInstantMixFromArtists',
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
          description: 'Instant playlist returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates an instant playlist based on a given song.',
      tags: ['InstantMix'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid', description: 'The item id.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description: 'Optional. Filter by user id, and attach user data.',
              }),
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
          fields: Type.Optional(
            Type.Union([
              Type.Array(ItemFieldsSchema, {
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
              Type.Null(),
            ]),
          ),
          enableImages: Type.Optional(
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
          enableUserData: Type.Optional(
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
          imageTypeLimit: Type.Optional(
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
          enableImageTypes: Type.Optional(
            Type.Union([
              Type.Array(ImageTypeSchema, {
                description: 'Optional. The image types to include in the output.',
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
    '/Artists/:itemId/Similar',
    describeRoute({
      operationId: 'GetSimilarArtists',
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
          description: 'Similar items returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets similar items.',
      tags: ['Library'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ itemId: Type.String({ format: 'uuid', description: 'The item id.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          excludeArtistIds: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ format: 'uuid' }), { description: 'Exclude artist ids.' }),
              Type.Null(),
            ]),
          ),
          userId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description: 'Optional. Filter by user id, and attach user data.',
              }),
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
          fields: Type.Optional(
            Type.Union([
              Type.Array(ItemFieldsSchema, {
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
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
    '/Artists/:name',
    describeRoute({
      operationId: 'GetArtistByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoSchema)),
            },
          },
          description: 'Artist returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets an artist by name.',
      tags: ['Artists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ description: 'Studio name.' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description: 'Optional. Filter by user id, and attach user data.',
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
    '/Artists/:name/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'GetArtistImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get artist image by name.',
      tags: ['Image'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Artist name.' }),
          imageType: ImageTypeSchema,
          imageIndex: Codec(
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
          tag: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional. Supply the cache tag from the item object to receive strong caching headers.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(ImageFormatSchema),
          maxWidth: Type.Optional(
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
          maxHeight: Type.Optional(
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
          percentPlayed: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          unplayedCount: Type.Optional(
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
          width: Type.Optional(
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
          height: Type.Optional(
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
          quality: Type.Optional(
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
          cropWhitespace: Type.Optional(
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
          addPlayedIndicator: Type.Optional(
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
          blur: Type.Optional(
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
          backgroundColor: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Optional. Apply a background color for transparent images.',
              }),
              Type.Null(),
            ]),
          ),
          foregroundLayer: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Optional. Apply a foreground layer on top of the image.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Artists/:name/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'HeadArtistImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get artist image by name.',
      tags: ['Image'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Artist name.' }),
          imageType: ImageTypeSchema,
          imageIndex: Codec(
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
          tag: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional. Supply the cache tag from the item object to receive strong caching headers.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(ImageFormatSchema),
          maxWidth: Type.Optional(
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
          maxHeight: Type.Optional(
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
          percentPlayed: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          unplayedCount: Type.Optional(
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
          width: Type.Optional(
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
          height: Type.Optional(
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
          quality: Type.Optional(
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
          cropWhitespace: Type.Optional(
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
          addPlayedIndicator: Type.Optional(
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
          blur: Type.Optional(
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
          backgroundColor: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Optional. Apply a background color for transparent images.',
              }),
              Type.Null(),
            ]),
          ),
          foregroundLayer: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Optional. Apply a foreground layer on top of the image.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
