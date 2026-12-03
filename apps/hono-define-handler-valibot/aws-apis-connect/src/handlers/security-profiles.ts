import { Hono } from 'hono'
import {
  putSecurityProfilesInstanceIdHandler,
  getSecurityProfilesInstanceIdSecurityProfileIdHandler,
  postSecurityProfilesInstanceIdSecurityProfileIdHandler,
  deleteSecurityProfilesInstanceIdSecurityProfileIdHandler,
} from '../routes'

export const securityProfilesHandler = new Hono()
  .put(
    '/security-profiles/:InstanceId',
    putSecurityProfilesInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    getSecurityProfilesInstanceIdSecurityProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    postSecurityProfilesInstanceIdSecurityProfileIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    deleteSecurityProfilesInstanceIdSecurityProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
