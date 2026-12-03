import { Hono } from 'hono'
import {
  getActionCreateClusterSubnetGroupHandler,
  postActionCreateClusterSubnetGroupHandler,
} from '../routes'

export const actionCreateClusterSubnetGroupHandler = new Hono()
  .get(
    '/#Action=CreateClusterSubnetGroup',
    getActionCreateClusterSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateClusterSubnetGroup',
    postActionCreateClusterSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
