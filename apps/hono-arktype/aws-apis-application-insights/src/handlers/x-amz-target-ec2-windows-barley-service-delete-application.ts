import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteApplicationRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDeleteApplicationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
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
      'x-amz-target': "'EC2WindowsBarleyService.DeleteApplication'",
    }),
  ),
  sValidator('json', DeleteApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
