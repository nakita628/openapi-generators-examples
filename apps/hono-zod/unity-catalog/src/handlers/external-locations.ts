import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateExternalLocationSchema, UpdateExternalLocationSchema } from '../components'

export const externalLocationsHandler = new Hono()
  .get(
    '/external-locations',
    sValidator(
      'query',
      z.object({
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
  .post('/external-locations', sValidator('json', CreateExternalLocationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/external-locations/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/external-locations/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/external-locations/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateExternalLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
