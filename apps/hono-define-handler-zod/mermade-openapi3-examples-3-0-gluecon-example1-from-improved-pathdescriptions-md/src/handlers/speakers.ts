import { Hono } from 'hono'
import { getSpeakersHandler, postSpeakersHandler, deleteSpeakersHandler } from '../routes'

export const speakersHandler = new Hono()
  .get(
    '/speakers',
    getSpeakersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/speakers',
    postSpeakersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/speakers',
    deleteSpeakersHandler(async (c) => { throw new Error('Not implemented') }),
  )
