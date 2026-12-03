import { Hono } from 'hono'
import { postDataAttributesInfoHandler } from '../routes'

export const dataAttributesInfoHandler = new Hono().post(
  '/dataAttributes.info',
  postDataAttributesInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
