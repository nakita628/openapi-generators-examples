import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  FilesSchema,
  QuerySchema,
  BadRequestErrorResponse,
  ForbiddenErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Primary key of item to move' }),
          ),
          to: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Primary key of item where to move the current item to',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        applied: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the changes were committed. `false` for a dry run.',
                          }),
                        ),
                        mode: Schema.optionalKey(Schema.Literals(['add', 'merge'])),
                        collections: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.Struct({
                              existing: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Primary keys of pre-existing records that were matched and updated.',
                                }),
                              ),
                              new: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description: 'Primary keys of newly created records.',
                                }),
                              ),
                              deleted: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                                }),
                              ),
                              mapped: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'Provided primary key -> new primary key, for records whose key was remapped.',
                                }),
                              ),
                            }),
                          ).annotate({
                            description: 'Per-collection summary of the changes made.',
                          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Utilities'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['add', 'merge']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('add')),
          ),
          dryRun: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dangerouslyAllowDelete: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['csv', 'csv_utf8', 'xml', 'json', 'yaml']).annotate({
            description: 'What file format to save the export to.',
          }),
          query: QuerySchema,
          file: Schema.optionalKey(
            FilesSchema.annotate({
              description: 'Optional file metadata to apply to the created file.',
            }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['1>M3+4oh.S'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
