import { Hono } from 'hono'
import { postSecurityProfileBehaviorsValidateHandler } from '../routes'

export const securityProfileBehaviorsHandler = new Hono().post(
  '/security-profile-behaviors/validate',
  postSecurityProfileBehaviorsValidateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
