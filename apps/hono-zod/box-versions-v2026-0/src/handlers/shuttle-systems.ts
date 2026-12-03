import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShuttleSystemCreateRequestSchema, ShuttleSystemUpdateRequestSchema } from '../components'

export const shuttleSystemsHandler = new Hono()
  .get(
    '/shuttle_systems',
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems',
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleSystemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', z.object({ shuttle_system_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', z.object({ shuttle_system_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleSystemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', z.object({ shuttle_system_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems/:shuttle_system_id/issue_registration_token',
    sValidator('param', z.object({ shuttle_system_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
