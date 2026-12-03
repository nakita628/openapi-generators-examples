import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      keywordId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
