import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  UploadFileMessagingHostedNumberOrderRequestSchema,
} from '../components'

export const messagingHostedNumberOrdersHandler = new Hono()
  .get(
    '/messaging_hosted_number_orders',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders',
    tbValidator('json', CreateMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_hosted_number_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders/:id/actions/file_upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('form', UploadFileMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
