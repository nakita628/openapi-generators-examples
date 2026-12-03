import { Hono } from 'hono'
import { postListDeploymentJobsHandler } from '../routes'

export const listDeploymentJobsHandler = new Hono().post(
  '/listDeploymentJobs',
  postListDeploymentJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
