import { Hono } from 'hono'

export const getReleaseNotesHandler = new Hono().post('/get_release_notes', (c) => { throw new Error('Not implemented') })
