import { Hono } from 'hono'
import {
  getActionCreateDBParameterGroupHandler,
  postActionCreateDBParameterGroupHandler,
} from '../routes'

export const actionCreateDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBParameterGroup',
    getActionCreateDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBParameterGroup',
    postActionCreateDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
