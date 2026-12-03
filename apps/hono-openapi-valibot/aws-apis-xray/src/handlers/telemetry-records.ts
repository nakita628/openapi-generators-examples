import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  PutTelemetryRecordsResultSchema,
  TelemetryRecordSchema,
} from '../components'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
  describeRoute({
    operationId: 'PutTelemetryRecords',
    description: 'Used by the Amazon Web Services X-Ray daemon to upload telemetry.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutTelemetryRecordsResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      TelemetryRecords: v.pipe(v.array(TelemetryRecordSchema), v.description('<p/>')),
      EC2InstanceId: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(20)), v.description('<p/>')),
      ),
      Hostname: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('<p/>'))),
      ResourceARN: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('<p/>')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
