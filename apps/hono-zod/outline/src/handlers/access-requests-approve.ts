import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accessRequestsApproveHandler = new Hono().post(
  '/accessRequests.approve',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the access request.' }),
      permission: z
        .enum(['read', 'read_write', 'admin'])
        .default('read')
        .meta({ description: 'The permission to grant the requesting user.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
