import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postureFieldsHandler = new Hono().get(
  '/posture_fields',
  sValidator(
    'query',
    type({
      'provider?':
        "'firezone' | 'intune' | 'iru' | 'defender' | 'santa' | 'sentinelone' | 'sophos'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
