import { Hono } from 'hono'
import { getSecurityProfilesPermissionsInstanceIdSecurityProfileIdHandler } from '../routes'

export const securityProfilesPermissionsHandler = new Hono().get(
  '/security-profiles-permissions/:InstanceId/:SecurityProfileId',
  getSecurityProfilesPermissionsInstanceIdSecurityProfileIdHandler(
    async (c, { param, query, header }) => { throw new Error('Not implemented') },
  ),
)
