import { Hono } from 'hono'
import { getTimezoneTxtHandler } from '../routes'

export const timezoneTxtHandler = new Hono().get(
  '/timezone.txt',
  getTimezoneTxtHandler(async (c) => { throw new Error('Not implemented') }),
)
