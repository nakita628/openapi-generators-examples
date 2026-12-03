import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RestoreConfigSchema } from '../components'

export const vmRestoreHandler = new Hono().put(
  '/vm.restore',
  sValidator('json', RestoreConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
