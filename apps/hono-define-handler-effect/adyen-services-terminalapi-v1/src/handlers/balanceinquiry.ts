import { Hono } from 'hono'
import { postBalanceinquiryHandler } from '../routes'

export const balanceinquiryHandler = new Hono().post(
  '/balanceinquiry',
  postBalanceinquiryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
