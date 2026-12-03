import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PostRequestSchema, PredictionResultsSchema, ValidationErrorsSchema } from '../components'

export const sentimentHandler = new Hono().post(
  '/sentiment',
  describeRoute({
    description:
      'Evaluate the overall tonality of the text.\n\nSupported Languages: [`en`, `de`, `es`]\n\nReturned labels:\n* positive\n* negative',
    operationId: 'sentiment',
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
    summary: 'Sentiment Analysis',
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
