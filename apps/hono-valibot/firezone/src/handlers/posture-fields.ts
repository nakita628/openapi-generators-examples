import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postureFieldsHandler = new Hono().get(
  '/posture_fields',
  sValidator(
    'query',
    v.partial(
      v.object({
        provider: v.picklist([
          'firezone',
          'intune',
          'iru',
          'defender',
          'santa',
          'sentinelone',
          'sophos',
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
