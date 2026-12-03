import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ScanDefinitionSchema } from '../components'

export const startscanHandler = new Hono().post(
  '/startscan',
  sValidator('json', ScanDefinitionSchema),
  (c) => { throw new Error('Not implemented') },
)
