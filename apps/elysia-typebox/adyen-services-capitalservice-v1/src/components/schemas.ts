import { t } from 'elysia'

export const BankAccountIdentificationSchema = t.Object({
  type: t.Optional(
    t.String({
      description:
        'The type of account, which depends on the country of the account and the currency of the transfer.',
    }),
  ),
})

export const AULocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 5,
        maxLength: 9,
        description: 'The bank account number, without separators or whitespace.',
      }),
    ),
    bsbCode: t.Optional(
      t.String({
        minLength: 6,
        maxLength: 6,
        description:
          'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**auLocal**', default: 'auLocal' })),
  }),
])

export const ActionSchema = t.Object({
  actionCode: t.String({
    description: 'The code identifying the action that needs to be completed.',
  }),
  resolved: t.Boolean({
    description: 'Indicates whether this action has been successfully completed.',
  }),
})

export const AdditionalBankIdentificationSchema = t.Object({
  code: t.Optional(t.String({ description: 'The value of the additional bank identification.' })),
  type: t.Optional(
    t.UnionEnum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'], {
      description:
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      default: undefined,
    }),
  ),
})

export const AmountSchema = t.Object({
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
  }),
})

export const BRLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 10,
        description: 'The bank account number, without separators or whitespace.',
      }),
    ),
    bankCode: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        description: 'The 3-digit bank code, with leading zeros.',
      }),
    ),
    branchNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 4,
        description: 'The bank account branch number, without separators or whitespace.',
      }),
    ),
    ispb: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 8,
        description: 'The 8-digit ISPB, with leading zeros.',
      }),
    ),
    type: t.Optional(t.String({ description: '**brLocal**', default: 'brLocal' })),
  }),
])

export const BalanceSchema = t.Object({
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  fee: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The amount of the grant fee.',
  }),
  principal: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The grant amount that is paid out to the user for business financing.',
  }),
  total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The total amount of the grant that the user must repay. It is the sum of the fee amount and the principal amount.',
  }),
})

export const CALocalBankAccountTypeSchema = t.UnionEnum(['checking', 'savings'], {
  default: undefined,
})

export const CALocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 5,
        maxLength: 12,
        description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
      }),
    ),
    accountType: t.Optional(CALocalBankAccountTypeSchema),
    institutionNumber: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        description: 'The 3-digit institution number, without separators or whitespace.',
      }),
    ),
    transitNumber: t.Optional(
      t.String({
        minLength: 5,
        maxLength: 5,
        description: 'The 5-digit transit number, without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**caLocal**', default: 'caLocal' })),
  }),
])

export const CZLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 17,
        description:
          'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
      }),
    ),
    bankCode: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**czLocal**', default: 'czLocal' })),
  }),
])

export const CalculateGrantOfferRequestSchema = t.Object({ amount: AmountSchema })

export const GrantOfferFeeSchema = t.Object({
  amount: AmountSchema,
  aprBasisPoints: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Annual Percentage Rate (APR) of the offer. The percentage is expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    }),
  ),
})

export const RepaymentTermSchema = t.Object({
  estimatedDays: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The estimated duration of the repayment term, in days.',
  }),
  maximumDays: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The maximum duration of the repayment term, in days. Only applies when `contractType` is **loan**.',
    }),
  ),
})

export const ThresholdRepaymentSchema = t.Object({ amount: AmountSchema })

export const RepaymentSchema = t.Object({
  basisPoints: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
  }),
  term: t.Optional(RepaymentTermSchema),
  threshold: t.Optional(ThresholdRepaymentSchema),
})

export const CalculatedGrantOfferSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder that the dynamic offer is for.',
  }),
  amount: AmountSchema,
  contractType: t.UnionEnum(['cashAdvance', 'loan'], {
    description:
      'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
    default: undefined,
  }),
  expiresAt: t.Date({ description: 'The expiration date and time of the offer validity period.' }),
  fee: GrantOfferFeeSchema,
  repayment: RepaymentSchema,
  startsAt: t.Date({ description: 'The starting date and time of the offer validity period.' }),
})

export const CreateGrantOfferRequestSchema = t.Object({ amount: AmountSchema })

export const DKLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 10,
        description:
          'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
      }),
    ),
    bankCode: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description:
          'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
      }),
    ),
    type: t.Optional(t.String({ description: '**dkLocal**', default: 'dkLocal' })),
  }),
])

export const InvalidFieldSchema = t.Object({
  message: t.String({ description: 'Description of the validation error.' }),
  name: t.String({ description: 'The field that has an invalid value.' }),
  value: t.String({ description: 'The invalid value.' }),
})

export const DefaultErrorResponseEntitySchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'Unique business error code.' })),
    instance: t.Optional(
      t.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The unique reference for the request.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
    description: 'Standardized error response following RFC-7807 format',
  },
)

export const FeeSchema = t.Object({ amount: AmountSchema })

