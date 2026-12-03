import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BlueprintInstanceRequestSchema,
  BlueprintUploadRequestSchema,
  PatchedBlueprintInstanceRequestSchema,
} from '../components'

export const managedHandler = new Hono()
  .get(
    '/managed/blueprints/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/managed/blueprints/', sValidator('json', BlueprintInstanceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', z.object({ instance_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', z.object({ instance_uuid: z.uuid() })),
    sValidator('json', BlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', z.object({ instance_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', z.object({ instance_uuid: z.uuid() })),
    sValidator('json', PatchedBlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/:instance_uuid/apply/',
    sValidator('param', z.object({ instance_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/used_by/',
    sValidator('param', z.object({ instance_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/managed/blueprints/available/', (c) => { throw new Error('Not implemented') })
  .post('/managed/blueprints/import/', sValidator('form', BlueprintUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/managed/blueprints/validate/',
    sValidator('form', BlueprintUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
