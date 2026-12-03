import { Hono } from 'hono'
import { getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenHandler } from '../routes'

export const federationHandler = new Hono().get(
  '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
  getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenHandler(
    async (c, { query, header }) => { throw new Error('Not implemented') },
  ),
)
