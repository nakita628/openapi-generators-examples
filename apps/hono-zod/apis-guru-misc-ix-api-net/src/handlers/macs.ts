import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MacAddressRequestSchema } from '../components'

export const macsHandler = new Hono()
  .get(
    '/macs',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        network_service_config: z.string().exactOptional(),
        address: z.string().exactOptional(),
        assigned_at: z.string().exactOptional(),
        valid_not_before: z.string().exactOptional(),
        valid_not_after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/macs', sValidator('json', MacAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/macs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/macs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
