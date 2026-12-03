import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DateFilterSchema,
  MetadataSchema,
  BankIdSchema,
  BankAccountVerifySchema,
  BankAccountBaseSchema,
} from '../components'

export const bankAccountsHandler = new Hono()
  .post(
    '/bank_accounts/:bank_id/verify',
    tbValidator('param', Type.Object({ bank_id: BankIdSchema })),
    tbValidator('json', BankAccountVerifySchema),
    tbValidator(
      'form',
      Type.Union([
        Type.Object(
          {
            amounts: Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 100,
                  () => 'must be <= 100',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                minItems: 2,
                maxItems: 2,
                description:
                  'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
              },
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            descriptor_code: Type.String({
              pattern: '^[Ss][Mm][A-Za-z0-9]{4}$',
              minLength: 6,
              maxLength: 6,
              description:
                'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
            }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts/:bank_id',
    tbValidator('param', Type.Object({ bank_id: BankIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bank_accounts/:bank_id',
    tbValidator('param', Type.Object({ bank_id: BankIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'before/after': Type.Optional(
          Type.Intersect([
            Type.Object({
              before: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }),
            Type.Union([Type.Any(), Type.Any()]),
          ]),
        ),
        include: Type.Optional(Type.Array(Type.String())),
        date_created: Type.Optional(DateFilterSchema),
        metadata: Type.Optional(MetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_accounts',
    tbValidator('json', BankAccountBaseSchema),
    tbValidator('form', BankAccountBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
