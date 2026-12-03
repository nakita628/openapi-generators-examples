import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateVolumeRequestContentSchema, UpdateVolumeRequestContentSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    sValidator(
      'query',
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(10000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/volumes', sValidator('json', CreateVolumeRequestContentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/volumes/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/volumes/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/volumes/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateVolumeRequestContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
