import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  describeRoute({
    description: '',
    operationId: 'Get suggestions',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  options: [
                    { id: '310M200US42660', name: 'Seattle Metro Area (WA)', type: 'regions.msa' },
                    { id: '1600000US5363000', name: 'Seattle, WA', type: 'regions.place' },
                  ],
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get suggestions',
    tags: [],
  }),
  validator(
    'param',
    type({ type: "'entity' | 'category' | 'publisher' | 'dataset' | 'question'" }),
  ),
  validator(
    'query',
    type({
      query: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'variable_id?': 'string',
      'app_token?': 'string',
    }),
  ),
  validator('header', type({ 'x-app-token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
