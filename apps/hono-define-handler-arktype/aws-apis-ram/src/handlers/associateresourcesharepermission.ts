import { Hono } from 'hono'
import { postAssociateresourcesharepermissionHandler } from '../routes'

export const associateresourcesharepermissionHandler = new Hono().post(
  '/associateresourcesharepermission',
  postAssociateresourcesharepermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
