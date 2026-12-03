import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
          directory_id: v.string(),
          entity_type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups', sValidator('json', GroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group_id/memberships',
    sValidator('param', v.object({ group_id: v.string() })),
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
    '/groups/:group_id/memberships',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator('json', MembershipPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:group_id/memberships',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator('json', MembershipPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/groups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
