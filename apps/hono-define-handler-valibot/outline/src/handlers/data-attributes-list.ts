import { Hono } from 'hono'
import { postDataAttributesListHandler } from '../routes'

export const dataAttributesListHandler = new Hono().post(
  '/dataAttributes.list',
  postDataAttributesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
