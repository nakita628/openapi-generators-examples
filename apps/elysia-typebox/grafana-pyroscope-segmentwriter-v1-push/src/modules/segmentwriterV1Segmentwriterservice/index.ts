import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  SegmentwriterV1PushRequestSchema,
  SegmentwriterV1PushResponseSchema,
  TypesV1LabelPairSchema,
  TypesV1ProfileAnnotationSchema,
} from '../../components/schemas'
import { SegmentwriterV1SegmentwriterserviceModel } from './model'

export const segmentwriterV1Segmentwriterservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    SegmentwriterV1PushRequest: SegmentwriterV1PushRequestSchema,
    SegmentwriterV1PushResponse: SegmentwriterV1PushResponseSchema,
    TypesV1LabelPair: TypesV1LabelPairSchema,
    TypesV1ProfileAnnotation: TypesV1ProfileAnnotationSchema,
  })
  .post('/segmentwriter.v1.SegmentWriterService/Push', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      SegmentwriterV1SegmentwriterserviceModel.segmentwriterV1SegmentWriterServicePushHeaders,
    body: 'SegmentwriterV1PushRequest',
    response: { 200: 'SegmentwriterV1PushResponse', default: 'ConnectError' },
    detail: {
      tags: ['segmentwriter.v1.SegmentWriterService'],
      summary: 'Push',
      operationId: 'segmentwriter.v1.SegmentWriterService.Push',
    },
  })
