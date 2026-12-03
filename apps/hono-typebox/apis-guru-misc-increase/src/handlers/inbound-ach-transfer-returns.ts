import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAnAchReturnParametersSchema } from '../components'

export const inboundAchTransferReturnsHandler = new Hono()
  .get(
    '/inbound_ach_transfer_returns',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Return the page of entries after this one.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/inbound_ach_transfer_returns',
    tbValidator('json', CreateAnAchReturnParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound_ach_transfer_returns/:inbound_ach_transfer_return_id',
    tbValidator(
      'param',
      Type.Object({
        inbound_ach_transfer_return_id: Type.String({
          description: 'The identifier of the Inbound ACH Transfer Return to retrieve.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
