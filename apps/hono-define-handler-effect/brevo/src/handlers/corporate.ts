import { Hono } from 'hono'
import {
  postCorporateGroupHandler,
  putCorporateGroupUnlinkGroupIdSubAccountsHandler,
  getCorporateGroupIdHandler,
  putCorporateGroupIdHandler,
  deleteCorporateGroupIdHandler,
  getCorporateGroupsHandler,
  getCorporateInvitedUsersHandler,
  getCorporateIpHandler,
  getCorporateMasterAccountHandler,
  postCorporateSsoTokenHandler,
  getCorporateSubAccountHandler,
  postCorporateSubAccountHandler,
  postCorporateSubAccountIpAssociateHandler,
  putCorporateSubAccountIpDissociateHandler,
  postCorporateSubAccountKeyHandler,
  postCorporateSubAccountSsoTokenHandler,
  getCorporateSubAccountIdHandler,
  deleteCorporateSubAccountIdHandler,
  putCorporateSubAccountIdApplicationsToggleHandler,
  putCorporateSubAccountIdPlanHandler,
  putCorporateSubAccountsPlanHandler,
  postCorporateUserInvitationSendHandler,
  putCorporateUserInvitationActionEmailHandler,
  deleteCorporateUserRevokeEmailHandler,
  getCorporateUserEmailPermissionsHandler,
  putCorporateUserEmailPermissionsHandler,
} from '../routes'

export const corporateHandler = new Hono()
  .post(
    '/corporate/group',
    postCorporateGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/group/unlink/:groupId/subAccounts',
    putCorporateGroupUnlinkGroupIdSubAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/group/:id',
    getCorporateGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/group/:id',
    putCorporateGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/corporate/group/:id',
    deleteCorporateGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/groups',
    getCorporateGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/invited/users',
    getCorporateInvitedUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/ip',
    getCorporateIpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/masterAccount',
    getCorporateMasterAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/ssoToken',
    postCorporateSsoTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/subAccount',
    getCorporateSubAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/subAccount',
    postCorporateSubAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/subAccount/ip/associate',
    postCorporateSubAccountIpAssociateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/subAccount/ip/dissociate',
    putCorporateSubAccountIpDissociateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/subAccount/key',
    postCorporateSubAccountKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/subAccount/ssoToken',
    postCorporateSubAccountSsoTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/subAccount/:id',
    getCorporateSubAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/corporate/subAccount/:id',
    deleteCorporateSubAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/subAccount/:id/applications/toggle',
    putCorporateSubAccountIdApplicationsToggleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/subAccount/:id/plan',
    putCorporateSubAccountIdPlanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/subAccounts/plan',
    putCorporateSubAccountsPlanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/user/invitation/send',
    postCorporateUserInvitationSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/user/invitation/:action/:email',
    putCorporateUserInvitationActionEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/corporate/user/revoke/:email',
    deleteCorporateUserRevokeEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/user/:email/permissions',
    getCorporateUserEmailPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/corporate/user/:email/permissions',
    putCorporateUserEmailPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
