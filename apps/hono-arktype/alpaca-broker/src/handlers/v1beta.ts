import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BatchCreateFundingWalletRequestSchema,
  CreateFundingWalletWithdrawalRequestSchema,
  DemoFundingTransferSchema,
  FundingDetailPaymentTypeSchema,
} from '../components'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/funding_details',
    sValidator('param', type({ account_id: 'string' })),
    sValidator(
      'query',
      type({ 'payment_type?': FundingDetailPaymentTypeSchema, 'currency?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', type({ account_id: 'string' })),
    sValidator(
      'json',
      type({
        account_number: type('string').describe('Bank account number.'),
        'account_type?': type("'checking' | 'savings'").describe('Bank account type.'),
        'bank_account_holder_name?': type('string').describe("Bank account holder's name."),
        bank_country: type('string').describe(
          "Two-letter code for the country in which the beneficiary's bank account is held.",
        ),
        bank_name: 'string',
        'bic_swift?': type('string').describe('BIC/SWIFT code'),
        city: type('string').describe('City'),
        currency: type('string').describe(
          "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
        ),
        'iban?': type('string').describe('IBAN code'),
        'postal_code?': type('string').describe('Postal code'),
        'routing_code?': type('string').describe(
          'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
        ),
        'routing_code_type?': type(
          "'sort_code' | 'aba' | 'bsb_code' | 'institution_no' | 'bank_code' | 'branch_code' | 'clabe' | 'cnaps' | 'ifsc'",
        ).describe(
          'Local payment routing system. If supplied, routing_code should also be supplied.',
        ),
        'state_or_province?': type('string').describe('State or province.'),
        street_address: type('string').describe('First line of address.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id',
    sValidator('param', type({ account_id: 'string', transfer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', CreateFundingWalletWithdrawalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/funding_wallet',
    sValidator('json', BatchCreateFundingWalletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1beta/demo/banking/funding', sValidator('json', DemoFundingTransferSchema), (c) => { throw new Error('Not implemented') })
