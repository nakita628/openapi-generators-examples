import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TelemetryRecordSchema } from '../components'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      TelemetryRecords: type(TelemetryRecordSchema).array().describe('<p/>'),
      'EC2InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('<p/>'),
      'Hostname?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('<p/>'),
      'ResourceARN?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('<p/>'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
