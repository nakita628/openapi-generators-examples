import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userMembershipsUpdateHandler = new Hono().post(
  '/userMemberships.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the membership.' }),
      index: z
        .string()
        .meta({ description: 'The fractional index to move the document to in the sidebar.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
