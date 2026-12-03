import { Elysia } from 'elysia'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
  MemberForDateSchema,
  PagingInfoSchema,
  PublishedWrittenQuestionSchema,
  StatusCountSchema,
} from '../../components/schemas'
import { OralquestiontimesModel } from './model'

export const oralquestiontimes = new Elysia()
  .model({
    ApiResponseListPublishedWrittenQuestion: ApiResponseListPublishedWrittenQuestionSchema,
    ApiResponseObject: ApiResponseObjectSchema,
    MemberForDate: MemberForDateSchema,
    PagingInfo: PagingInfoSchema,
    PublishedWrittenQuestion: PublishedWrittenQuestionSchema,
    StatusCount: StatusCountSchema,
  })
  .get('/oralquestiontimes/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: OralquestiontimesModel.PublishedOralQuestionTime_GetQuery,
    response: { 200: 'ApiResponseListPublishedWrittenQuestion', 400: 'ApiResponseObject' },
    detail: {
      tags: ['Oral Question Times'],
      summary: 'Returns a list of oral question times',
      description: 'A list of oral question times meeting the specified criteria.',
      operationId: 'PublishedOralQuestionTime_Get',
    },
  })
