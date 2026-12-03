import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SpeakerSchema,
  SpeakerStyleSchema,
  SpeakerSupportedFeaturesSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SingersModel } from './model'

export const singers = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Speaker: SpeakerSchema,
    SpeakerStyle: SpeakerStyleSchema,
    SpeakerSupportedFeatures: SpeakerSupportedFeaturesSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/singers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SingersModel.singersQuery,
    response: { 200: SingersModel.singersResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['話者情報'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      operationId: 'singers',
    },
  })
