import { Hono } from 'hono'
import {
  getActionDeleteSecurityGroupHandler,
  postActionDeleteSecurityGroupHandler,
} from '../routes'

export const actionDeleteSecurityGroupHandler = new Hono()
  .get(
    '/#Action=DeleteSecurityGroup',
    getActionDeleteSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSecurityGroup',
    postActionDeleteSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
