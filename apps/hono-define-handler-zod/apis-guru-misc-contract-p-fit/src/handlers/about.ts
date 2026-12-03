import { Hono } from 'hono'
import { getAboutReleaseNotesHandler, getAboutVersionHandler } from '../routes'

export const aboutHandler = new Hono()
  .get(
    '/about/release_notes',
    getAboutReleaseNotesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/about/version',
    getAboutVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
