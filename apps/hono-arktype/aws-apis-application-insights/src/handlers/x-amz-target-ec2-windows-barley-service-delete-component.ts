import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteComponentRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDeleteComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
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
      'x-amz-target': "'EC2WindowsBarleyService.DeleteComponent'",
    }),
  ),
  sValidator('json', DeleteComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
