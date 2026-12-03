import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetServiceSettingRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetServiceSettingHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetServiceSetting',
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
      'x-amz-target': "'AmazonSSM.GetServiceSetting'",
    }),
  ),
  sValidator('json', GetServiceSettingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
