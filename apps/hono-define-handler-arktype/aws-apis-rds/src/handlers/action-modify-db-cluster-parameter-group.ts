import { Hono } from 'hono'
import {
  getActionModifyDBClusterParameterGroupHandler,
  postActionModifyDBClusterParameterGroupHandler,
} from '../routes'

export const actionModifyDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBClusterParameterGroup',
    getActionModifyDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBClusterParameterGroup',
    postActionModifyDBClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
