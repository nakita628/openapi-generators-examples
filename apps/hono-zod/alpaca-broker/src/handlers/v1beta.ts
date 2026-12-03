import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchCreateFundingWalletRequestSchema,
  CreateFundingWalletWithdrawalRequestSchema,
  DemoFundingTransferSchema,
  FundingDetailPaymentTypeSchema,
} from '../components'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/funding_details',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'query',
      z.object({
        payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'json',
      z.object({
        account_number: z.string().meta({ description: 'Bank account number.' }),
        account_type: z
          .enum(['checking', 'savings'])
          .meta({ description: 'Bank account type.' })
          .exactOptional(),
        bank_account_holder_name: z
          .string()
          .meta({ description: "Bank account holder's name." })
          .exactOptional(),
        bank_country: z
          .string()
          .meta({
            description:
              "Two-letter code for the country in which the beneficiary's bank account is held.",
          }),
        bank_name: z.string(),
        bic_swift: z.string().meta({ description: 'BIC/SWIFT code' }).exactOptional(),
        city: z.string().meta({ description: 'City' }),
        currency: z
          .string()
          .meta({
            description:
              "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
          }),
        iban: z.string().meta({ description: 'IBAN code' }).exactOptional(),
        postal_code: z.string().meta({ description: 'Postal code' }).exactOptional(),
        routing_code: z
          .string()
          .meta({
            description:
              'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
          })
          .exactOptional(),
        routing_code_type: z
          .enum([
            'sort_code',
            'aba',
            'bsb_code',
            'institution_no',
            'bank_code',
            'branch_code',
            'clabe',
            'cnaps',
            'ifsc',
          ])
          .meta({
            description:
              'Local payment routing system. If supplied, routing_code should also be supplied.',
          })
          .exactOptional(),
        state_or_province: z.string().meta({ description: 'State or province.' }).exactOptional(),
        street_address: z.string().meta({ description: 'First line of address.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id',
    sValidator('param', z.object({ account_id: z.string(), transfer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('json', CreateFundingWalletWithdrawalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/funding_wallet',
    sValidator('json', BatchCreateFundingWalletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1beta/demo/banking/funding', sValidator('json', DemoFundingTransferSchema), (c) => { throw new Error('Not implemented') })
