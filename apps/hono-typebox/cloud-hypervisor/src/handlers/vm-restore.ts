import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RestoreConfigSchema } from '../components'

export const vmRestoreHandler = new Hono().put(
  '/vm.restore',
  tbValidator('json', RestoreConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
