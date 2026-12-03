import { Hono } from 'hono'
import { postListreplacepermissionassociationsworkHandler } from '../routes'

export const listreplacepermissionassociationsworkHandler = new Hono().post(
  '/listreplacepermissionassociationswork',
  postListreplacepermissionassociationsworkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
