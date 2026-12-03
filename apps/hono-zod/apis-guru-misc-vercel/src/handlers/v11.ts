import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v11Handler = new Hono().get(
  '/v11/deployments/:deploymentId/builds',
  sValidator(
    'param',
    z.object({
      deploymentId: z.string().meta({ description: 'The deployment unique identifier' }),
    }),
  ),
  sValidator('query', z.object({ teamId: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
