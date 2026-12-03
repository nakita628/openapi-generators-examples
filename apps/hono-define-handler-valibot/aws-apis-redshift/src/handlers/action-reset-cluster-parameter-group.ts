import { Hono } from 'hono'
import {
  getActionResetClusterParameterGroupHandler,
  postActionResetClusterParameterGroupHandler,
} from '../routes'

export const actionResetClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetClusterParameterGroup',
    getActionResetClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetClusterParameterGroup',
    postActionResetClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
