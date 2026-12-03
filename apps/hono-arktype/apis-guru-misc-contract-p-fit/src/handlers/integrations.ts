import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntegrationModelGetSchema } from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .post('/integrations/', sValidator('json', IntegrationModelGetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:integration_id',
    sValidator('param', type({ integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration_id',
    sValidator('param', type({ integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:integration_id',
    sValidator('param', type({ integration_id: 'string' })),
    sValidator('json', IntegrationModelGetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id/activate',
    sValidator('param', type({ integration_id: 'string' })),
    sValidator('query', type({ secret: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
