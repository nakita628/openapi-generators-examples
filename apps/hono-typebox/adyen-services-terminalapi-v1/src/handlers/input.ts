import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputRequestSchema } from '../components'

export const inputHandler = new Hono().post(
  '/input',
  tbValidator('json', InputRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
