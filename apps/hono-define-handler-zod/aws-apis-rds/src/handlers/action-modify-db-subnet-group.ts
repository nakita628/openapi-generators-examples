import { Hono } from 'hono'
import {
  getActionModifyDBSubnetGroupHandler,
  postActionModifyDBSubnetGroupHandler,
} from '../routes'

export const actionModifyDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBSubnetGroup',
    getActionModifyDBSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBSubnetGroup',
    postActionModifyDBSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
