import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BatchCreateFundingWalletRequestSchema,
  CreateFundingWalletWithdrawalRequestSchema,
  DemoFundingTransferSchema,
  FundingDetailPaymentTypeSchema,
} from '../components'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/funding_details',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ payment_type: FundingDetailPaymentTypeSchema, currency: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator(
      'json',
      v.object({
        account_number: v.pipe(v.string(), v.description('Bank account number.')),
        account_type: v.optional(
          v.pipe(v.picklist(['checking', 'savings']), v.description('Bank account type.')),
        ),
        bank_account_holder_name: v.optional(
          v.pipe(v.string(), v.description("Bank account holder's name.")),
        ),
        bank_country: v.pipe(
          v.string(),
          v.description(
            "Two-letter code for the country in which the beneficiary's bank account is held.",
          ),
        ),
        bank_name: v.string(),
        bic_swift: v.optional(v.pipe(v.string(), v.description('BIC/SWIFT code'))),
        city: v.pipe(v.string(), v.description('City')),
        currency: v.pipe(
          v.string(),
          v.description(
            "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
          ),
        ),
        iban: v.optional(v.pipe(v.string(), v.description('IBAN code'))),
        postal_code: v.optional(v.pipe(v.string(), v.description('Postal code'))),
        routing_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
            ),
          ),
        ),
        routing_code_type: v.optional(
          v.pipe(
            v.picklist([
              'sort_code',
              'aba',
              'bsb_code',
              'institution_no',
              'bank_code',
              'branch_code',
              'clabe',
              'cnaps',
              'ifsc',
            ]),
            v.description(
              'Local payment routing system. If supplied, routing_code should also be supplied.',
            ),
          ),
        ),
        state_or_province: v.optional(v.pipe(v.string(), v.description('State or province.'))),
        street_address: v.pipe(v.string(), v.description('First line of address.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id',
    sValidator('param', v.object({ account_id: v.string(), transfer_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', CreateFundingWalletWithdrawalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/funding_wallet',
    sValidator('json', BatchCreateFundingWalletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1beta/demo/banking/funding', sValidator('json', DemoFundingTransferSchema), (c) => { throw new Error('Not implemented') })
