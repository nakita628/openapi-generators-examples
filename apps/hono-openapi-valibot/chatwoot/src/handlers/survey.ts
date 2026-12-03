import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      conversation_uuid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
