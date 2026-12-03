import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PmemConfigSchema } from '../components'

export const vmAddPmemHandler = new Hono().put(
  '/vm.add-pmem',
  sValidator('json', PmemConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
