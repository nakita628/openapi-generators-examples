import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FindingsSchema } from '../components'

export const getfindingsHandler = new Hono().get(
  '/getfindings/:scanId',
  describeRoute({
    description: 'Get findings on finished scans.',
    operationId: 'GetFindingPage',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FindingsSchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Get findings on finished scans',
    tags: ['patrowl-engine'],
  }),
  validator(
    'param',
    type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
