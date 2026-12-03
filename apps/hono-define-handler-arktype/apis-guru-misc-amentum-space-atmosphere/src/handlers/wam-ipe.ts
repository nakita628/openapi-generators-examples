import { Hono } from 'hono'
import { getWamIpeHandler } from '../routes'

export const wamIpeHandler = new Hono().get(
  '/wam-ipe',
  getWamIpeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
