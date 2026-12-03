import { Hono } from 'hono'
import { postGetReleaseNotesHandler } from '../routes'

export const getReleaseNotesHandler = new Hono().post(
  '/get_release_notes',
  postGetReleaseNotesHandler(async (c) => { throw new Error('Not implemented') }),
)
