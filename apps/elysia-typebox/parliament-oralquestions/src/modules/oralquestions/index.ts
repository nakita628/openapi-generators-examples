import { Elysia } from 'elysia'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
  MemberForDateSchema,
  PagingInfoSchema,
  PublishedWrittenQuestionSchema,
  StatusCountSchema,
} from '../../components/schemas'
import { OralquestionsModel } from './model'

export const oralquestions = new Elysia()
  .model({
    ApiResponseListPublishedWrittenQuestion: ApiResponseListPublishedWrittenQuestionSchema,
    ApiResponseObject: ApiResponseObjectSchema,
    MemberForDate: MemberForDateSchema,
    PagingInfo: PagingInfoSchema,
    PublishedWrittenQuestion: PublishedWrittenQuestionSchema,
    StatusCount: StatusCountSchema,
  })
  .get('/oralquestions/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: OralquestionsModel.PublishedOralQuestion_GetQuery,
    response: { 200: 'ApiResponseListPublishedWrittenQuestion', 400: 'ApiResponseObject' },
    detail: {
      tags: ['Oral Questions'],
      summary: 'Returns a list of oral questions',
      description: 'A list of oral questions meeting the specified criteria.',
      operationId: 'PublishedOralQuestion_Get',
    },
  })
