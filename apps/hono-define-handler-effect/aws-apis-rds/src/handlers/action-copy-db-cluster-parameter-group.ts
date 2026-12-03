import { Hono } from 'hono'
import {
  getActionCopyDBClusterParameterGroupHandler,
  postActionCopyDBClusterParameterGroupHandler,
} from '../routes'

export const actionCopyDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=CopyDBClusterParameterGroup',
    getActionCopyDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyDBClusterParameterGroup',
    postActionCopyDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
