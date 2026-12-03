import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExecBodySchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/actions/:serviceId', sValidator('param', type({ serviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/actions/:serviceId/:actionId',
    sValidator('param', type({ serviceId: 'string', actionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/actions/:serviceId/:actionId/exec',
    sValidator('param', type({ serviceId: 'string', actionId: 'string' })),
    sValidator('json', ExecBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId/help',
    sValidator('param', type({ serviceId: 'string', actionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/login', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/services', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/services',
    sValidator(
      'json',
      type({
        service_description_url: type('string').describe(
          'The URL of the resource containing the service description to load.',
        ),
        'service_moniker?': type('string').describe(
          'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/services/:serviceId', sValidator('param', type({ serviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/services/:serviceId',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
