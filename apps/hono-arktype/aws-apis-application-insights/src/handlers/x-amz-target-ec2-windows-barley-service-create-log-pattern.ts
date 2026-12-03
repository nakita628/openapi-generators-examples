import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLogPatternRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceCreateLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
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
      'x-amz-target': "'EC2WindowsBarleyService.CreateLogPattern'",
    }),
  ),
  sValidator('json', CreateLogPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
