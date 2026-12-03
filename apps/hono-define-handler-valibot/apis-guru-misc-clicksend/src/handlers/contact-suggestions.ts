import { Hono } from 'hono'
import { getContactSuggestionsHandler } from '../routes'

export const contactSuggestionsHandler = new Hono().get(
  '/contact-suggestions',
  getContactSuggestionsHandler(async (c) => { throw new Error('Not implemented') }),
)
