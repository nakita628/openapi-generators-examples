import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DiskConfigSchema } from '../components'

export const vmAddDiskHandler = new Hono().put(
  '/vm.add-disk',
  sValidator('json', DiskConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
