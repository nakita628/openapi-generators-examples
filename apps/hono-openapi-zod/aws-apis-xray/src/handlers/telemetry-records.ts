import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      TelemetryRecords: z.array(TelemetryRecordSchema).meta({ description: '<p/>' }),
      EC2InstanceId: z.string().max(20).meta({ description: '<p/>' }).exactOptional(),
      Hostname: z.string().max(255).meta({ description: '<p/>' }).exactOptional(),
      ResourceARN: z.string().max(500).meta({ description: '<p/>' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
