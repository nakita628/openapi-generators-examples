import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateSchemaSchema, UpdateSchemaSchema } from '../components'

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    sValidator(
      'query',
      z.object({
        catalog_name: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/schemas', sValidator('json', CreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/schemas/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator(
      'query',
      z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schemas/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schemas/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator('json', UpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
