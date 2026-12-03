import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  sValidator('param', type({ objectId: 'string', objectTypeId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
