import { Hono } from 'hono'
import { getGlossaryHandler } from '../routes'

export const glossaryHandler = new Hono().get(
  '/glossary',
  getGlossaryHandler(async (c) => { throw new Error('Not implemented') }),
)
