import { Elysia } from 'elysia'
import {
  BodySingFrameVolumeSingFrameVolumePostSchema,
  FrameAudioQuerySchema,
  FramePhonemeSchema,
  HTTPValidationErrorSchema,
  NoteSchema,
  ScoreSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SingFrameVolumeModel } from './model'

export const singFrameVolume = new Elysia()
  .model({
    BodySingFrameVolumeSingFrameVolumePost: BodySingFrameVolumeSingFrameVolumePostSchema,
    FrameAudioQuery: FrameAudioQuerySchema,
    FramePhoneme: FramePhonemeSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Note: NoteSchema,
    Score: ScoreSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/sing_frame_volume', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SingFrameVolumeModel.sing_frame_volumeQuery,
    body: 'BodySingFrameVolumeSingFrameVolumePost',
    response: {
      200: SingFrameVolumeModel.sing_frame_volumeResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['クエリ編集'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      operationId: 'sing_frame_volume',
    },
  })
