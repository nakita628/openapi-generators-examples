import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UsernameSchema } from '../components'

export const resetHandler = new Hono().post(
  '/reset/',
  tbValidator('json', Type.Object({ email: UsernameSchema })),
  (c) => { throw new Error('Not implemented') },
)
