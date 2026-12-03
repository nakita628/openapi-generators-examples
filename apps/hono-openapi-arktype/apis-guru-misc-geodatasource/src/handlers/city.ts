import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
            schema: resolver(type('string')),
          },
        },
        description: 'Get response from longitude latitude lookup',
      },
    },
  }),
  validator(
    'query',
    type({
      key: 'string',
      lng: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      lat: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'format?': "'json' | 'xml'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
