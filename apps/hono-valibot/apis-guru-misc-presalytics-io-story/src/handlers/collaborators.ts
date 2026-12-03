import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CollaboratorBulkUpdateRequestSchema } from '../components'

export const collaboratorsHandler = new Hono().post(
  '/collaborators',
  sValidator('json', CollaboratorBulkUpdateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
