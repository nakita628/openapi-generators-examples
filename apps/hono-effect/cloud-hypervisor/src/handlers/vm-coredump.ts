import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmCoredumpDataSchema } from '../components'

export const vmCoredumpHandler = new Hono().put(
  '/vm.coredump',
  sValidator('json', Schema.toStandardSchemaV1(VmCoredumpDataSchema)),
  (c) => { throw new Error('Not implemented') },
)
