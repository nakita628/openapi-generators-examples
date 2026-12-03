import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmCoredumpDataSchema } from '../components'

export const vmCoredumpHandler = new Hono().put(
  '/vm.coredump',
  tbValidator('json', VmCoredumpDataSchema),
  (c) => { throw new Error('Not implemented') },
)
