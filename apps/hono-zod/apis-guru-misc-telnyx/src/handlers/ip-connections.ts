import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateIpConnectionRequestSchema, UpdateIpConnectionRequestSchema } from '../components'

export const ipConnectionsHandler = new Hono()
  .get(
    '/ip_connections',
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
        'filter[outbound.outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ip_connections', sValidator('json', CreateIpConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ip_connections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/ip_connections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ip_connections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateIpConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
