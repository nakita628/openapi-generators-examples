import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metricsHandler = new Hono()
  .get(
    '/metrics/invocations/global',
    sValidator('query', z.object({ day: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metrics/conformance/aggregate', (c) => { throw new Error('Not implemented') })
  .get(
    '/metrics/conformance/service/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/top',
    sValidator(
      'query',
      z.object({
        day: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/:serviceName/:serviceVersion',
    sValidator('param', z.object({ serviceName: z.string(), serviceVersion: z.string() })),
    sValidator('query', z.object({ day: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global/latest',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/tests/latest',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
