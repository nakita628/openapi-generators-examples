import { Hono } from 'hono'
import {
  getActionModifyCacheSubnetGroupHandler,
  postActionModifyCacheSubnetGroupHandler,
} from '../routes'

export const actionModifyCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheSubnetGroup',
    getActionModifyCacheSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCacheSubnetGroup',
    postActionModifyCacheSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
