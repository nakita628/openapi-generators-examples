import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAnAchTransferParametersSchema } from '../components'

export const achTransfersHandler = new Hono()
  .get(
    '/ach_transfers',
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
        account_id: Type.Optional(
          Type.String({
            description:
              'Filter ACH Transfers to those that originated from the specified Account.',
          }),
        ),
        external_account_id: Type.Optional(
          Type.String({
            description: 'Filter ACH Transfers to those made to the specified External Account.',
          }),
        ),
        'created_at.after': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
        'created_at.before': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
        'created_at.on_or_after': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
        'created_at.on_or_before': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ach_transfers', tbValidator('json', CreateAnAchTransferParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ach_transfers/:ach_transfer_id',
    tbValidator(
      'param',
      Type.Object({
        ach_transfer_id: Type.String({ description: 'The identifier of the ACH Transfer.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ach_transfers/:ach_transfer_id/approve',
    tbValidator(
      'param',
      Type.Object({
        ach_transfer_id: Type.String({
          description: 'The identifier of the ACH Transfer to approve.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ach_transfers/:ach_transfer_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        ach_transfer_id: Type.String({
          description: 'The identifier of the pending ACH Transfer to cancel.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
