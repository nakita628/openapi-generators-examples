import { t, type UnwrapSchema } from 'elysia'
import { ListFundingDetailsSchema } from '../../components/schemas'

export const V1betaModel = {
  getFundingWalletParams: t.Object({ account_id: t.String() }),
  createFundingWalletParams: t.Object({ account_id: t.String() }),
  listFundingDetailsParams: t.Object({ account_id: t.String() }),
  listFundingDetailsQuery: t.Object({
    payment_type: t.Optional(
      t.UnionEnum(['swift_wire', 'local_rails'], {
        description: 'Status:\n * `swift_wire`: SWIFT wire\n * `local_rails`: Local scheme\n',
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  listFundingDetailsResponse200: t.Array(ListFundingDetailsSchema),
  getFundingWalletRecipientBankParams: t.Object({ account_id: t.String() }),
  createFundingWalletRecipientBankParams: t.Object({ account_id: t.String() }),
  createFundingWalletRecipientBankBody: t.Object({
    account_number: t.String({ description: 'Bank account number.' }),
    account_type: t.Optional(
      t.UnionEnum(['checking', 'savings'], {
        description: 'Bank account type.',
        default: undefined,
      }),
    ),
    bank_account_holder_name: t.Optional(t.String({ description: "Bank account holder's name." })),
    bank_country: t.String({
      description:
        "Two-letter code for the country in which the beneficiary's bank account is held.",
    }),
    bank_name: t.String(),
    bic_swift: t.Optional(t.String({ description: 'BIC/SWIFT code' })),
    city: t.String({ description: 'City' }),
    currency: t.String({
      description:
        "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
    }),
    iban: t.Optional(t.String({ description: 'IBAN code' })),
    postal_code: t.Optional(t.String({ description: 'Postal code' })),
    routing_code: t.Optional(
      t.String({
        description:
          'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
      }),
    ),
    routing_code_type: t.Optional(
      t.UnionEnum(
        [
          'sort_code',
          'aba',
          'bsb_code',
          'institution_no',
          'bank_code',
          'branch_code',
          'clabe',
          'cnaps',
          'ifsc',
        ],
        {
          description:
            'Local payment routing system. If supplied, routing_code should also be supplied.',
          default: undefined,
        },
      ),
    ),
    state_or_province: t.Optional(t.String({ description: 'State or province.' })),
    street_address: t.String({ description: 'First line of address.' }),
  }),
  deleteFundingWalletRecipientBankParams: t.Object({ account_id: t.String() }),
  getFundingWalletTransfersParams: t.Object({ account_id: t.String() }),
  getFundingWalletTransferByIDParams: t.Object({ account_id: t.String(), transfer_id: t.String() }),
  createFundingWalletWithdrawalParams: t.Object({ account_id: t.String() }),
} as const

export type V1betaModel = { [k in keyof typeof V1betaModel]: UnwrapSchema<(typeof V1betaModel)[k]> }
