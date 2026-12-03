import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateComponentRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceUpdateComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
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
      'x-amz-target': "'EC2WindowsBarleyService.UpdateComponent'",
    }),
  ),
  sValidator('json', UpdateComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
