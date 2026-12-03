import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationUpdateRequestSchema,
} from '../components'

export const hubCollaborationsHandler = new Hono()
  .get(
    '/hub_collaborations',
    sValidator(
      'query',
      z.object({
        hub_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub_collaborations',
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', HubCollaborationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', z.object({ hub_collaboration_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', z.object({ hub_collaboration_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', HubCollaborationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', z.object({ hub_collaboration_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
