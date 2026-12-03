import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const surveyHandler = new Hono().get(
  '/survey/responses/:conversation_uuid',
  describeRoute({
    tags: ['CSAT Survey Page'],
    operationId: 'get-csat-survey-page',
    summary: 'Get CSAT survey page',
    description:
      'You can redirect the client to this URL, instead of implementing the CSAT survey component yourself.',
    security: [],
    responses: { '200': { description: 'Success' } },
  }),
  validator(
    'param',
    type({
      conversation_uuid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
