import { Elysia } from 'elysia'
import {
  CreateClassificationRequestSchema,
  CreateClassificationResponseSchema,
} from '../../components/schemas'
import { ClassificationsModel } from './model'

export const classifications = new Elysia()
  .model({
    CreateClassificationRequest: CreateClassificationRequestSchema,
    CreateClassificationResponse: CreateClassificationResponseSchema,
  })
  .post('/classifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateClassificationRequest',
    response: { 200: 'CreateClassificationResponse' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Classifies the specified `query` using provided examples.\n\nThe endpoint first [searches](/docs/api-reference/searches) over the labeled examples\nto select the ones most relevant for the particular query. Then, the relevant examples\nare combined with the query to construct a prompt to produce the final label via the\n[completions](/docs/api-reference/completions) endpoint.\n\nLabeled examples can be provided via an uploaded `file`, or explicitly listed in the\nrequest using the `examples` parameter for quick tests and small scale use cases.\n',
      operationId: 'createClassification',
    },
  })
