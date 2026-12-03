import { Elysia } from 'elysia'
import {
  BackendConnectionErrorsSchema,
  InvalidRequestExceptionSchema,
  NullableIntegerSchema,
  PutTelemetryRecordsResultSchema,
  TelemetryRecordSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { TelemetryrecordsModel } from './model'

export const telemetryrecords = new Elysia()
  .model({
    BackendConnectionErrors: BackendConnectionErrorsSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableInteger: NullableIntegerSchema,
    PutTelemetryRecordsResult: PutTelemetryRecordsResultSchema,
    TelemetryRecord: TelemetryRecordSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/TelemetryRecords', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TelemetryrecordsModel.PutTelemetryRecordsHeaders,
    body: TelemetryrecordsModel.PutTelemetryRecordsBody,
    response: {
      200: 'PutTelemetryRecordsResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Used by the Amazon Web Services X-Ray daemon to upload telemetry.',
      operationId: 'PutTelemetryRecords',
    },
  })
