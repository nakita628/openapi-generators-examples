import { Hono } from 'hono'
import { postCreateDeploymentJobHandler } from '../routes'

export const createDeploymentJobHandler = new Hono().post(
  '/createDeploymentJob',
  postCreateDeploymentJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
