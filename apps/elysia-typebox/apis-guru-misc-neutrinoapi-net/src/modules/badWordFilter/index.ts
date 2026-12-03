import { Elysia } from 'elysia'
import { APIErrorSchema, BadWordFilterResponseSchema } from '../../components/schemas'
import { BadWordFilterModel } from './model'

export const badWordFilter = new Elysia()
  .model({ APIError: APIErrorSchema, BadWordFilterResponse: BadWordFilterResponseSchema })
  .post('/bad-word-filter', ({ body }) => { throw new Error('Not implemented') }, {
    body: BadWordFilterModel.BadWordFilterBody,
    response: {
      200: 'BadWordFilterResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Data Tools'],
      summary: 'Bad Word Filter',
      description: 'Detect bad words, swear words and profanity in a given text',
      operationId: 'BadWordFilter',
    },
  })
