import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SpeakerSchema,
  SpeakerStyleSchema,
  SpeakerSupportedFeaturesSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SpeakersModel } from './model'

export const speakers = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Speaker: SpeakerSchema,
    SpeakerStyle: SpeakerStyleSchema,
    SpeakerSupportedFeatures: SpeakerSupportedFeaturesSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/speakers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpeakersModel.speakersQuery,
    response: { 200: SpeakersModel.speakersResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['話者情報'],
      summary: '話者情報の一覧を取得する',
      description: '話者情報の一覧を返します。',
      operationId: 'speakers',
    },
  })
