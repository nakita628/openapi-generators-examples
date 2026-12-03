import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
            schema: resolver(z.string()),
          },
        },
        description: 'Get response from longitude latitude lookup',
      },
    },
  }),
  validator(
    'query',
    z.object({
      key: z.string(),
      lng: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      lat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      format: z.enum(['json', 'xml']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
