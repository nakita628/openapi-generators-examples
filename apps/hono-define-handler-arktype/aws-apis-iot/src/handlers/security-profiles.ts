import { Hono } from 'hono'
import {
  putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler,
  deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler,
  getSecurityProfilesSecurityProfileNameHandler,
  postSecurityProfilesSecurityProfileNameHandler,
  deleteSecurityProfilesSecurityProfileNameHandler,
  patchSecurityProfilesSecurityProfileNameHandler,
  getSecurityProfilesHandler,
  getSecurityProfilesSecurityProfileNameTargetsHandler,
} from '../routes'

export const securityProfilesHandler = new Hono()
  .put(
    '/security-profiles/:securityProfileName/targets#securityProfileTargetArn',
    putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/security-profiles/:securityProfileName/targets#securityProfileTargetArn',
    deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/security-profiles/:securityProfileName',
    getSecurityProfilesSecurityProfileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/security-profiles/:securityProfileName',
    postSecurityProfilesSecurityProfileNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/security-profiles/:securityProfileName',
    deleteSecurityProfilesSecurityProfileNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/security-profiles/:securityProfileName',
    patchSecurityProfilesSecurityProfileNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/security-profiles',
    getSecurityProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/security-profiles/:securityProfileName/targets',
    getSecurityProfilesSecurityProfileNameTargetsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
