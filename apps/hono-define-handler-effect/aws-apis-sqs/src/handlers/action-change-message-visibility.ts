import { Hono } from 'hono'
import { postActionChangeMessageVisibilityHandler } from '../routes'

export const actionChangeMessageVisibilityHandler = new Hono().post(
  '/#Action=ChangeMessageVisibility',
  postActionChangeMessageVisibilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
