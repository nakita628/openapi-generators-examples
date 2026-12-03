import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PmemConfigSchema } from '../components'

export const vmAddPmemHandler = new Hono().put(
  '/vm.add-pmem',
  sValidator('json', Schema.toStandardSchemaV1(PmemConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
