import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const trackingHandler = new Hono().get(
  '/tracking/snippet',
  tbValidator('query', Type.Object({ domain: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
