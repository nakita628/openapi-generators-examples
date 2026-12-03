import { Hono } from 'hono'
import { getTeamBillableInfoHandler } from '../routes'

export const teamBillableInfoHandler = new Hono().get(
  '/team.billableInfo',
  getTeamBillableInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
