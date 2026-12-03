import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateFunctionRequestSchema, UpdateFunctionSchema } from '../components'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    sValidator(
      'query',
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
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
  .post('/functions', sValidator('json', CreateFunctionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/functions/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/functions/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
