import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v12Handler = new Hono().patch(
  '/v12/deployments/:id/cancel',
  sValidator(
    'param',
    z.object({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the deployment.',
          examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
        }),
    }),
  ),
  sValidator('query', z.object({ teamId: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
