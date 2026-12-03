import { Hono } from 'hono'
import {
  getActionCreateDBClusterParameterGroupHandler,
  postActionCreateDBClusterParameterGroupHandler,
} from '../routes'

export const actionCreateDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBClusterParameterGroup',
    getActionCreateDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBClusterParameterGroup',
    postActionCreateDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
