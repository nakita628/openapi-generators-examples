import { Hono } from 'hono'
import { postAssociateresourceshareHandler } from '../routes'

export const associateresourceshareHandler = new Hono().post(
  '/associateresourceshare',
  postAssociateresourceshareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
