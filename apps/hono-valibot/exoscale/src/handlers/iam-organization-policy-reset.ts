import { Hono } from 'hono'

export const iamOrganizationPolicyResetHandler = new Hono().post(
  '/iam-organization-policy:reset',
  (c) => { throw new Error('Not implemented') },
)
