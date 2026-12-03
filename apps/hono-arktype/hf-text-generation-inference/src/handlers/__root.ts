import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CompatGenerateRequestSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  sValidator('json', CompatGenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
