import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PostRequestSchema, PredictionResultsSchema, ValidationErrorsSchema } from '../components'

export const emotionHandler = new Hono().post(
  '/emotion',
  describeRoute({
    description:
      'Detect the emotions of the text.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* joy\n* love\n* sadness\n* surprise\n* uncategorized',
    operationId: 'emotion',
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
    summary: 'Emotion Analysis',
    tags: ['Text Analysis'],
  }),
  validator(
    'query',
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  validator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
