import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CompatGenerateRequestSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  tbValidator('json', CompatGenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
