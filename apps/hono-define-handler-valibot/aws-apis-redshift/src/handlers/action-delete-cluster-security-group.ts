import { Hono } from 'hono'
import {
  getActionDeleteClusterSecurityGroupHandler,
  postActionDeleteClusterSecurityGroupHandler,
} from '../routes'

export const actionDeleteClusterSecurityGroupHandler = new Hono()
  .get(
    '/#Action=DeleteClusterSecurityGroup',
    getActionDeleteClusterSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteClusterSecurityGroup',
    postActionDeleteClusterSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
