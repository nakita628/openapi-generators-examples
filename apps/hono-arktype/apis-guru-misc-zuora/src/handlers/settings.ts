import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SettingsBatchRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .post(
    '/settings/batch-requests',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-entity-ids?': 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    sValidator('json', SettingsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/listing',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-entity-ids?': 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'accept?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
