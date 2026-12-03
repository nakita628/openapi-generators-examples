import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateServiceSettingRequestSchema } from '../components'

export const xAmzTargetAmazonSsmUpdateServiceSettingHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateServiceSetting',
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
      'x-amz-target': "'AmazonSSM.UpdateServiceSetting'",
    }),
  ),
  sValidator('json', UpdateServiceSettingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
