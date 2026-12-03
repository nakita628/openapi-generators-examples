import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ExecBodySchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/actions/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId',
    sValidator('param', v.object({ serviceId: v.string(), actionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/actions/:serviceId/:actionId/exec',
    sValidator('param', v.object({ serviceId: v.string(), actionId: v.string() })),
    sValidator('json', ExecBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId/help',
    sValidator('param', v.object({ serviceId: v.string(), actionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/login', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/services', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/services',
    sValidator(
      'json',
      v.object({
        service_description_url: v.pipe(
          v.string(),
          v.description('The URL of the resource containing the service description to load.'),
        ),
        service_moniker: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
