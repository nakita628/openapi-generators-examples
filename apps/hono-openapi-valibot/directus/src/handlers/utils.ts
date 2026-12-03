import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ collection: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          item: v.pipe(v.number(), v.description('Primary key of item to move')),
          to: v.pipe(
            v.number(),
            v.description('Primary key of item where to move the current item to'),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        applied: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the changes were committed. `false` for a dry run.',
                          ),
                        ),
                        mode: v.picklist(['add', 'merge']),
                        collections: v.pipe(
                          v.record(
                            v.string(),
                            v.partial(
                              v.object({
                                existing: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Primary keys of pre-existing records that were matched and updated.',
                                  ),
                                ),
                                new: v.pipe(
                                  v.array(v.string()),
                                  v.description('Primary keys of newly created records.'),
                                ),
                                deleted: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                                  ),
                                ),
                                mapped: v.pipe(
                                  v.object({}),
                                  v.description(
                                    'Provided primary key -> new primary key, for records whose key was remapped.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('Per-collection summary of the changes made.'),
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
              schema: resolver(v.partial(v.object({ errors: v.array(ErrorSchema) }))),
            },
          },
        },
      },
      tags: ['Utilities'],
    }),
    validator(
      'query',
      v.object({
        mode: v.optional(v.picklist(['add', 'merge']), 'add'),
        dryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dangerouslyAllowDelete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.file(),
            v.description('A JSON file containing an array of `{ collection, items }` objects.'),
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
    validator('param', v.object({ collection: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          background: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('form', v.partial(v.object({ file: v.file() }))),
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
    validator('param', v.object({ collection: v.string() })),
    validator(
      'json',
      v.object({
        format: v.pipe(
          v.picklist(['csv', 'csv_utf8', 'xml', 'json', 'yaml']),
          v.description('What file format to save the export to.'),
        ),
        query: QuerySchema,
        file: v.optional(
          v.pipe(
            FilesSchema,
            v.description('Optional file metadata to apply to the created file.'),
          ),
        ),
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
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ data: v.pipe(v.string(), v.metadata({ examples: ['1>M3+4oh.S'] })) }),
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
      v.partial(
        v.object({
          length: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
