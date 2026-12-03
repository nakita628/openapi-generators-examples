import { Hono } from 'hono'
import { postAssignTerminalsHandler } from '../routes'

export const assignTerminalsHandler = new Hono().post(
  '/assignTerminals',
  postAssignTerminalsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
