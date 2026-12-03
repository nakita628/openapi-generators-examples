import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClassifyInputSchema, ClassifyResultSchema, HTTPValidationErrorSchema } from '../components'

export const classifyHandler = new Hono().post(
  '/classify',
  describeRoute({
    summary: ' Classify',
    description:
      'Score or Classify Sentiments\n\n```python\nimport requests\nrequests.post("http://..:7997/classify",\n    json={"model":"SamLowe/roberta-base-go_emotions","input":["I am not having a great day."]})\n```',
    operationId: 'classify',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassifyResultSchema)) },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ClassifyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
