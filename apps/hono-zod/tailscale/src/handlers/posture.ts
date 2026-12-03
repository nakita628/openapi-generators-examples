import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PostureIntegrationSchema } from '../components'

export const postureHandler = new Hono()
  .get(
    '/posture/integrations/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posture/integrations/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/posture/integrations/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) })),
    sValidator('json', PostureIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
