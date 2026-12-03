import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cityHandler = new Hono().get(
  '/city',
  describeRoute({
    description: 'Get City name by using latitude and longitude',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': { value: '{"country":"","region":"","city":"","latitude":"","longitude":""}' },
            },
            schema: resolver(v.string()),
          },
        },
        description: 'Get response from longitude latitude lookup',
      },
    },
  }),
  validator(
    'query',
    v.object({
      key: v.string(),
      lng: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      lat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
