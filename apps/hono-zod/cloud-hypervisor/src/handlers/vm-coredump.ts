import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmCoredumpDataSchema } from '../components'

export const vmCoredumpHandler = new Hono().put(
  '/vm.coredump',
  sValidator('json', VmCoredumpDataSchema),
  (c) => { throw new Error('Not implemented') },
)
