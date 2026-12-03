import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
          name: v.string(),
          type: v.string(),
          site_id: v.string(),
          address: v.string(),
          ip_stack: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/resources', sValidator('json', ResourceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/resources/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/resources/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/resources/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/resources/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:resource_id/pool_members',
    sValidator('param', v.object({ resource_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resources/:resource_id/pool_members',
    sValidator('param', v.object({ resource_id: v.string() })),
    sValidator('json', PoolMemberPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:resource_id/pool_members',
    sValidator('param', v.object({ resource_id: v.string() })),
    sValidator('json', PoolMemberPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
