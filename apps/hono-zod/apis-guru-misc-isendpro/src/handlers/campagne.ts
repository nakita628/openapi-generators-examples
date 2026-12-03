import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const campagneHandler = new Hono().get(
  '/campagne',
  sValidator(
    'query',
    z.object({
      keyid: z.string(),
      rapportCampagne: z.literal('1'),
      date_deb: z.string(),
      date_fin: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
