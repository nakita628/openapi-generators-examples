import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResetPasswordRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceResetPasswordHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ResetPassword',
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
      'x-amz-target': "'WorkMailService.ResetPassword'",
    }),
  ),
  sValidator('json', ResetPasswordRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
