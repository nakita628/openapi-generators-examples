import { Hono } from 'hono'
import {
  getActionDeleteDBSubnetGroupHandler,
  postActionDeleteDBSubnetGroupHandler,
} from '../routes'

export const actionDeleteDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBSubnetGroup',
    getActionDeleteDBSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBSubnetGroup',
    postActionDeleteDBSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
