import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FsConfigSchema } from '../components'

export const vmAddFsHandler = new Hono().put(
  '/vm.add-fs',
  sValidator('json', FsConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
