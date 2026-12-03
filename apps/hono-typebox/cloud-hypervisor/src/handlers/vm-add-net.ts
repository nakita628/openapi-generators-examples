import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NetConfigSchema } from '../components'

export const vmAddNetHandler = new Hono().put(
  '/vm.add-net',
  tbValidator('json', NetConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
