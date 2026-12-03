import { Hono } from 'hono'
import {
  getActionRetrieveEnvironmentInfoHandler,
  postActionRetrieveEnvironmentInfoHandler,
} from '../routes'

export const actionRetrieveEnvironmentInfoHandler = new Hono()
  .get(
    '/#Action=RetrieveEnvironmentInfo',
    getActionRetrieveEnvironmentInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RetrieveEnvironmentInfo',
    postActionRetrieveEnvironmentInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
