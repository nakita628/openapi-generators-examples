import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PmemConfigSchema } from '../components'

export const vmAddPmemHandler = new Hono().put(
  '/vm.add-pmem',
  tbValidator('json', PmemConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
