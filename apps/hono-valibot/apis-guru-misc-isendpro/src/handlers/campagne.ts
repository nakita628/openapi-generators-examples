import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const campagneHandler = new Hono().get(
  '/campagne',
  sValidator(
    'query',
    v.object({
      keyid: v.string(),
      rapportCampagne: v.literal('1'),
      date_deb: v.string(),
      date_fin: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
