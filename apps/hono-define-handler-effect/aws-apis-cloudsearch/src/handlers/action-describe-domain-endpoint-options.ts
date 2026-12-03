import { Hono } from 'hono'
import {
  getActionDescribeDomainEndpointOptionsHandler,
  postActionDescribeDomainEndpointOptionsHandler,
} from '../routes'

export const actionDescribeDomainEndpointOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeDomainEndpointOptions',
    getActionDescribeDomainEndpointOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDomainEndpointOptions',
    postActionDescribeDomainEndpointOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
