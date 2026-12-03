import { Hono } from 'hono'
import {
  getActionDescribePrincipalIdFormatHandler,
  postActionDescribePrincipalIdFormatHandler,
} from '../routes'

export const actionDescribePrincipalIdFormatHandler = new Hono()
  .get(
    '/#Action=DescribePrincipalIdFormat',
    getActionDescribePrincipalIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePrincipalIdFormat',
    postActionDescribePrincipalIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
