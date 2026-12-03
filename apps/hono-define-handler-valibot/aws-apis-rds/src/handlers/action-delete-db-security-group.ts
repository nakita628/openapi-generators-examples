import { Hono } from 'hono'
import {
  getActionDeleteDBSecurityGroupHandler,
  postActionDeleteDBSecurityGroupHandler,
} from '../routes'

export const actionDeleteDbSecurityGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBSecurityGroup',
    getActionDeleteDBSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBSecurityGroup',
    postActionDeleteDBSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
