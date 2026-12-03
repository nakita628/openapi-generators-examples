import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ScanDefinitionSchema } from '../components'

export const startscanHandler = new Hono().post(
  '/startscan',
  tbValidator('json', ScanDefinitionSchema),
  (c) => { throw new Error('Not implemented') },
)
