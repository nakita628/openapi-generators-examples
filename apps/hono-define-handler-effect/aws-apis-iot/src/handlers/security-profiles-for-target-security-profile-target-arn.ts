import { Hono } from 'hono'
import { getSecurityProfilesForTargetSecurityProfileTargetArnHandler } from '../routes'

export const securityProfilesForTargetSecurityProfileTargetArnHandler = new Hono().get(
  '/security-profiles-for-target#securityProfileTargetArn',
  getSecurityProfilesForTargetSecurityProfileTargetArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
