import { Elysia } from 'elysia'
import { DTMFRequestSchema, DTMFResponseSchema, UuidSchema } from '../../components/schemas'
import { DtmfModel } from './model'

export const dtmf = new Elysia()
  .model({ DTMFRequest: DTMFRequestSchema, DTMFResponse: DTMFResponseSchema, Uuid: UuidSchema })
  .put('/:uuid/dtmf', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DtmfModel.startDTMFParams,
    body: 'DTMFRequest',
    response: { 200: 'DTMFResponse' },
    detail: {
      tags: ['Play DTMF'],
      summary: 'Play DTMF tones into a call',
      description: 'Play DTMF tones into a call',
      operationId: 'startDTMF',
      security: [{ bearerAuth: [] }],
    },
  })
