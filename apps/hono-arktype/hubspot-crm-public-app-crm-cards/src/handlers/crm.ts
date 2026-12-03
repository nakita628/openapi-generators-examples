import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', CardCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId/views/migrate',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', CardMigrateViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        cardId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        cardId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        cardId: 'string',
      }),
    ),
    sValidator('json', CardPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
