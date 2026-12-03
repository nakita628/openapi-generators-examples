import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListUsersRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceListUsersHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers',
  sValidator('query', type({ 'Limit?': 'string', 'PaginationToken?': 'string' })),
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.ListUsers'",
    }),
  ),
  sValidator('json', ListUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
