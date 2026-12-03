import { Hono } from 'hono'
import {
  getUserGetBungieNetUserByIdIdIndexHandler,
  getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexHandler,
  getUserGetCredentialTypesForTargetAccountMembershipIdIndexHandler,
  getUserGetAvailableThemesIndexHandler,
  getUserGetMembershipsByIdMembershipIdMembershipTypeIndexHandler,
  getUserGetMembershipsForCurrentUserIndexHandler,
  getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexHandler,
  getUserSearchPrefixDisplayNamePrefixPageIndexHandler,
  postUserSearchGlobalNamePageIndexHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/User/GetBungieNetUserById/:id/',
    getUserGetBungieNetUserByIdIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/GetSanitizedPlatformDisplayNames/:membershipId/',
    getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/GetCredentialTypesForTargetAccount/:membershipId/',
    getUserGetCredentialTypesForTargetAccountMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/GetAvailableThemes/',
    getUserGetAvailableThemesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/GetMembershipsById/:membershipId/:membershipType/',
    getUserGetMembershipsByIdMembershipIdMembershipTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/GetMembershipsForCurrentUser/',
    getUserGetMembershipsForCurrentUserIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/GetMembershipFromHardLinkedCredential/:crType/:credential/',
    getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/User/Search/Prefix/:displayNamePrefix/:page/',
    getUserSearchPrefixDisplayNamePrefixPageIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/User/Search/GlobalName/:page/',
    postUserSearchGlobalNamePageIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
