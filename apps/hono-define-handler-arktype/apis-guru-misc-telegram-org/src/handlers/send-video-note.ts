import { Hono } from 'hono'
import { postSendVideoNoteHandler } from '../routes'

export const sendVideoNoteHandler = new Hono().post(
  '/sendVideoNote',
  postSendVideoNoteHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
