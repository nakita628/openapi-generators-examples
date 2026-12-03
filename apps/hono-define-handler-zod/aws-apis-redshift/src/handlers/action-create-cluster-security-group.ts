import { Hono } from 'hono'
import {
  getActionCreateClusterSecurityGroupHandler,
  postActionCreateClusterSecurityGroupHandler,
} from '../routes'

export const actionCreateClusterSecurityGroupHandler = new Hono()
  .get(
    '/#Action=CreateClusterSecurityGroup',
    getActionCreateClusterSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateClusterSecurityGroup',
    postActionCreateClusterSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
