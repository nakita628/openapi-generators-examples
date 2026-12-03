import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VdpaConfigSchema } from '../components'

export const vmAddVdpaHandler = new Hono().put(
  '/vm.add-vdpa',
  sValidator('json', Schema.toStandardSchemaV1(VdpaConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
