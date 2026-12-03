import { Hono } from 'hono'
import {
  getActionAssociateDhcpOptionsHandler,
  postActionAssociateDhcpOptionsHandler,
} from '../routes'

export const actionAssociateDhcpOptionsHandler = new Hono()
  .get(
    '/#Action=AssociateDhcpOptions',
    getActionAssociateDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateDhcpOptions',
    postActionAssociateDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
