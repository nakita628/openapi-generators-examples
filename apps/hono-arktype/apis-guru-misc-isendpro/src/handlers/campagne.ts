import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const campagneHandler = new Hono().get(
  '/campagne',
  sValidator(
    'query',
    type({ keyid: 'string', rapportCampagne: "'1'", date_deb: 'string', date_fin: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
