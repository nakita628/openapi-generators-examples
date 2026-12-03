import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SystemOneRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/systemone',
  sValidator('json', SystemOneRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
