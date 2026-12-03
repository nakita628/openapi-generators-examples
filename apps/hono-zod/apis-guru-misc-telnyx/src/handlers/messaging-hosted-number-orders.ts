import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  UploadFileMessagingHostedNumberOrderRequestSchema,
} from '../components'

export const messagingHostedNumberOrdersHandler = new Hono()
  .get(
    '/messaging_hosted_number_orders',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders/:id/actions/file_upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('form', UploadFileMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
