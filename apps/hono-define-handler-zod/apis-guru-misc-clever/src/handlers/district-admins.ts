import { Hono } from 'hono'
import { getDistrictAdminsHandler, getDistrictAdminsIdHandler } from '../routes'

export const districtAdminsHandler = new Hono()
  .get(
    '/district_admins',
    getDistrictAdminsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/district_admins/:id',
    getDistrictAdminsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