export const FundsCollectionTypeSchema = t.UnionEnum(['UnscheduledRepayment', 'Revocation'], {
  default: undefined,
})

export const FundsCollectionSchema = t.Object({
  accountIdentification: t.Optional(BankAccountIdentificationSchema),
  fundsCollectionType: t.Optional(FundsCollectionTypeSchema),
})

export const DisbursementRepaymentSchema = t.Object({
  basisPoints: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 10000,
    description:
      "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
  }),
  updateDescription: t.String({ minLength: 1, maxLength: 240, deprecated: true }),
})

export const DisbursementSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder that received the disbursement.',
  }),
  amount: AmountSchema,
  balanceAccountId: t.String({
    description: 'The unique identifier of the balance account that received the disbursement.',
  }),
  balances: BalanceSchema,
  fee: FeeSchema,
  fundsCollections: t.Optional(
    t.Array(FundsCollectionSchema, {
      description:
        'Contains information about the accounts that Adyen uses to collect funds related to repayments.',
    }),
  ),
  grantId: t.String({
    description: 'The unique identifier of the grant related to the disbursement.',
  }),
  id: t.String({ description: 'The unique identifier of the disbursement.' }),
  repayment: DisbursementRepaymentSchema,
})

export const DisbursementRepaymentInfoUpdateSchema = t.Object({
  basisPoints: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 10000,
      description:
        "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
    }),
  ),
  updateDescription: t.Optional(t.String({ minLength: 0, maxLength: 240, deprecated: true })),
})

export const DisbursementInfoUpdateSchema = t.Object({
  repayment: t.Optional(DisbursementRepaymentInfoUpdateSchema),
})

export const DisbursementsSchema = t.Object({
  disbursements: t.Array(DisbursementSchema, {
    description: 'Contains a list of all disbursements related to the specified grant.',
  }),
})

export const FinancingTypeSchema = t.UnionEnum(['hardwareFinancing', 'businessFinancing'], {
  default: undefined,
})

export const DynamicOfferRepaymentSchema = t.Object({ term: RepaymentTermSchema })

export const DynamicOfferSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder that the dynamic offer is for.',
  }),
  contractType: t.UnionEnum(['cashAdvance', 'loan'], {
    description:
      'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
    default: undefined,
  }),
  expiresAt: t.Date({ description: 'The expiration date and time of the offer validity period.' }),
  financingType: FinancingTypeSchema,
  id: t.String({ description: 'The unique identifier of the dynamic offer.' }),
  maximumAmount: AmountSchema,
  minimumAmount: AmountSchema,
  repayment: DynamicOfferRepaymentSchema,
  startsAt: t.Date({ description: 'The starting date and time of the offer validity period.' }),
})

export const GetDynamicOffersResponseSchema = t.Object({
  dynamicOffers: t.Array(DynamicOfferSchema, {
    description: 'Contains a list of available dynamic offers for the specified account holder.',
  }),
})

export const GrantCounterpartySchema = t.Object({
  accountHolderId: t.Optional(
    t.String({
      description: 'The unique identifier of the account holder that receives the grant.',
    }),
  ),
  balanceAccountId: t.Optional(
    t.String({
      description:
        'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
    }),
  ),
  transferInstrumentId: t.Optional(
    t.String({
      description:
        'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
    }),
  ),
})

export const StatusSchema = t.Object({
  actions: t.Optional(
    t.Array(ActionSchema, {
      description: 'A list of actions that need to be completed to proceed with the grant. ',
    }),
  ),
  code: t.UnionEnum(
    [
      'Pending',
      'Active',
      'Repaid',
      'WrittenOff',
      'Failed',
      'Revoked',
      'Requested',
      'Reviewing',
      'Approved',
      'Rejected',
      'Cancelled',
    ],
    {
      description:
        'The code for the status of the grant. Possible values:\n- **Pending**\n- **Active**\n- **Repaid**\n- **WrittenOff**\n- **Failed**\n- **Revoked**\n- **Requested**\n- **Reviewing**\n- **Approved**\n- **Rejected**\n- **Cancelled**',
      default: undefined,
    },
  ),
})

export const GrantSchema = t.Object({
  balances: BalanceSchema,
  counterparty: t.Optional(GrantCounterpartySchema),
  grantAccountId: t.String({
    description: 'The unique identifier of the grant account that tracks this grant.',
  }),
  grantOfferId: t.String({
    description:
      'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
  }),
  id: t.String({ description: 'The unique identifier of the grant reference.' }),
  status: StatusSchema,
})

export const GrantLimitSchema = t.Object({ amount: t.Optional(AmountSchema) })

export const GrantAccountSchema = t.Object({
  balances: t.Optional(
    t.Array(BalanceSchema, {
      description:
        'Contains the sum of the balances of all grants tracked by this grant account. The balances are separated by currency.',
    }),
  ),
  fundingBalanceAccountId: t.Optional(
    t.String({
      description: 'The unique identifier of the balance account used to fund the grant.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The unique identifier of the grant account.' })),
  limits: t.Optional(
    t.Array(GrantLimitSchema, {
      description: 'Contains the maximum amount of funds that you can disburse for grants.',
    }),
  ),
})

