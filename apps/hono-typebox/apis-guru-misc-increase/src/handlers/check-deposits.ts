import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateACheckDepositParametersSchema } from '../components'

export const checkDepositsHandler = new Hono()
  .get(
    '/check_deposits',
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
            description: 'Filter Check Deposits to those belonging to the specified Account.',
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
  .post('/check_deposits', tbValidator('json', CreateACheckDepositParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/check_deposits/:check_deposit_id',
    tbValidator(
      'param',
      Type.Object({
        check_deposit_id: Type.String({
          description: 'The identifier of the Check Deposit to retrieve.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
