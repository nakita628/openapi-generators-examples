import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, TranslateRequestSchema, TranslateResponseSchema } from '../components'

export const translateHandler = new Hono().post(
  '/translate',
  describeRoute({
    description: 'Translates input text inot a given language.',
    operationId: 'translate',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TranslateResponseSchema) } },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(type({ 'errors?': type(ErrorSchema).array() })) },
        },
        description: 'Bad Request',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(type({ 'errors?': type(ErrorSchema).array() })) },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    tags: ['language'],
  }),
  validator('json', TranslateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
