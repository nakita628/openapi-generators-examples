import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FsConfigSchema } from '../components'

export const vmAddFsHandler = new Hono().put(
  '/vm.add-fs',
  tbValidator('json', FsConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
