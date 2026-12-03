import { Hono } from 'hono'
import { postProductOptionAssignJsonHandler } from '../routes'

export const productOptionAssignJsonHandler = new Hono().post(
  '/product.option.assign.json',
  postProductOptionAssignJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
