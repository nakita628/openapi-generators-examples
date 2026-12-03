import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateFqdnConnectionRequestSchema, UpdateFqdnConnectionRequestSchema } from '../components'

export const fqdnConnectionsHandler = new Hono()
  .get(
    '/fqdn_connections',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fqdn_connections', sValidator('json', CreateFqdnConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/fqdn_connections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/fqdn_connections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/fqdn_connections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateFqdnConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
