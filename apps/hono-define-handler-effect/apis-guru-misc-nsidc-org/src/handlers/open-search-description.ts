import { Hono } from 'hono'
import { getOpenSearchDescriptionHandler } from '../routes'

export const openSearchDescriptionHandler = new Hono().get(
  '/OpenSearchDescription',
  getOpenSearchDescriptionHandler(async (c) => { throw new Error('Not implemented') }),
)
