import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DiffSchema, SchemaSchema } from '../components'

export const schemaHandler = new Hono()
  .get(
    '/schema/snapshot',
    sValidator(
      'query',
      z.object({
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        includeCollections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeCollections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/apply',
    sValidator('json', z.object({ data: DiffSchema.exactOptional() })),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/diff',
    sValidator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        mode: z.enum(['merge', 'mirror']).default('mirror').exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: SchemaSchema.exactOptional() })),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
