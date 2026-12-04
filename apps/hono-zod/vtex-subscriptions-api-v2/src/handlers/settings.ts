import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
