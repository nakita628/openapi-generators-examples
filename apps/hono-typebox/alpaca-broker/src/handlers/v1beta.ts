import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  BatchCreateFundingWalletRequestSchema,
  CreateFundingWalletWithdrawalRequestSchema,
  DemoFundingTransferSchema,
  FundingDetailPaymentTypeSchema,
} from '../components'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts/:account_id/funding_wallet',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/funding_details',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        payment_type: Type.Optional(FundingDetailPaymentTypeSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        account_number: Type.String({ description: 'Bank account number.' }),
        account_type: Type.Optional(
          Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
            description: 'Bank account type.',
          }),
        ),
        bank_account_holder_name: Type.Optional(
          Type.String({ description: "Bank account holder's name." }),
        ),
        bank_country: Type.String({
          description:
            "Two-letter code for the country in which the beneficiary's bank account is held.",
        }),
        bank_name: Type.String(),
        bic_swift: Type.Optional(Type.String({ description: 'BIC/SWIFT code' })),
        city: Type.String({ description: 'City' }),
        currency: Type.String({
          description:
            "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
        }),
        iban: Type.Optional(Type.String({ description: 'IBAN code' })),
        postal_code: Type.Optional(Type.String({ description: 'Postal code' })),
        routing_code: Type.Optional(
          Type.String({
            description:
              'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
          }),
        ),
        routing_code_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('sort_code'),
              Type.Literal('aba'),
              Type.Literal('bsb_code'),
              Type.Literal('institution_no'),
              Type.Literal('bank_code'),
              Type.Literal('branch_code'),
              Type.Literal('clabe'),
              Type.Literal('cnaps'),
              Type.Literal('ifsc'),
            ],
            {
              description:
                'Local payment routing system. If supplied, routing_code should also be supplied.',
            },
          ),
        ),
        state_or_province: Type.Optional(Type.String({ description: 'State or province.' })),
        street_address: Type.String({ description: 'First line of address.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id',
    tbValidator('param', Type.Object({ account_id: Type.String(), transfer_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', CreateFundingWalletWithdrawalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/funding_wallet',
    tbValidator('json', BatchCreateFundingWalletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1beta/demo/banking/funding', tbValidator('json', DemoFundingTransferSchema), (c) => { throw new Error('Not implemented') })
