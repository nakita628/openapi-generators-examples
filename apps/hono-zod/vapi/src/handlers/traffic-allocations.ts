import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateTrafficAllocationDTOSchema } from '../components'

export const trafficAllocationsHandler = new Hono()
  .get(
    '/traffic-allocations',
    sValidator(
      'query',
      z.object({
        assistantId: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/traffic-allocations', sValidator('json', CreateTrafficAllocationDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/traffic-allocations/latest',
    sValidator('query', z.object({ assistantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic-allocations/metrics',
    sValidator(
      'query',
      z.object({
        assistantId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        bucket: z.enum(['hour', 'day']).exactOptional(),
        structuredOutputIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()).max(5),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/traffic-allocations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
