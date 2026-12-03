import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntegrationModelGetSchema } from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .post('/integrations/', sValidator('json', IntegrationModelGetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:integration_id',
    sValidator('param', z.object({ integration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration_id',
    sValidator('param', z.object({ integration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:integration_id',
    sValidator('param', z.object({ integration_id: z.string() })),
    sValidator('json', IntegrationModelGetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id/activate',
    sValidator('param', z.object({ integration_id: z.string() })),
    sValidator('query', z.object({ secret: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
