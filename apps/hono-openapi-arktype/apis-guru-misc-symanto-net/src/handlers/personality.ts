import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PostRequestSchema, PredictionResultsSchema, ValidationErrorsSchema } from '../components'

export const personalityHandler = new Hono().post(
  '/personality',
  describeRoute({
    description:
      'Predict the personality trait of author of any written text.\n\nSupported Languages: [`ar`, `de`, `en`, `es`, `fr`, `it`, `nl`, `pt`, `ru`, `tr`, `zh`]\n\nReturned labels:\n\n* emotional\n* rational',
    operationId: 'personality',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PredictionResultsSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(ValidationErrorsSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Personality Traits',
    tags: ['Text Analysis'],
  }),
  validator(
    'query',
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  validator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
