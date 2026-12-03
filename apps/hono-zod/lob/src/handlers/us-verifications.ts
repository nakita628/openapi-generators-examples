import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  MultipleComponentsSchema,
  SingleLineAddressSchema,
  UsVerificationsWritableSchema,
} from '../components'

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  sValidator(
    'query',
    z.object({ case: z.enum(['upper', 'proper']).default('upper').exactOptional() }),
  ),
  sValidator('json', UsVerificationsWritableSchema),
  sValidator('form', z.union([MultipleComponentsSchema, SingleLineAddressSchema])),
  (c) => { throw new Error('Not implemented') },
)
