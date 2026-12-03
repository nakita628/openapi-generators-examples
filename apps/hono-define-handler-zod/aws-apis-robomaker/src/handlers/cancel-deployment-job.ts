import { Hono } from 'hono'
import { postCancelDeploymentJobHandler } from '../routes'

export const cancelDeploymentJobHandler = new Hono().post(
  '/cancelDeploymentJob',
  postCancelDeploymentJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
