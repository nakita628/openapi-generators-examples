import { Hono } from 'hono'
import { getPublicInterstitialHandler } from '../routes'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  getPublicInterstitialHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
