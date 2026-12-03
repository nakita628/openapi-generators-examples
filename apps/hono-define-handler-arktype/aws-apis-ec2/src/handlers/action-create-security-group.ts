import { Hono } from 'hono'
import {
  getActionCreateSecurityGroupHandler,
  postActionCreateSecurityGroupHandler,
} from '../routes'

export const actionCreateSecurityGroupHandler = new Hono()
  .get(
    '/#Action=CreateSecurityGroup',
    getActionCreateSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSecurityGroup',
    postActionCreateSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
