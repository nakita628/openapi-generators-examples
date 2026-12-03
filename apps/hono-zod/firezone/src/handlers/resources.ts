import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ResourceCreateRequestSchema,
  PoolMemberPutRequestSchema,
  ResourceUpdateRequestSchema,
  PoolMemberPatchRequestSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        address: z.string().exactOptional(),
        ip_stack: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/resources', sValidator('json', ResourceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/resources/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/resources/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/resources/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/resources/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:resource_id/pool_members',
    sValidator('param', z.object({ resource_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resources/:resource_id/pool_members',
    sValidator('param', z.object({ resource_id: z.string() })),
    sValidator('json', PoolMemberPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:resource_id/pool_members',
    sValidator('param', z.object({ resource_id: z.string() })),
    sValidator('json', PoolMemberPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
