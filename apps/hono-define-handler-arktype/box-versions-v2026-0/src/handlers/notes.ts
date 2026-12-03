import { Hono } from 'hono'
import { postNotesConvertHandler } from '../routes'

export const notesHandler = new Hono().post(
  '/notes/convert',
  postNotesConvertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
