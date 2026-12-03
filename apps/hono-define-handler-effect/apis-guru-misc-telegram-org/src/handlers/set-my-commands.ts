import { Hono } from 'hono'
import { postSetMyCommandsHandler } from '../routes'

export const setMyCommandsHandler = new Hono().post(
  '/setMyCommands',
  postSetMyCommandsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
