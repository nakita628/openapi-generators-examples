import { Hono } from 'hono'
import { getCharityOrgHandler, getCharityOrgCharityOrgIdHandler } from '../routes'

export const charityOrgHandler = new Hono()
  .get(
    '/charity_org',
    getCharityOrgHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/charity_org/:charity_org_id',
    getCharityOrgCharityOrgIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
