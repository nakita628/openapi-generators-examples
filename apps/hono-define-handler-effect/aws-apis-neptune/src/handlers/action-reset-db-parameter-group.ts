import { Hono } from 'hono'
import {
  getActionResetDBParameterGroupHandler,
  postActionResetDBParameterGroupHandler,
} from '../routes'

export const actionResetDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetDBParameterGroup',
    getActionResetDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetDBParameterGroup',
    postActionResetDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
