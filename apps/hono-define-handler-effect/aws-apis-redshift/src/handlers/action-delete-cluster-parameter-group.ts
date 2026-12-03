import { Hono } from 'hono'
import {
  getActionDeleteClusterParameterGroupHandler,
  postActionDeleteClusterParameterGroupHandler,
} from '../routes'

export const actionDeleteClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=DeleteClusterParameterGroup',
    getActionDeleteClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteClusterParameterGroup',
    postActionDeleteClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
