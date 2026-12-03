import { Hono } from 'hono'
import { postIamOrganizationPolicyResetHandler } from '../routes'

export const iamOrganizationPolicyResetHandler = new Hono().post(
  '/iam-organization-policy:reset',
  postIamOrganizationPolicyResetHandler(async (c) => { throw new Error('Not implemented') }),
)
