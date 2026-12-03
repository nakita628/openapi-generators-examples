import { Hono } from 'hono'
import { getSpellcheckHandler } from '../routes'

export const spellcheckHandler = new Hono().get(
  '/spellcheck',
  getSpellcheckHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
