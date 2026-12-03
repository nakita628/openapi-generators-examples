import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TelemetryRecordSchema } from '../components'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
  sValidator(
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
  sValidator(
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
