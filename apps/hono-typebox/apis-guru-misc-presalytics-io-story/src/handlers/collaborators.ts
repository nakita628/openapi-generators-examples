import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CollaboratorBulkUpdateRequestSchema } from '../components'

export const collaboratorsHandler = new Hono().post(
  '/collaborators',
  tbValidator('json', CollaboratorBulkUpdateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
