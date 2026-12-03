import { Hono } from 'hono'
import { postDisassociateresourceshareHandler } from '../routes'

export const disassociateresourceshareHandler = new Hono().post(
  '/disassociateresourceshare',
  postDisassociateresourceshareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
