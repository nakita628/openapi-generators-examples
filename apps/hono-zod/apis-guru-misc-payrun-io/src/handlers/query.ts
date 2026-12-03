import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QuerySchema } from '../components'

export const queryHandler = new Hono().post(
  '/Query',
  sValidator(
    'header',
    z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  ),
  sValidator('json', QuerySchema),
  (c) => { throw new Error('Not implemented') },
)
