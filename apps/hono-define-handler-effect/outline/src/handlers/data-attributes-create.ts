import { Hono } from 'hono'
import { postDataAttributesCreateHandler } from '../routes'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  postDataAttributesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
