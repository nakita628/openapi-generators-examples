import { Hono } from 'hono'
import { getGcrFluxDlrHandler } from '../routes'

export const gcrHandler = new Hono().get(
  '/gcr/flux_dlr',
  getGcrFluxDlrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
