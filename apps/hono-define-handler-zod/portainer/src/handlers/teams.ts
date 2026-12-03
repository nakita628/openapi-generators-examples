import { Hono } from 'hono'
import {
  getTeamsHandler,
  postTeamsHandler,
  getTeamsIdHandler,
  putTeamsIdHandler,
  deleteTeamsIdHandler,
  getTeamsIdMembershipsHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams',
    postTeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id',
    getTeamsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:id',
    putTeamsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:id',
    deleteTeamsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/memberships',
    getTeamsIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
