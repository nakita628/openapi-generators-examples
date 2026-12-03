import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, ReRankResultSchema, RerankInputSchema } from '../components'

export const rerankHandler = new Hono().post(
  '/rerank',
  describeRoute({
    summary: ' Rerank',
    description:
      'Rerank documents. Aligned with Cohere API (https://docs.cohere.com/reference/rerank)\n\n```python\nimport requests\nrequests.post("http://..:7997/rerank",\n    json={\n        "model":"mixedbread-ai/mxbai-rerank-xsmall-v1",\n        "query":"Where is Munich?",\n        "documents":["Munich is in Germany.", "The sky is blue."]\n    })\n```',
    operationId: 'rerank',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReRankResultSchema)) },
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
  validator('json', Schema.toStandardSchemaV1(RerankInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
