import { Hono } from 'hono'
import { getIamOrganizationPolicyHandler, putIamOrganizationPolicyHandler } from '../routes'

export const iamOrganizationPolicyHandler = new Hono()
  .get(
    '/iam-organization-policy',
    getIamOrganizationPolicyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/iam-organization-policy',
    putIamOrganizationPolicyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
