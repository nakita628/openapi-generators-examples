import { Hono } from 'hono'
import {
  getAssignmentRolesXAmzSsoBearerTokenAccountIdHandler,
  getAssignmentAccountsXAmzSsoBearerTokenHandler,
} from '../routes'

export const assignmentHandler = new Hono()
  .get(
    '/assignment/roles#x-amz-sso_bearer_token&account_id',
    getAssignmentRolesXAmzSsoBearerTokenAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assignment/accounts#x-amz-sso_bearer_token',
    getAssignmentAccountsXAmzSsoBearerTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
