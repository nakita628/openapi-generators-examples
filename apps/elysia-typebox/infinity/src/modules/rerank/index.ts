import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ReRankResultSchema,
  RerankInputSchema,
  ValidationErrorSchema,
  ReRankObjectSchema,
  UsageSchema,
} from '../../components/schemas'
import { RerankModel } from './model'

export const rerank = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    ReRankResult: ReRankResultSchema,
    RerankInput: RerankInputSchema,
    ValidationError: ValidationErrorSchema,
    ReRankObject: ReRankObjectSchema,
    Usage: UsageSchema,
  })
  .post('/rerank', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RerankInput',
    response: { 200: 'ReRankResult', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: ' Rerank',
      description:
        'Rerank documents. Aligned with Cohere API (https://docs.cohere.com/reference/rerank)\n\n```python\nimport requests\nrequests.post("http://..:7997/rerank",\n    json={\n        "model":"mixedbread-ai/mxbai-rerank-xsmall-v1",\n        "query":"Where is Munich?",\n        "documents":["Munich is in Germany.", "The sky is blue."]\n    })\n```',
      operationId: 'rerank',
    },
  })
