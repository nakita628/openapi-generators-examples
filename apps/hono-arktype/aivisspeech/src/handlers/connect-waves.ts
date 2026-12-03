import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const connectWavesHandler = new Hono().post(
  '/connect_waves',
  sValidator('json', type('string[]')),
  (c) => { throw new Error('Not implemented') },
)
