import { Hono } from 'hono'
import { getNotesHandler, postNotesHandler, getNotesNoteIdHandler } from '../routes'

export const notesHandler = new Hono()
  .get(
    '/notes',
    getNotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notes',
    postNotesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notes/:noteId',
    getNotesNoteIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
