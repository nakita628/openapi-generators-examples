import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { QueryRequestBodySchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
  tbValidator('json', QueryRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
