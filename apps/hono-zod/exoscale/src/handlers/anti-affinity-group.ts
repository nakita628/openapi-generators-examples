import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const antiAffinityGroupHandler = new Hono()
  .get('/anti-affinity-group', (c) => { throw new Error('Not implemented') })
  .post(
    '/anti-affinity-group',
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Anti-affinity Group name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Anti-affinity Group description' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/anti-affinity-group/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/anti-affinity-group/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
