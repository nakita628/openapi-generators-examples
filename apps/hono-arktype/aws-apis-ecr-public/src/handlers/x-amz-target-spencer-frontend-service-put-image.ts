import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutImageRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServicePutImageHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.PutImage',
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
      'x-amz-target': "'SpencerFrontendService.PutImage'",
    }),
  ),
  sValidator('json', PutImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
