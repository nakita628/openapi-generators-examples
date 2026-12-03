import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TelemetryRecordSchema } from '../components'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
  sValidator(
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
  sValidator(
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
