import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationUpdateRequestSchema,
} from '../components'

export const hubCollaborationsHandler = new Hono()
  .get(
    '/hub_collaborations',
    sValidator(
      'query',
      v.object({
        hub_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub_collaborations',
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator('json', HubCollaborationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', v.object({ hub_collaboration_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', v.object({ hub_collaboration_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator('json', HubCollaborationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', v.object({ hub_collaboration_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
