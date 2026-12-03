import { Hono } from 'hono'
import {
  getSchoolAdminsHandler,
  getSchoolAdminsIdHandler,
  getSchoolAdminsIdSchoolsHandler,
} from '../routes'

export const schoolAdminsHandler = new Hono()
  .get(
    '/school_admins',
    getSchoolAdminsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/school_admins/:id',
    getSchoolAdminsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/school_admins/:id/schools',
    getSchoolAdminsIdSchoolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
