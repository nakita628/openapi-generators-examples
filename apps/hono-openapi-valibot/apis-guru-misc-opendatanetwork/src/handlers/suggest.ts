import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({ type: v.picklist(['entity', 'category', 'publisher', 'dataset', 'question']) }),
  ),
  validator(
    'query',
    v.object({
      query: v.string(),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '5',
        ),
        v.metadata({ default: 5 }),
      ),
      variable_id: v.optional(v.string()),
      app_token: v.optional(v.string()),
    }),
  ),
  validator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
