import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SpeakerInfoSchema,
  StyleInfoSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SingerInfoModel } from './model'

export const singerInfo = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SpeakerInfo: SpeakerInfoSchema,
    StyleInfo: StyleInfoSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/singer_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: SingerInfoModel.singer_infoQuery,
    response: { 200: 'SpeakerInfo', 422: 'HTTPValidationError' },
    detail: {
      tags: ['話者情報'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      operationId: 'singer_info',
    },
  })
