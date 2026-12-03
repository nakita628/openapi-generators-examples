import { Hono } from 'hono'
import { postDataAttributesUpdateHandler } from '../routes'

export const dataAttributesUpdateHandler = new Hono().post(
  '/dataAttributes.update',
  postDataAttributesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
