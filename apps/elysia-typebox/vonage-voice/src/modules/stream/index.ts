import { Elysia } from 'elysia'
import {
  StartStreamRequestSchema,
  StartStreamResponseSchema,
  StopStreamResponseSchema,
  UuidSchema,
} from '../../components/schemas'
import { StreamModel } from './model'

export const stream = new Elysia()
  .model({
    StartStreamRequest: StartStreamRequestSchema,
    StartStreamResponse: StartStreamResponseSchema,
    StopStreamResponse: StopStreamResponseSchema,
    Uuid: UuidSchema,
  })
  .put('/:uuid/stream', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StreamModel.startStreamParams,
    body: 'StartStreamRequest',
    response: { 200: 'StartStreamResponse' },
    detail: {
      tags: ['Stream Audio'],
      summary: 'Play an audio file into a call',
      description: 'Play an audio file into a call',
      operationId: 'startStream',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:uuid/stream', ({ params }) => { throw new Error('Not implemented') }, {
    params: StreamModel.stopStreamParams,
    response: { 200: 'StopStreamResponse' },
    detail: {
      tags: ['Stream Audio'],
      summary: 'Stop playing an audio file into a call',
      description: 'Stop playing an audio file into a call',
      operationId: 'stopStream',
      security: [{ bearerAuth: [] }],
    },
  })
