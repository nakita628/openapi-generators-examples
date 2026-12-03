import { Hono } from 'hono'
import {
  postServersCreateHandler,
  getServersTargetHandler,
  deleteServersTargetHandler,
  patchServersTargetHandler,
  putServersTargetAckHandler,
  postServersServerChannelsHandler,
  getServersTargetMembersHandler,
  getServersServerIdMembersMemberIdHandler,
  deleteServersServerIdMembersMemberIdHandler,
  patchServersServerIdMembersMemberIdHandler,
  getServersTargetMembersExperimentalQueryHandler,
  putServersServerBansTargetHandler,
  deleteServersServerBansTargetHandler,
  getServersTargetBansHandler,
  getServersTargetInvitesHandler,
  postServersTargetRolesHandler,
  getServersTargetRolesRoleIdHandler,
  deleteServersTargetRolesRoleIdHandler,
  patchServersTargetRolesRoleIdHandler,
  putServersTargetPermissionsRoleIdHandler,
  putServersTargetPermissionsDefaultHandler,
  getServersTargetEmojisHandler,
  patchServersTargetRolesRanksHandler,
  getServersTargetAuditLogsHandler,
  getServersServerDiscoverHandler,
  putServersServerDiscoverHandler,
  deleteServersServerDiscoverHandler,
} from '../routes'

export const serversHandler = new Hono()
  .post(
    '/servers/create',
    postServersCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target',
    getServersTargetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/servers/:target',
    deleteServersTargetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/servers/:target',
    patchServersTargetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/servers/:target/ack',
    putServersTargetAckHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/:server/channels',
    postServersServerChannelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target/members',
    getServersTargetMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:server_id/members/:member_id',
    getServersServerIdMembersMemberIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/servers/:server_id/members/:member_id',
    deleteServersServerIdMembersMemberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/servers/:server_id/members/:member_id',
    patchServersServerIdMembersMemberIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target/members_experimental_query',
    getServersTargetMembersExperimentalQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/servers/:server/bans/:target',
    putServersServerBansTargetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/servers/:server/bans/:target',
    deleteServersServerBansTargetHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target/bans',
    getServersTargetBansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target/invites',
    getServersTargetInvitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/:target/roles',
    postServersTargetRolesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target/roles/:role_id',
    getServersTargetRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/servers/:target/roles/:role_id',
    deleteServersTargetRolesRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/servers/:target/roles/:role_id',
    patchServersTargetRolesRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/servers/:target/permissions/:role_id',
    putServersTargetPermissionsRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/servers/:target/permissions/default',
    putServersTargetPermissionsDefaultHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target/emojis',
    getServersTargetEmojisHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/servers/:target/roles/ranks',
    patchServersTargetRolesRanksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:target/audit_logs',
    getServersTargetAuditLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/:server/discover',
    getServersServerDiscoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/servers/:server/discover',
    putServersServerDiscoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/servers/:server/discover',
    deleteServersServerDiscoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
