import { Hono } from 'hono'
import {
  getActionCreateDBSubnetGroupHandler,
  postActionCreateDBSubnetGroupHandler,
} from '../routes'

export const actionCreateDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBSubnetGroup',
    getActionCreateDBSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBSubnetGroup',
    postActionCreateDBSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
