import { Hono } from 'hono'
import {
  getActionListPlatformApplicationsHandler,
  postActionListPlatformApplicationsHandler,
} from '../routes'

export const actionListPlatformApplicationsHandler = new Hono()
  .get(
    '/#Action=ListPlatformApplications',
    getActionListPlatformApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPlatformApplications',
    postActionListPlatformApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
