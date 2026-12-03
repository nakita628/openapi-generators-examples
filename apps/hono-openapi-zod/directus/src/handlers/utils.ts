import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ collection: z.string() })),
    validator(
      'json',
      z.object({
        item: z.number().meta({ description: 'Primary key of item to move' }).exactOptional(),
        to: z
          .number()
          .meta({ description: 'Primary key of item where to move the current item to' })
          .exactOptional(),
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
                z.object({
                  data: z
                    .object({
                      applied: z
                        .boolean()
                        .meta({
                          description: 'Whether the changes were committed. `false` for a dry run.',
                        })
                        .exactOptional(),
                      mode: z.enum(['add', 'merge']).exactOptional(),
                      collections: z
                        .record(
                          z.string(),
                          z.object({
                            existing: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Primary keys of pre-existing records that were matched and updated.',
                              })
                              .exactOptional(),
                            new: z
                              .array(z.string())
                              .meta({ description: 'Primary keys of newly created records.' })
                              .exactOptional(),
                            deleted: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                              })
                              .exactOptional(),
                            mapped: z
                              .object({})
                              .meta({
                                description:
                                  'Provided primary key -> new primary key, for records whose key was remapped.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Per-collection summary of the changes made.' })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
              schema: resolver(z.object({ errors: z.array(ErrorSchema).exactOptional() })),
            },
          },
        },
      },
      tags: ['Utilities'],
    }),
    validator(
      'query',
      z.object({
        mode: z.enum(['add', 'merge']).default('add').exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        dangerouslyAllowDelete: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description: 'A JSON file containing an array of `{ collection, items }` objects.',
          })
          .exactOptional(),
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
    validator('param', z.object({ collection: z.string() })),
    validator('query', z.object({ background: z.stringbool().exactOptional() })),
    validator('form', z.object({ file: z.file().exactOptional() })),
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
    validator('param', z.object({ collection: z.string() })),
    validator(
      'json',
      z.object({
        format: z
          .enum(['csv', 'csv_utf8', 'xml', 'json', 'yaml'])
          .meta({ description: 'What file format to save the export to.' }),
        query: QuerySchema,
        file: FilesSchema.meta({
          description: 'Optional file metadata to apply to the created file.',
        }).exactOptional(),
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
                z.object({
                  data: z
                    .string()
                    .meta({ examples: ['1>M3+4oh.S'] })
                    .exactOptional(),
                }),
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
      z.object({
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
