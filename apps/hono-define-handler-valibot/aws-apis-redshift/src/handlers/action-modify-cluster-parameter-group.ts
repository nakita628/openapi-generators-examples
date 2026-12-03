import { Hono } from 'hono'
import {
  getActionModifyClusterParameterGroupHandler,
  postActionModifyClusterParameterGroupHandler,
} from '../routes'

export const actionModifyClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyClusterParameterGroup',
    getActionModifyClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClusterParameterGroup',
    postActionModifyClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
