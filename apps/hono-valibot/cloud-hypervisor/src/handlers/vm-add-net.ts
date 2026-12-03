import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NetConfigSchema } from '../components'

export const vmAddNetHandler = new Hono().put(
  '/vm.add-net',
  sValidator('json', NetConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
