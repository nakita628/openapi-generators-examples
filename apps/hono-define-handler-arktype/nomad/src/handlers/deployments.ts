import { Hono } from 'hono'
import { getDeploymentsHandler } from '../routes'

export const deploymentsHandler = new Hono().get(
  '/deployments',
  getDeploymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
