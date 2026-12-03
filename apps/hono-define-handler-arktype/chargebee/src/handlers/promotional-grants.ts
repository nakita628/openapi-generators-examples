import { Hono } from 'hono'
import { postPromotionalGrantsHandler } from '../routes'

export const promotionalGrantsHandler = new Hono().post(
  '/promotional_grants',
  postPromotionalGrantsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
