import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntegrationModelGetSchema } from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .post('/integrations/', sValidator('json', IntegrationModelGetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:integration_id',
    sValidator('param', v.object({ integration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration_id',
    sValidator('param', v.object({ integration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:integration_id',
    sValidator('param', v.object({ integration_id: v.string() })),
    sValidator('json', IntegrationModelGetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id/activate',
    sValidator('param', v.object({ integration_id: v.string() })),
    sValidator('query', v.object({ secret: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
