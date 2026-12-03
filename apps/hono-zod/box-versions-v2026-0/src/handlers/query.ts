import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryRequestBodySchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
  sValidator('json', QueryRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
