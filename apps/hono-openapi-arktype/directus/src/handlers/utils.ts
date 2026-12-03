import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ collection: 'string' })),
    validator(
      'json',
      type({
        'item?': type('number').describe('Primary key of item to move'),
        'to?': type('number').describe('Primary key of item where to move the current item to'),
      }),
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
                type({
                  'data?': type({
                    'applied?': type('boolean').describe(
                      'Whether the changes were committed. `false` for a dry run.',
                    ),
                    'mode?': "'add' | 'merge'",
                    'collections?': type({
                      '[string]': type({
                        'existing?': type('string[]').describe(
                          'Primary keys of pre-existing records that were matched and updated.',
                        ),
                        'new?': type('string[]').describe('Primary keys of newly created records.'),
                        'deleted?': type('string[]').describe(
                          'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                        ),
                        'mapped?': type({}).describe(
                          'Provided primary key -> new primary key, for records whose key was remapped.',
                        ),
                      }),
                    }).describe('Per-collection summary of the changes made.'),
                  }),
                }),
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
              schema: resolver(type({ 'errors?': type(ErrorSchema).array() })),
            },
          },
        },
      },
      tags: ['Utilities'],
    }),
    validator(
      'query',
      type({
        'mode?': "'add' | 'merge'",
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dangerouslyAllowDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator(
      'form',
      type({
        'file?': type('File').describe(
          'A JSON file containing an array of `{ collection, items }` objects.',
        ),
      }),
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
    validator('param', type({ collection: 'string' })),
    validator(
      'query',
      type({
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('form', type({ 'file?': 'File' })),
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
    validator('param', type({ collection: 'string' })),
    validator(
      'json',
      type({
        format: type("'csv' | 'csv_utf8' | 'xml' | 'json' | 'yaml'").describe(
          'What file format to save the export to.',
        ),
        query: QuerySchema,
        'file?': FilesSchema.describe('Optional file metadata to apply to the created file.'),
      }),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': 'string' })) } },
          description: 'Successful request',
        },
      },
      tags: ['Utilities'],
    }),
    validator(
      'query',
      type({
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
