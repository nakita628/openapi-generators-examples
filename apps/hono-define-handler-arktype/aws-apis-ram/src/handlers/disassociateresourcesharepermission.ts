import { Hono } from 'hono'
import { postDisassociateresourcesharepermissionHandler } from '../routes'

export const disassociateresourcesharepermissionHandler = new Hono().post(
  '/disassociateresourcesharepermission',
  postDisassociateresourcesharepermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
