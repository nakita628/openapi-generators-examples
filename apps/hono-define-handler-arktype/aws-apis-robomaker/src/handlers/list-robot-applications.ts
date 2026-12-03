import { Hono } from 'hono'
import { postListRobotApplicationsHandler } from '../routes'

export const listRobotApplicationsHandler = new Hono().post(
  '/listRobotApplications',
  postListRobotApplicationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
