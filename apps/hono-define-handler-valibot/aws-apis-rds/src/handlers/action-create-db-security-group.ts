import { Hono } from 'hono'
import {
  getActionCreateDBSecurityGroupHandler,
  postActionCreateDBSecurityGroupHandler,
} from '../routes'

export const actionCreateDbSecurityGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBSecurityGroup',
    getActionCreateDBSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBSecurityGroup',
    postActionCreateDBSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
