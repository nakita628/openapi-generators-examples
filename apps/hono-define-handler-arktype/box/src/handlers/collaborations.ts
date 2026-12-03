import { Hono } from 'hono'
import {
  getCollaborationsCollaborationIdHandler,
  putCollaborationsCollaborationIdHandler,
  deleteCollaborationsCollaborationIdHandler,
  getCollaborationsHandler,
  postCollaborationsHandler,
} from '../routes'

export const collaborationsHandler = new Hono()
  .get(
    '/collaborations/:collaboration_id',
    getCollaborationsCollaborationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collaborations/:collaboration_id',
    putCollaborationsCollaborationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collaborations/:collaboration_id',
    deleteCollaborationsCollaborationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collaborations',
    getCollaborationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collaborations',
    postCollaborationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