export const GrantInfoCounterpartySchema = t.Object({
  balanceAccountId: t.Optional(
    t.String({
      description:
        'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
    }),
  ),
  transferInstrumentId: t.Optional(
    t.String({
      description:
        'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
    }),
  ),
})

export const GrantInfoSchema = t.Object({
  counterparty: t.Optional(GrantInfoCounterpartySchema),
  grantAccountId: t.String({
    description: 'The unique identifier of the grant account that tracks this grant.',
  }),
  grantOfferId: t.String({
    description:
      'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
  }),
})

export const GrantOfferSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder to which the grant is offered.',
  }),
  amount: t.Optional(AmountSchema),
  contractType: t.Optional(
    t.UnionEnum(['cashAdvance', 'loan'], {
      description:
        'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      default: undefined,
    }),
  ),
  expiresAt: t.Optional(
    t.Date({ description: 'The expiration date and time of the offer validity period.' }),
  ),
  fee: t.Optional(GrantOfferFeeSchema),
  id: t.Optional(t.String({ description: 'The unique identifier of the offer.' })),
  repayment: t.Optional(RepaymentSchema),
  startsAt: t.Optional(
    t.Date({ description: 'The starting date and time of the offer validity period.' }),
  ),
})

export const GrantOffersSchema = t.Object({
  grantOffers: t.Array(GrantOfferSchema, {
    description: 'Contains a list of available offers for the specified account holder.',
  }),
})

export const GrantsSchema = t.Object({
  grants: t.Array(GrantSchema, {
    description: 'Contains a list of the grants that the account holder has received.',
  }),
})

export const HKLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 9,
        maxLength: 17,
        description:
          'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
      }),
    ),
    clearingCode: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        description: 'The 3-digit clearing code, without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**hkLocal**', default: 'hkLocal' })),
  }),
])

export const HULocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 24,
        maxLength: 24,
        description: 'The 24-digit bank account number, without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**huLocal**', default: 'huLocal' })),
  }),
])

export const IbanAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    bic: t.Optional(t.String({ description: "The bank's 8- or 11-character BIC or SWIFT code." })),
    iban: t.Optional(
      t.String({
        description:
          'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      }),
    ),
    type: t.Optional(t.String({ description: '**iban**', default: 'iban' })),
  }),
])

export const NOLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 11,
        maxLength: 11,
        description: 'The 11-digit bank account number, without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**noLocal**', default: 'noLocal' })),
  }),
])

export const NZLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 15,
        maxLength: 16,
        description:
          'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
      }),
    ),
    type: t.Optional(t.String({ description: '**nzLocal**', default: 'nzLocal' })),
  }),
])

export const NumberAndBicAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        maxLength: 34,
        description:
          'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
      }),
    ),
    additionalBankIdentification: t.Optional(AdditionalBankIdentificationSchema),
    bic: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 11,
        description: "The bank's 8- or 11-character BIC or SWIFT code.",
      }),
    ),
    type: t.Optional(t.String({ description: '**numberAndBic**', default: 'numberAndBic' })),
  }),
])

export const PLLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 26,
        maxLength: 26,
        description:
          'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**plLocal**', default: 'plLocal' })),
  }),
])

export const SELocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 7,
        maxLength: 10,
        description:
          'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
      }),
    ),
    clearingNumber: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 5,
        description:
          'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**seLocal**', default: 'seLocal' })),
  }),
])

export const SGLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 19,
        description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
      }),
    ),
    bic: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 11,
        description: "The bank's 8- or 11-character BIC or SWIFT code.",
      }),
    ),
    type: t.Optional(t.String({ description: '**sgLocal**', default: 'sgLocal' })),
  }),
])

export const UKLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 8,
        description: 'The 8-digit bank account number, without separators or whitespace.',
      }),
    ),
    sortCode: t.Optional(
      t.String({
        minLength: 6,
        maxLength: 6,
        description:
          'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**ukLocal**', default: 'ukLocal' })),
  }),
])

export const USLocalBankAccountTypeSchema = t.UnionEnum(['checking', 'savings'], {
  default: undefined,
})

export const USLocalAccountIdentificationSchema = t.Intersect([
  BankAccountIdentificationSchema,
  t.Object({
    accountNumber: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 18,
        description: 'The bank account number, without separators or whitespace.',
      }),
    ),
    accountType: t.Optional(USLocalBankAccountTypeSchema),
    routingNumber: t.Optional(
      t.String({
        minLength: 9,
        maxLength: 9,
        description:
          'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      }),
    ),
    type: t.Optional(t.String({ description: '**usLocal**', default: 'usLocal' })),
  }),
])
