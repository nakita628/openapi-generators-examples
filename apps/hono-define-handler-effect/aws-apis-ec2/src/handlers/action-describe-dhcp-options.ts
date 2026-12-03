import { Hono } from 'hono'
import {
  getActionDescribeDhcpOptionsHandler,
  postActionDescribeDhcpOptionsHandler,
} from '../routes'

export const actionDescribeDhcpOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeDhcpOptions',
    getActionDescribeDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDhcpOptions',
    postActionDescribeDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
