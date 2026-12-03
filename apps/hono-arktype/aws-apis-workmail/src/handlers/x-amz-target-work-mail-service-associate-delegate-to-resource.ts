import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateDelegateToResourceRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceAssociateDelegateToResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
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
      'x-amz-target': "'WorkMailService.AssociateDelegateToResource'",
    }),
  ),
  sValidator('json', AssociateDelegateToResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
