import { Hono } from 'hono'
import { postProductOptionValueAssignJsonHandler } from '../routes'

export const productOptionValueAssignJsonHandler = new Hono().post(
  '/product.option.value.assign.json',
  postProductOptionValueAssignJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
