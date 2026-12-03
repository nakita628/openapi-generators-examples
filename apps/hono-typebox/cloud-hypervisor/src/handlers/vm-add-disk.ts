import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DiskConfigSchema } from '../components'

export const vmAddDiskHandler = new Hono().put(
  '/vm.add-disk',
  tbValidator('json', DiskConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
