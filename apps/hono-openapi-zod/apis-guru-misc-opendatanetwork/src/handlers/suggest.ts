import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({ type: z.enum(['entity', 'category', 'publisher', 'dataset', 'question']) }),
  ),
  validator(
    'query',
    z.object({
      query: z.string(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      variable_id: z.string().exactOptional(),
      app_token: z.string().exactOptional(),
    }),
  ),
  validator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
