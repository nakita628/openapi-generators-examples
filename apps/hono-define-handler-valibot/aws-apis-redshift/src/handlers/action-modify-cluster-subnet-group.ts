import { Hono } from 'hono'
import {
  getActionModifyClusterSubnetGroupHandler,
  postActionModifyClusterSubnetGroupHandler,
} from '../routes'

export const actionModifyClusterSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyClusterSubnetGroup',
    getActionModifyClusterSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClusterSubnetGroup',
    postActionModifyClusterSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
