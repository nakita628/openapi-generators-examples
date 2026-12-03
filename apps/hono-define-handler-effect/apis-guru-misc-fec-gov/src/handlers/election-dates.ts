import { Hono } from 'hono'
import { getElectionDatesIndexHandler } from '../routes'

export const electionDatesHandler = new Hono().get(
  '/election-dates/',
  getElectionDatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
