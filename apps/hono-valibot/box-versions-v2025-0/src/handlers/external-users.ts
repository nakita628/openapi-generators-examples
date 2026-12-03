import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ExternalUsersSubmitDeleteJobRequestSchema } from '../components'

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
  sValidator('json', ExternalUsersSubmitDeleteJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
