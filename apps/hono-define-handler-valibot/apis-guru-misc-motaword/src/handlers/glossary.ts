import { Hono } from 'hono'
import { getGlossaryHandler, postGlossaryHandler } from '../routes'

export const glossaryHandler = new Hono()
  .get(
    '/glossary',
    getGlossaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/glossary',
    postGlossaryHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
