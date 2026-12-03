import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntegrationModelGetSchema } from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .post('/integrations/', tbValidator('json', IntegrationModelGetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:integration_id',
    tbValidator('param', Type.Object({ integration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration_id',
    tbValidator('param', Type.Object({ integration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:integration_id',
    tbValidator('param', Type.Object({ integration_id: Type.String() })),
    tbValidator('json', IntegrationModelGetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id/activate',
    tbValidator('param', Type.Object({ integration_id: Type.String() })),
    tbValidator('query', Type.Object({ secret: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
