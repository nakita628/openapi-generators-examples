import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PetSchema } from '../components'

export const xExplorerEnabledHandler = new Hono()
  .post('/x-explorer-enabled', sValidator('json', Schema.toStandardSchemaV1(PetSchema)), (c) => { throw new Error('Not implemented') })
  .patch('/x-explorer-enabled', sValidator('json', Schema.toStandardSchemaV1(PetSchema)), (c) => { throw new Error('Not implemented') })
