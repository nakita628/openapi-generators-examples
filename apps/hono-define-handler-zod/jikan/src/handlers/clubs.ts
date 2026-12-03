import { Hono } from 'hono'
import {
  getClubsIdHandler,
  getClubsIdMembersHandler,
  getClubsIdStaffHandler,
  getClubsIdRelationsHandler,
  getClubsHandler,
} from '../routes'

export const clubsHandler = new Hono()
  .get(
    '/clubs/:id',
    getClubsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clubs/:id/members',
    getClubsIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clubs/:id/staff',
    getClubsIdStaffHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clubs/:id/relations',
    getClubsIdRelationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clubs',
    getClubsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
