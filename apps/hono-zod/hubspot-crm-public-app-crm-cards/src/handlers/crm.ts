import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CardCreateRequestSchema,
  CardMigrateViewsRequestSchema,
  CardPatchRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get('/crm/extensions/cards-dev/2026-09/sample-response', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', CardCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId/views/migrate',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', CardMigrateViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        cardId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        cardId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        cardId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', CardPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
