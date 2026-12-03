import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TelemetryRecordSchema } from '../components'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      TelemetryRecords: Type.Array(TelemetryRecordSchema, { description: '<p/>' }),
      EC2InstanceId: Type.Optional(Type.String({ maxLength: 20, description: '<p/>' })),
      Hostname: Type.Optional(Type.String({ maxLength: 255, description: '<p/>' })),
      ResourceARN: Type.Optional(Type.String({ maxLength: 500, description: '<p/>' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
