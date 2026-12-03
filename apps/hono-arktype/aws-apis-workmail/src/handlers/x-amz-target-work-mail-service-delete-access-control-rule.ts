import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteAccessControlRuleRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteAccessControlRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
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
      'x-amz-target': "'WorkMailService.DeleteAccessControlRule'",
    }),
  ),
  sValidator('json', DeleteAccessControlRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
