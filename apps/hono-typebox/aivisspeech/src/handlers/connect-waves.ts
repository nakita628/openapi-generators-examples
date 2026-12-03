import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const connectWavesHandler = new Hono().post(
  '/connect_waves',
  tbValidator('json', Type.Array(Type.String())),
  (c) => { throw new Error('Not implemented') },
)
