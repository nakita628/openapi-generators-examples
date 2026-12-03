import { Hono } from 'hono'
import { getListOrganismsHandler } from '../routes'

export const listOrganismsHandler = new Hono().get(
  '/listOrganisms',
  getListOrganismsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
