import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteLogPatternRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDeleteLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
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
      'x-amz-target': "'EC2WindowsBarleyService.DeleteLogPattern'",
    }),
  ),
  sValidator('json', DeleteLogPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
