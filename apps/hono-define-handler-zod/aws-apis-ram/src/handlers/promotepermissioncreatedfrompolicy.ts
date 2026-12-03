import { Hono } from 'hono'
import { postPromotepermissioncreatedfrompolicyHandler } from '../routes'

export const promotepermissioncreatedfrompolicyHandler = new Hono().post(
  '/promotepermissioncreatedfrompolicy',
  postPromotepermissioncreatedfrompolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
