import { Hono } from 'hono'
import { getNotesNoteIdHandler, deleteNotesNoteIdHandler } from '../routes'

export const notesHandler = new Hono()
  .get(
    '/notes/:note_id',
    getNotesNoteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notes/:note_id',
    deleteNotesNoteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
