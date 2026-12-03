import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteHsmRequestSchema } from '../components'

export const xAmzTargetBaldrApiServiceDeleteHsmHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DeleteHsm',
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
      'x-amz-target': "'BaldrApiService.DeleteHsm'",
    }),
  ),
  sValidator('json', DeleteHsmRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
