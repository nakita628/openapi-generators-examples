import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetUploadStatusRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.GetUploadStatus'",
    }),
  ),
  sValidator('json', GetUploadStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
