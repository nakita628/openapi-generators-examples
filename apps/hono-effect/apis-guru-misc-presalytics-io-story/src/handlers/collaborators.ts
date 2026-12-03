import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CollaboratorBulkUpdateRequestSchema } from '../components'

export const collaboratorsHandler = new Hono().post(
  '/collaborators',
  sValidator('json', Schema.toStandardSchemaV1(CollaboratorBulkUpdateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
