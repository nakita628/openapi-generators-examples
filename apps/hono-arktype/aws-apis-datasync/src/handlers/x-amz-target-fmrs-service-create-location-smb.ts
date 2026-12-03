import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLocationSmbRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateLocationSmbHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationSmb',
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
      'x-amz-target': "'FmrsService.CreateLocationSmb'",
    }),
  ),
  sValidator('json', CreateLocationSmbRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
