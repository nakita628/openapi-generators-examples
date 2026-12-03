import { Hono } from 'hono'
import {
  getActionDescribeAuthenticationProfilesHandler,
  postActionDescribeAuthenticationProfilesHandler,
} from '../routes'

export const actionDescribeAuthenticationProfilesHandler = new Hono()
  .get(
    '/#Action=DescribeAuthenticationProfiles',
    getActionDescribeAuthenticationProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAuthenticationProfiles',
    postActionDescribeAuthenticationProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
