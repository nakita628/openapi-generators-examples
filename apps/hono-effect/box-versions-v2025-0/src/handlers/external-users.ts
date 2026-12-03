import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExternalUsersSubmitDeleteJobRequestSchema } from '../components'

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ExternalUsersSubmitDeleteJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
