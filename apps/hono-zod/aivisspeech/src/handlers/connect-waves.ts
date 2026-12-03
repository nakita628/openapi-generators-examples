import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const connectWavesHandler = new Hono().post(
  '/connect_waves',
  sValidator('json', z.array(z.string())),
  (c) => { throw new Error('Not implemented') },
)
