import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  MembershipPutRequestSchema,
  GroupCreateRequestSchema,
  MembershipPatchRequestSchema,
  GroupUpdateRequestSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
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
        directory_id: z.string().exactOptional(),
        entity_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups', sValidator('json', GroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group_id/memberships',
    sValidator('param', z.object({ group_id: z.string() })),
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
    '/groups/:group_id/memberships',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator('json', MembershipPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:group_id/memberships',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator('json', MembershipPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/groups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
