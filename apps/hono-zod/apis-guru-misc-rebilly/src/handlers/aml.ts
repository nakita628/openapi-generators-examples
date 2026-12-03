import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ResourceIdSchema } from '../components'

export const amlHandler = new Hono().get(
  '/aml',
  sValidator(
    'query',
    z.object({
      firstName: z.string(),
      lastName: z.string(),
      dob: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
