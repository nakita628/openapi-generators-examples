import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      keywordId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
