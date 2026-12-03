import { Hono } from 'hono'
import {
  getActionGetClusterCredentialsHandler,
  postActionGetClusterCredentialsHandler,
} from '../routes'

export const actionGetClusterCredentialsHandler = new Hono()
  .get(
    '/#Action=GetClusterCredentials',
    getActionGetClusterCredentialsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetClusterCredentials',
    postActionGetClusterCredentialsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
