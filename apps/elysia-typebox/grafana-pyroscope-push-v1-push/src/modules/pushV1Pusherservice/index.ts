import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  PushV1PushRequestSchema,
  PushV1PushResponseSchema,
  PushV1RawProfileSeriesSchema,
  PushV1RawSampleSchema,
  TypesV1LabelPairSchema,
  TypesV1ProfileAnnotationSchema,
} from '../../components/schemas'
import { PushV1PusherserviceModel } from './model'

export const pushV1Pusherservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    PushV1PushRequest: PushV1PushRequestSchema,
    PushV1PushResponse: PushV1PushResponseSchema,
    PushV1RawProfileSeries: PushV1RawProfileSeriesSchema,
    PushV1RawSample: PushV1RawSampleSchema,
    TypesV1LabelPair: TypesV1LabelPairSchema,
    TypesV1ProfileAnnotation: TypesV1ProfileAnnotationSchema,
  })
  .post('/push.v1.PusherService/Push', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PushV1PusherserviceModel.pushV1PusherServicePushHeaders,
    body: 'PushV1PushRequest',
    response: { 200: 'PushV1PushResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'push.v1.PusherService'],
      summary: 'Push',
      operationId: 'push.v1.PusherService.Push',
    },
  })
