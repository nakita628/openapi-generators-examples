import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PostureIntegrationSchema } from '../components'

export const postureHandler = new Hono()
  .get(
    '/posture/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['p56wQiqrn7mfDEVEL'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posture/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['p56wQiqrn7mfDEVEL'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/posture/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['p56wQiqrn7mfDEVEL'] }) })),
    tbValidator('json', PostureIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
