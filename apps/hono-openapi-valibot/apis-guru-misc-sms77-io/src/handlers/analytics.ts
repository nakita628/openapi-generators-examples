import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const analyticsHandler = new Hono().get(
  '/analytics',
  describeRoute({
    operationId: 'Analytics',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  date: v.string(),
                  direct: v.pipe(v.number(), v.integer()),
                  economy: v.pipe(v.number(), v.integer()),
                  hlr: v.pipe(v.number(), v.integer()),
                  inbound: v.pipe(v.number(), v.integer()),
                  mnp: v.pipe(v.number(), v.integer()),
                  usage_eur: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  voice: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['analytics'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        start: v.string(),
        end: v.string(),
        label: v.string(),
        subaccounts: v.string(),
        group_by: v.picklist(['date', 'label', 'subaccount', 'country']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
