import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputRequestSchema } from '../components'

export const inputHandler = new Hono().post(
  '/input',
  sValidator('json', InputRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
