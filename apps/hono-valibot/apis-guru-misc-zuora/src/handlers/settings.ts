import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SettingsBatchRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .post(
    '/settings/batch-requests',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    sValidator('json', SettingsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/listing',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        accept: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
