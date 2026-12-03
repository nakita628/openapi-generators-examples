import { Hono } from 'hono'
import {
  getActionCreateDefaultSubnetHandler,
  postActionCreateDefaultSubnetHandler,
} from '../routes'

export const actionCreateDefaultSubnetHandler = new Hono()
  .get(
    '/#Action=CreateDefaultSubnet',
    getActionCreateDefaultSubnetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDefaultSubnet',
    postActionCreateDefaultSubnetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
