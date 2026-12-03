import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteResourceRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteResource',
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
      'x-amz-target': "'WorkMailService.DeleteResource'",
    }),
  ),
  sValidator('json', DeleteResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
