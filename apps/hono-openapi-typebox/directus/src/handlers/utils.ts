import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  FilesSchema,
  QuerySchema,
  BadRequestErrorResponse,
  ForbiddenErrorResponse,
  UnauthorizedErrorResponse,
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

export const utilsHandler = new Hono()
  .post(
    '/utils/sort/:collection',
    describeRoute({
      summary: 'Sort Items',
      description: 'Re-sort items in collection based on start and to value of item',
      operationId: 'sort',
      responses: { '200': { description: 'Successful request' } },
      tags: ['Utilities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          item: Type.Optional(Type.Number({ description: 'Primary key of item to move' })),
          to: Type.Optional(
            Type.Number({ description: 'Primary key of item where to move the current item to' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import',
    describeRoute({
      summary: 'Import Multiple Collections',
      description:
        'Import flat data for multiple related collections in a single request. Relations are resolved from the schema so collections are imported in dependency order and primary keys (and the foreign keys referencing them) are remapped. The payload is uploaded as a JSON file (`multipart/form-data`).',
      operationId: 'importBatch',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        applied: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the changes were committed. `false` for a dry run.',
                          }),
                        ),
                        mode: Type.Optional(
                          Type.Union([Type.Literal('add'), Type.Literal('merge')]),
                        ),
                        collections: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.Object({
                              existing: Type.Optional(
                                Type.Array(Type.String(), {
                                  description:
                                    'Primary keys of pre-existing records that were matched and updated.',
                                }),
                              ),
                              new: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'Primary keys of newly created records.',
                                }),
                              ),
                              deleted: Type.Optional(
                                Type.Array(Type.String(), {
                                  description:
                                    'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                                }),
                              ),
                              mapped: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'Provided primary key -> new primary key, for records whose key was remapped.',
                                  },
                                ),
                              ),
                            }),
                            { description: 'Per-collection summary of the changes made.' },
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '422': {
          description:
            'Error: The import could not be planned, e.g. the requested collections form an unresolvable (non-nullable) relational cycle.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
              ),
            },
          },
        },
      },
      tags: ['Utilities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Optional(
            Type.Union([Type.Literal('add'), Type.Literal('merge')], { default: 'add' }),
          ),
          dryRun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dangerouslyAllowDelete: Type.Optional(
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(
            Type.String({
              description: 'A JSON file containing an array of `{ collection, items }` objects.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import/:collection',
    describeRoute({
      summary: 'Import Items',
      description: 'Import multiple records from a JSON or CSV file into a collection.',
      operationId: 'import',
      responses: {
        '200': {
          description:
            'Successful request (synchronous import completed, or background upload accepted)',
        },
        '413': { description: 'The uploaded file exceeds `IMPORT_MAX_FILE_SIZE`' },
      },
      tags: ['Utilities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          background: Type.Optional(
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
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/export/:collection',
    describeRoute({
      summary: 'Export Items',
      description: 'Export a larger data set to a file in the File Library',
      operationId: 'export',
      responses: { '200': { description: 'Successful request' } },
      tags: ['Utilities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union(
            [
              Type.Literal('csv'),
              Type.Literal('csv_utf8'),
              Type.Literal('xml'),
              Type.Literal('json'),
              Type.Literal('yaml'),
            ],
            { description: 'What file format to save the export to.' },
          ),
          query: QuerySchema,
          file: Type.Optional(FilesSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/cache/clear',
    describeRoute({
      summary: 'Clear Cache',
      description: 'Resets both the data and schema cache of Directus.',
      operationId: 'clear-cache',
      responses: { '200': { description: 'Successful request' } },
      tags: ['Utilities'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/utils/random/string',
    describeRoute({
      summary: 'Get a Random String',
      description: 'Returns a random string of given length.',
      operationId: 'random',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.String({ examples: ['1>M3+4oh.S'] })) }),
                ),
              ),
            },
          },
          description: 'Successful request',
        },
      },
      tags: ['Utilities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(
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
