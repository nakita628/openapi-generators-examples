import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExternalUsersSubmitDeleteJobRequestSchema } from '../components'

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
  tbValidator('json', ExternalUsersSubmitDeleteJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
