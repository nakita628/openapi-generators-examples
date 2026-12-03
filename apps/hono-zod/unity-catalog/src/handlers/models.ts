import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateRegisteredModelSchema,
  UpdateRegisteredModelSchema,
  CreateModelVersionSchema,
  UpdateModelVersionSchema,
  FinalizeModelVersionSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      z.object({
        catalog_name: z.string().exactOptional(),
        schema_name: z.string().exactOptional(),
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
  .post('/models', sValidator('json', CreateRegisteredModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator(
      'query',
      z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator('json', UpdateRegisteredModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/models/versions', sValidator('json', CreateModelVersionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:full_name/versions',
    sValidator('param', z.object({ full_name: z.string() })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(50),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name/versions/:version',
    sValidator(
      'param',
      z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:full_name/versions/:version',
    sValidator(
      'param',
      z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name/versions/:version',
    sValidator(
      'param',
      z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', UpdateModelVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name/versions/:version/finalize',
    sValidator(
      'param',
      z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', FinalizeModelVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
