import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExternalUsersSubmitDeleteJobRequestSchema } from '../components'

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  sValidator('header', type({ 'box-version': "'2025.0'" })),
  sValidator('json', ExternalUsersSubmitDeleteJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
