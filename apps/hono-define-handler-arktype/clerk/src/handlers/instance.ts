import { Hono } from 'hono'
import {
  getInstanceHandler,
  patchInstanceHandler,
  patchInstanceRestrictionsHandler,
  getInstanceProtectHandler,
  patchInstanceProtectHandler,
  getInstanceCommunicationHandler,
  patchInstanceCommunicationHandler,
  getInstanceOauthApplicationSettingsHandler,
  patchInstanceOauthApplicationSettingsHandler,
  postInstanceChangeDomainHandler,
  getInstanceOrganizationSettingsHandler,
  patchInstanceOrganizationSettingsHandler,
} from '../routes'

export const instanceHandler = new Hono()
  .get(
    '/instance',
    getInstanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/instance',
    patchInstanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/instance/restrictions',
    patchInstanceRestrictionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/protect',
    getInstanceProtectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/instance/protect',
    patchInstanceProtectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/communication',
    getInstanceCommunicationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/instance/communication',
    patchInstanceCommunicationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/oauth_application_settings',
    getInstanceOauthApplicationSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/instance/oauth_application_settings',
    patchInstanceOauthApplicationSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance/change_domain',
    postInstanceChangeDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/organization_settings',
    getInstanceOrganizationSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/instance/organization_settings',
    patchInstanceOrganizationSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
