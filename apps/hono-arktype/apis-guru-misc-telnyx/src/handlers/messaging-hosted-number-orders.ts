import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  UploadFileMessagingHostedNumberOrderRequestSchema,
} from '../components'

export const messagingHostedNumberOrdersHandler = new Hono()
  .get(
    '/messaging_hosted_number_orders',
    sValidator(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders',
    sValidator('json', CreateMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_hosted_number_orders/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders/:id/actions/file_upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('form', UploadFileMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
