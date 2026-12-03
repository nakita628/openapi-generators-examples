import { Hono } from 'hono'
import { getTrackingSnippetHandler } from '../routes'

export const trackingHandler = new Hono().get(
  '/tracking/snippet',
  getTrackingSnippetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
