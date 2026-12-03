import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SystemOneRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/systemone',
  tbValidator('json', SystemOneRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
