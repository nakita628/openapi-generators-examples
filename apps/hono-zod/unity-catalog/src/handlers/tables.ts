import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateTableSchema, UpdateTableSchema } from '../components'

export const tablesHandler = new Hono()
  .get(
    '/tables',
    sValidator(
      'query',
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(50),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tables', sValidator('json', CreateTableSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tables/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator(
      'query',
      z.object({
        read_streaming_table_as_managed: z.stringbool().default(true).exactOptional(),
        read_materialized_view_as_managed: z.stringbool().default(true).exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tables/:full_name', sValidator('param', z.object({ full_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tables/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator('json', UpdateTableSchema),
    (c) => { throw new Error('Not implemented') },
  )
