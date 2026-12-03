import { Hono } from 'hono'
import {
  getActionModifyCacheParameterGroupHandler,
  postActionModifyCacheParameterGroupHandler,
} from '../routes'

export const actionModifyCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheParameterGroup',
    getActionModifyCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCacheParameterGroup',
    postActionModifyCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
