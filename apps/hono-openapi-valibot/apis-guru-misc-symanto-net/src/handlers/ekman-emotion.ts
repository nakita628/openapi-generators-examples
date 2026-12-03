import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PostRequestSchema, PredictionResultsSchema, ValidationErrorsSchema } from '../components'

export const ekmanEmotionHandler = new Hono().post(
  '/ekman-emotion',
  describeRoute({
    description:
      'Detect the emotions of the text based on Ekman.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* disgust\n* fear\n* joy\n* sadness\n* surprise\n* no-emotion',
    operationId: 'ekman-emotion',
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
