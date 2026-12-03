import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateCatalogSchema, UpdateCatalogSchema } from '../components'

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    sValidator(
      'query',
      z.object({
        page_token: z.string().exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(1000),
          )
          .exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/catalogs', sValidator('json', CreateCatalogSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogs/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateCatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
