import { Elysia } from 'elysia'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
  MemberForDateSchema,
  PagingInfoSchema,
  PublishedWrittenQuestionSchema,
  StatusCountSchema,
} from '../../components/schemas'
import { EarlydaymotionsModel } from './model'

export const earlydaymotions = new Elysia()
  .model({
    ApiResponseListPublishedWrittenQuestion: ApiResponseListPublishedWrittenQuestionSchema,
    ApiResponseObject: ApiResponseObjectSchema,
    MemberForDate: MemberForDateSchema,
    PagingInfo: PagingInfoSchema,
    PublishedWrittenQuestion: PublishedWrittenQuestionSchema,
    StatusCount: StatusCountSchema,
  })
  .get('/EarlyDayMotions/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: EarlydaymotionsModel.getEarlyDayMotionsListQuery,
    response: { 200: 'ApiResponseListPublishedWrittenQuestion', 400: 'ApiResponseObject' },
    detail: {
      tags: ['Early Day Motions'],
      summary: 'Returns a list of Early Day Motions',
      description:
        'Get a list of Early Day Motions which meet the specified criteria. Only supports Published and Withdrawn status.',
      operationId: 'getEarlyDayMotionsList',
    },
  })
