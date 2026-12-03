import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SettingsBatchRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .post(
    '/settings/batch-requests',
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    sValidator('json', SettingsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/listing',
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        accept: z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
