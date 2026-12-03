import { Hono } from 'hono'
import { postListApplicationsHandler } from '../routes'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
  postListApplicationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
