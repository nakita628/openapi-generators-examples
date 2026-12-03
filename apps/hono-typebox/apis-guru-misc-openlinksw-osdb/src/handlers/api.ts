import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExecBodySchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/actions/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), actionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/actions/:serviceId/:actionId/exec',
    tbValidator('param', Type.Object({ serviceId: Type.String(), actionId: Type.String() })),
    tbValidator('json', ExecBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId/help',
    tbValidator('param', Type.Object({ serviceId: Type.String(), actionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/login', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/services', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/services',
    tbValidator(
      'json',
      Type.Object({
        service_description_url: Type.String({
          description: 'The URL of the resource containing the service description to load.',
        }),
        service_moniker: Type.Optional(
          Type.String({
            description:
              'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
