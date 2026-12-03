import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const tunnelauthHandler = new Hono()
  .get(
    '/tunnelauth',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Authentication'] }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          cluster: v.string(),
          name: v.string(),
          port: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pb: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tunnelauth',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Authentication'] }),
    validator(
      'query',
      v.partial(
        v.object({
          op: v.string(),
          id: v.string(),
          cluster: v.string(),
          name: v.string(),
          port: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
