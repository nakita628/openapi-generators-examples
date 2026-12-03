import { Hono } from 'hono'
import { postGetDeploymentsHandler } from '../routes'

export const getDeploymentsHandler = new Hono().post(
  '/GetDeployments',
  postGetDeploymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
