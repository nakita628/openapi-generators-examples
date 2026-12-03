import { Elysia } from 'elysia'
import { CreateAnswerRequestSchema, CreateAnswerResponseSchema } from '../../components/schemas'
import { AnswersModel } from './model'

export const answers = new Elysia()
  .model({
    CreateAnswerRequest: CreateAnswerRequestSchema,
    CreateAnswerResponse: CreateAnswerResponseSchema,
  })
  .post('/answers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnswerRequest',
    response: { 200: 'CreateAnswerResponse' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Answers the specified question using the provided documents and examples.\n\nThe endpoint first [searches](/docs/api-reference/searches) over provided documents or files to find relevant context. The relevant context is combined with the provided examples and question to create the prompt for [completion](/docs/api-reference/completions).\n',
      operationId: 'createAnswer',
    },
  })
