import { Hono } from 'hono'
import {
  getActionDeleteDBClusterParameterGroupHandler,
  postActionDeleteDBClusterParameterGroupHandler,
} from '../routes'

export const actionDeleteDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBClusterParameterGroup',
    getActionDeleteDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBClusterParameterGroup',
    postActionDeleteDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
