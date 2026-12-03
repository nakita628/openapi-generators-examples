import { Hono } from 'hono'
import {
  getActionCreateClusterParameterGroupHandler,
  postActionCreateClusterParameterGroupHandler,
} from '../routes'

export const actionCreateClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateClusterParameterGroup',
    getActionCreateClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateClusterParameterGroup',
    postActionCreateClusterParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
