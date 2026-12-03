import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UpdateShortCodeRequestSchema,
  GenericErrorResponseResponse,
  ListShortCodesResponseResponse,
  ShortCodeResponseResponse,
} from '../components'

export const shortCodesHandler = new Hono()
  .get(
    '/short_codes',
    describeRoute({
      operationId: 'listShortCodes',
      responses: { '200': ListShortCodesResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List short codes',
      tags: ['Short Codes'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[messaging_profile_id]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/short_codes/:id',
    describeRoute({
      operationId: 'retrieveShortCode',
      responses: { '200': ShortCodeResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a short code',
      tags: ['Short Codes'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/short_codes/:id',
    describeRoute({
      description:
        'Update the settings for a specific short code. To unbind a short code from a profile, set the `messaging_profile_id` to `null` or an empty string.',
      operationId: 'updateShortCode',
      responses: { '200': ShortCodeResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update short code',
      tags: ['Short Codes'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UpdateShortCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
