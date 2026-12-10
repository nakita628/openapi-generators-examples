import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const metricsHandler = new Hono()
  .get(
    '/metrics/invocations/global',
    sValidator('query', v.partial(v.object({ day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metrics/conformance/aggregate', (c) => { throw new Error('Not implemented') })
  .get(
    '/metrics/conformance/service/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/top',
    sValidator(
      'query',
      v.partial(
        v.object({
          day: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/:serviceName/:serviceVersion',
    sValidator('param', v.object({ serviceName: v.string(), serviceVersion: v.string() })),
    sValidator('query', v.partial(v.object({ day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global/latest',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/tests/latest',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
