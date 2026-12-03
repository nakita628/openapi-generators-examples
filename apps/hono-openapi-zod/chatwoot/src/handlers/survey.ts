import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      conversation_uuid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
