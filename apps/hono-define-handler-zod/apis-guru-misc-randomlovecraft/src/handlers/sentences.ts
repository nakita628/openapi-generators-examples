import { Hono } from 'hono'
import { getSentencesHandler, getSentencesIdHandler } from '../routes'

export const sentencesHandler = new Hono()
  .get(
    '/sentences',
    getSentencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sentences/:id',
    getSentencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
