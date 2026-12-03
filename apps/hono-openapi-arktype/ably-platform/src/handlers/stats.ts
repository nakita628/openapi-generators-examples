import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponse } from '../components'

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    summary: 'Retrieve usage statistics for an application',
    operationId: 'getStats',
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
    tags: ['Stats'],
    responses: {
      '2XX': { description: 'OK', content: { 'application/json': { schema: resolver(type({})) } } },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'start?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': 'string',
      'direction?': "'forwards' | 'backwards'",
      'unit?': "'minute' | 'hour' | 'day' | 'month'",
    }),
  ),
  validator('header', type({ 'x-ably-version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
