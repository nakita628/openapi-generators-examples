import { Hono } from 'hono'
import {
  getActionDeleteClusterSubnetGroupHandler,
  postActionDeleteClusterSubnetGroupHandler,
} from '../routes'

export const actionDeleteClusterSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteClusterSubnetGroup',
    getActionDeleteClusterSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteClusterSubnetGroup',
    postActionDeleteClusterSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
