import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TemplateBuildRequestV3Schema } from '../components'

export const v3Handler = new Hono().post(
  '/v3/templates',
  sValidator(
    'header',
    type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  ),
  sValidator('json', TemplateBuildRequestV3Schema),
  (c) => { throw new Error('Not implemented') },
)
