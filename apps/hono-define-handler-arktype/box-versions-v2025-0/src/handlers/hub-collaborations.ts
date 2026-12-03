import { Hono } from 'hono'
import {
  getHubCollaborationsHandler,
  postHubCollaborationsHandler,
  getHubCollaborationsHubCollaborationIdHandler,
  putHubCollaborationsHubCollaborationIdHandler,
  deleteHubCollaborationsHubCollaborationIdHandler,
} from '../routes'

export const hubCollaborationsHandler = new Hono()
  .get(
    '/hub_collaborations',
    getHubCollaborationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hub_collaborations',
    postHubCollaborationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hub_collaborations/:hub_collaboration_id',
    getHubCollaborationsHubCollaborationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/hub_collaborations/:hub_collaboration_id',
    putHubCollaborationsHubCollaborationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hub_collaborations/:hub_collaboration_id',
    deleteHubCollaborationsHubCollaborationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
