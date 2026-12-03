import { Elysia } from 'elysia'
import { BookSchema, SentenceSchema } from '../../components/schemas'
import { SentencesModel } from './model'

export const sentences = new Elysia()
  .model({ Book: BookSchema, Sentence: SentenceSchema })
  .get('/sentences', ({ query }) => { throw new Error('Not implemented') }, {
    query: SentencesModel.getSentencesQuery,
    response: { 200: SentencesModel.getSentencesResponse200 },
    detail: { tags: ['Sentences'], summary: 'A random sentence', operationId: 'get-sentences' },
  })
  .get('/sentences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SentencesModel.getSpecificSentenceParams,
    response: { 200: SentencesModel.getSpecificSentenceResponse200 },
    detail: {
      tags: ['Sentences'],
      summary: 'A specific sentence',
      operationId: 'get-specific-sentence',
    },
  })
