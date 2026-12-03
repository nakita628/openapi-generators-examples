import { Hono } from 'hono'
import {
  getAudiencesHandler,
  getAudiencesIDHandler,
  postAudiencesIDMembershipsHandler,
} from '../routes'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    getAudiencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audiences/:ID',
    getAudiencesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audiences/:ID/memberships',
    postAudiencesIDMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
