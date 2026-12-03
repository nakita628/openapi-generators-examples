import { Hono } from 'hono'
import { getStateElectionOfficeIndexHandler } from '../routes'

export const stateElectionOfficeHandler = new Hono().get(
  '/state-election-office/',
  getStateElectionOfficeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
