import { Hono } from 'hono'
import {
  getOrganizationsInvitationsHandler,
  postOrganizationsInvitationsHandler,
  deleteOrganizationsInvitationsInvitationHandler,
  getOrganizationsLtiCredentialsHandler,
  postOrganizationsLtiCredentialsHandler,
  deleteOrganizationsLtiCredentialsCredentialsHandler,
  getOrganizationsUsersHandler,
  postOrganizationsUsersHandler,
  getOrganizationsUsersCountHandler,
  putOrganizationsUsersUserHandler,
  deleteOrganizationsUsersUserHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/invitations',
    getOrganizationsInvitationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/invitations',
    postOrganizationsInvitationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/invitations/:invitation',
    deleteOrganizationsInvitationsInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/lti/credentials',
    getOrganizationsLtiCredentialsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/lti/credentials',
    postOrganizationsLtiCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/lti/credentials/:credentials',
    deleteOrganizationsLtiCredentialsCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/users',
    getOrganizationsUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/users',
    postOrganizationsUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/users/count',
    getOrganizationsUsersCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/users/:user',
    putOrganizationsUsersUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/users/:user',
    deleteOrganizationsUsersUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
