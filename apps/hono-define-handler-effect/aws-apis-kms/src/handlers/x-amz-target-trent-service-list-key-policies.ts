import { Hono } from 'hono'
import { postXAmzTargetTrentServiceListKeyPoliciesHandler } from '../routes'

export const xAmzTargetTrentServiceListKeyPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListKeyPolicies',
  postXAmzTargetTrentServiceListKeyPoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
