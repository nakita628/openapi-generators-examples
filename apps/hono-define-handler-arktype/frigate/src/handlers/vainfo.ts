import { Hono } from 'hono'
import { getVainfoHandler } from '../routes'

export const vainfoHandler = new Hono().get(
  '/vainfo',
  getVainfoHandler(async (c) => { throw new Error('Not implemented') }),
)
