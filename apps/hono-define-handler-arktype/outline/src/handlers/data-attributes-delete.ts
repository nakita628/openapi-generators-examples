import { Hono } from 'hono'
import { postDataAttributesDeleteHandler } from '../routes'

export const dataAttributesDeleteHandler = new Hono().post(
  '/dataAttributes.delete',
  postDataAttributesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
