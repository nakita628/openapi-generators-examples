import { Hono } from 'hono'
import { putPreflightAutocheckinTicketnumberHandler } from '../routes'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  putPreflightAutocheckinTicketnumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
