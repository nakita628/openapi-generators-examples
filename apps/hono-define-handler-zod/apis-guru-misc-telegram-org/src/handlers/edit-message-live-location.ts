import { Hono } from 'hono'
import { postEditMessageLiveLocationHandler } from '../routes'

export const editMessageLiveLocationHandler = new Hono().post(
  '/editMessageLiveLocation',
  postEditMessageLiveLocationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
