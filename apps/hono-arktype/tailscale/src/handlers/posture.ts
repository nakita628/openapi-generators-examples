import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PostureIntegrationSchema } from '../components'

export const postureHandler = new Hono()
  .get('/posture/integrations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/posture/integrations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/posture/integrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PostureIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
