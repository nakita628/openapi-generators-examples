import { Hono } from 'hono'
import {
  getAccountAccountIdPaymentMethodsHandler,
  postAccountAccountIdPaymentMethodsHandler,
  getAccountAccountIdAuthenticationHandler,
  postAccountAccountIdAuthenticationHandler,
  getAccountAccountIdAuthenticationAccountAuthenticationMethodIdHandler,
  putAccountAccountIdAuthenticationAccountAuthenticationMethodIdHandler,
  deleteAccountAccountIdAuthenticationAccountAuthenticationMethodIdHandler,
  getAccountAccountIdBillingGroupHandler,
  getAccountHandler,
  postAccountHandler,
  getAccountAccountIdHandler,
  putAccountAccountIdHandler,
  deleteAccountAccountIdHandler,
  getAccountAccountIdEventsHandler,
  putAccountAccountIdParentAccountHandler,
  deleteAccountAccountIdPaymentMethodCardIdHandler,
  getAccountAccountIdProjectsHandler,
  getAccountAccountIdProjectProjectNameTeamsHandler,
  getAccountAccountIdTeamsHandler,
  postAccountAccountIdTeamsHandler,
  getAccountAccountIdTeamTeamIdHandler,
  putAccountAccountIdTeamTeamIdHandler,
  deleteAccountAccountIdTeamTeamIdHandler,
  getAccountAccountIdTeamTeamIdInvitesHandler,
  deleteAccountAccountIdTeamTeamIdInvitesUserEmailHandler,
  postAccountAccountIdInviteInviteVerificationCodeHandler,
  deleteAccountAccountIdTeamTeamIdMemberUserIdHandler,
  getAccountAccountIdTeamTeamIdMembersHandler,
  postAccountAccountIdTeamTeamIdMembersHandler,
  putAccountAccountIdTeamTeamIdProjectProjectHandler,
  postAccountAccountIdTeamTeamIdProjectProjectHandler,
  deleteAccountAccountIdTeamTeamIdProjectProjectHandler,
  getAccountAccountIdTeamTeamIdProjectsHandler,
  getAccountAccountIdUserUserIdProjectsHandler,
  getAccountAccountIdUserUserIdTeamsHandler,
  postAccountAccountIdUsersSearchHandler,
  postAccountAccountIdMysqlQueryOptimizeHandler,
  postAccountAccountIdPgQueryOptimizeHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account/:account_id/payment_methods',
    getAccountAccountIdPaymentMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/payment_methods',
    postAccountAccountIdPaymentMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/authentication',
    getAccountAccountIdAuthenticationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/authentication',
    postAccountAccountIdAuthenticationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/authentication/:account_authentication_method_id',
    getAccountAccountIdAuthenticationAccountAuthenticationMethodIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/account/:account_id/authentication/:account_authentication_method_id',
    putAccountAccountIdAuthenticationAccountAuthenticationMethodIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/account/:account_id/authentication/:account_authentication_method_id',
    deleteAccountAccountIdAuthenticationAccountAuthenticationMethodIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/account/:account_id/billing-group',
    getAccountAccountIdBillingGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account',
    getAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account',
    postAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id',
    getAccountAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/:account_id',
    putAccountAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/:account_id',
    deleteAccountAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/events',
    getAccountAccountIdEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/:account_id/parent_account',
    putAccountAccountIdParentAccountHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/:account_id/payment_method/:card_id',
    deleteAccountAccountIdPaymentMethodCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/projects',
    getAccountAccountIdProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/project/:project_name/teams',
    getAccountAccountIdProjectProjectNameTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/teams',
    getAccountAccountIdTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/teams',
    postAccountAccountIdTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/team/:team_id',
    getAccountAccountIdTeamTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/:account_id/team/:team_id',
    putAccountAccountIdTeamTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/:account_id/team/:team_id',
    deleteAccountAccountIdTeamTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/team/:team_id/invites',
    getAccountAccountIdTeamTeamIdInvitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/:account_id/team/:team_id/invites/:user_email',
    deleteAccountAccountIdTeamTeamIdInvitesUserEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/invite/:invite_verification_code',
    postAccountAccountIdInviteInviteVerificationCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/:account_id/team/:team_id/member/:user_id',
    deleteAccountAccountIdTeamTeamIdMemberUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/team/:team_id/members',
    getAccountAccountIdTeamTeamIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/team/:team_id/members',
    postAccountAccountIdTeamTeamIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/:account_id/team/:team_id/project/:project',
    putAccountAccountIdTeamTeamIdProjectProjectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/team/:team_id/project/:project',
    postAccountAccountIdTeamTeamIdProjectProjectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/:account_id/team/:team_id/project/:project',
    deleteAccountAccountIdTeamTeamIdProjectProjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/team/:team_id/projects',
    getAccountAccountIdTeamTeamIdProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/user/:user_id/projects',
    getAccountAccountIdUserUserIdProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:account_id/user/:user_id/teams',
    getAccountAccountIdUserUserIdTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/users/search',
    postAccountAccountIdUsersSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/mysql/query/optimize',
    postAccountAccountIdMysqlQueryOptimizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:account_id/pg/query/optimize',
    postAccountAccountIdPgQueryOptimizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
