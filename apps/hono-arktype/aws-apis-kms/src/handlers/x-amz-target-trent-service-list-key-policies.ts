import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListKeyPoliciesRequestSchema } from '../components'

export const xAmzTargetTrentServiceListKeyPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListKeyPolicies',
  sValidator('query', type({ 'Limit?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'TrentService.ListKeyPolicies'",
    }),
  ),
  sValidator('json', ListKeyPoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
