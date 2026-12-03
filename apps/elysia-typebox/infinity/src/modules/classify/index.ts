import { Elysia } from 'elysia'
import {
  ClassifyInputSchema,
  ClassifyResultSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
  ClassifyObjectSchema,
  UsageSchema,
} from '../../components/schemas'
import { ClassifyModel } from './model'

export const classify = new Elysia()
  .model({
    ClassifyInput: ClassifyInputSchema,
    ClassifyResult: ClassifyResultSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
    ClassifyObject: ClassifyObjectSchema,
    Usage: UsageSchema,
  })
  .post('/classify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClassifyInput',
    response: { 200: 'ClassifyResult', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: ' Classify',
      description:
        'Score or Classify Sentiments\n\n```python\nimport requests\nrequests.post("http://..:7997/classify",\n    json={"model":"SamLowe/roberta-base-go_emotions","input":["I am not having a great day."]})\n```',
      operationId: 'classify',
    },
  })
