import { Hono } from 'hono'
import {
  getTeamMembershipsHandler,
  postTeamMembershipsHandler,
  putTeamMembershipsIdHandler,
  deleteTeamMembershipsIdHandler,
} from '../routes'

export const teamMembershipsHandler = new Hono()
  .get(
    '/team_memberships',
    getTeamMembershipsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team_memberships',
    postTeamMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/team_memberships/:id',
    putTeamMembershipsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/team_memberships/:id',
    deleteTeamMembershipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
