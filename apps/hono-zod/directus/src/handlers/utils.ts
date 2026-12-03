import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FilesSchema, QuerySchema } from '../components'

export const utilsHandler = new Hono()
  .post(
    '/utils/sort/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator(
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
    sValidator(
      'query',
      z.object({
        mode: z.enum(['add', 'merge']).default('add').exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        dangerouslyAllowDelete: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ collection: z.string() })),
    sValidator('query', z.object({ background: z.stringbool().exactOptional() })),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/export/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator(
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
  .post('/utils/cache/clear', (c) => { throw new Error('Not implemented') })
  .get(
    '/utils/random/string',
    sValidator(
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
