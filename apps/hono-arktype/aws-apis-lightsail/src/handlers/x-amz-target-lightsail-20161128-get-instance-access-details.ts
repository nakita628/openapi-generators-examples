import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetInstanceAccessDetailsRequestSchema } from '../components'

export const xAmzTargetLightsail20161128GetInstanceAccessDetailsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails',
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
      'x-amz-target': "'Lightsail_20161128.GetInstanceAccessDetails'",
    }),
  ),
  sValidator('json', GetInstanceAccessDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
