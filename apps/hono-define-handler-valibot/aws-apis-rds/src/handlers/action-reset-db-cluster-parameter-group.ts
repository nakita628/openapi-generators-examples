import { Hono } from 'hono'
import {
  getActionResetDBClusterParameterGroupHandler,
  postActionResetDBClusterParameterGroupHandler,
} from '../routes'

export const actionResetDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetDBClusterParameterGroup',
    getActionResetDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetDBClusterParameterGroup',
    postActionResetDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
