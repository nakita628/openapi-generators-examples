import { Hono } from 'hono'
import { getStopscansHandler } from '../routes'

export const stopscansHandler = new Hono().get(
  '/stopscans',
  getStopscansHandler(async (c) => { throw new Error('Not implemented') }),
)
