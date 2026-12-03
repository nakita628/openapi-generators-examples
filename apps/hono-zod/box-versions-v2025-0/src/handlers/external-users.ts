import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExternalUsersSubmitDeleteJobRequestSchema } from '../components'

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
  sValidator('json', ExternalUsersSubmitDeleteJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
