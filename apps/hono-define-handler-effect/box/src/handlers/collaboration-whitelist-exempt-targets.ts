import { Hono } from 'hono'
import {
  getCollaborationWhitelistExemptTargetsHandler,
  postCollaborationWhitelistExemptTargetsHandler,
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler,
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler,
} from '../routes'

export const collaborationWhitelistExemptTargetsHandler = new Hono()
  .get(
    '/collaboration_whitelist_exempt_targets',
    getCollaborationWhitelistExemptTargetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collaboration_whitelist_exempt_targets',
    postCollaborationWhitelistExemptTargetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
