import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExecBodySchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/actions/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId',
    sValidator('param', z.object({ serviceId: z.string(), actionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/actions/:serviceId/:actionId/exec',
    sValidator('param', z.object({ serviceId: z.string(), actionId: z.string() })),
    sValidator('json', ExecBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId/help',
    sValidator('param', z.object({ serviceId: z.string(), actionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/login', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/services', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/services',
    sValidator(
      'json',
      z.object({
        service_description_url: z
          .string()
          .meta({
            description: 'The URL of the resource containing the service description to load.',
          }),
        service_moniker: z
          .string()
          .meta({
            description:
              'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
