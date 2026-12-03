import { Hono } from 'hono'
import {
  getActionGetClusterCredentialsWithIAMHandler,
  postActionGetClusterCredentialsWithIAMHandler,
} from '../routes'

export const actionGetClusterCredentialsWithIamHandler = new Hono()
  .get(
    '/#Action=GetClusterCredentialsWithIAM',
    getActionGetClusterCredentialsWithIAMHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetClusterCredentialsWithIAM',
    postActionGetClusterCredentialsWithIAMHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
