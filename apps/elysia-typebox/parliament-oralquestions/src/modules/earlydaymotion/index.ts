import { Elysia } from 'elysia'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
  MemberForDateSchema,
  PagingInfoSchema,
  PublishedWrittenQuestionSchema,
  StatusCountSchema,
} from '../../components/schemas'
import { EarlydaymotionModel } from './model'

export const earlydaymotion = new Elysia()
  .model({
    ApiResponseListPublishedWrittenQuestion: ApiResponseListPublishedWrittenQuestionSchema,
    ApiResponseObject: ApiResponseObjectSchema,
    MemberForDate: MemberForDateSchema,
    PagingInfo: PagingInfoSchema,
    PublishedWrittenQuestion: PublishedWrittenQuestionSchema,
    StatusCount: StatusCountSchema,
  })
  .get('/EarlyDayMotion/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EarlydaymotionModel.PublishedEarlyDayMotion_GetParams,
    response: {
      200: 'ApiResponseListPublishedWrittenQuestion',
      400: 'ApiResponseObject',
      404: 'ApiResponseObject',
    },
    detail: {
      tags: ['Early Day Motions'],
      summary: 'Returns a single Early Day Motion by ID',
      description: 'Get a single Early Day Motion which has the ID specified.',
      operationId: 'PublishedEarlyDayMotion_Get',
    },
  })
