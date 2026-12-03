import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { KeywordSchema } from '../components'

export const keywordHandler = new Hono().get(
  '/keyword/:keywordId',
  describeRoute({
    summary: 'Get keyword',
    description: 'Returns a single keyword in JSON format.\n',
    tags: ['other'],
    responses: {
      '200': {
        description: 'Keyword returned',
        content: { 'application/json': { schema: resolver(KeywordSchema) } },
      },
    },
  }),
  validator(
    'param',
    z.object({
      keywordId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
