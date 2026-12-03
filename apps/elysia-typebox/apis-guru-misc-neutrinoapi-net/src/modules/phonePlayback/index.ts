import { Elysia } from 'elysia'
import { APIErrorSchema, PhonePlaybackResponseSchema } from '../../components/schemas'
import { PhonePlaybackModel } from './model'

export const phonePlayback = new Elysia()
  .model({ APIError: APIErrorSchema, PhonePlaybackResponse: PhonePlaybackResponseSchema })
  .post('/phone-playback', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhonePlaybackModel.PhonePlaybackBody,
    response: {
      200: 'PhonePlaybackResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Telephony'],
      summary: 'Phone Playback',
      description: 'Make an automated call to any valid phone number and playback an audio message',
      operationId: 'PhonePlayback',
    },
  })
