import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BankAccountIdentificationSchema = type({
  'type?': type('string').describe(
    'The type of account, which depends on the country of the account and the currency of the transfer.',
  ),
}).configure({ ref: 'BankAccountIdentification' })

export type BankAccountIdentification = typeof BankAccountIdentificationSchema.infer

export const AULocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))
        .describe('The bank account number, without separators or whitespace.'),
      'bsbCode?': type('string')
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
        .describe(
          'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
        ),
      'type?': type('string').describe('**auLocal**'),
    }),
  )
  .configure({ ref: 'AULocalAccountIdentification' })

export type AULocalAccountIdentification = typeof AULocalAccountIdentificationSchema.infer

export const ActionSchema = type({
  actionCode: type('string').describe(
    'The code identifying the action that needs to be completed.',
  ),
  resolved: type('boolean').describe(
    'Indicates whether this action has been successfully completed.',
  ),
}).configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const AdditionalBankIdentificationSchema = type({
  'code?': type('string').describe('The value of the additional bank identification.'),
  'type?': type("'auBsbCode' | 'caRoutingNumber' | 'gbSortCode' | 'usRoutingNumber'").describe(
    'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
  ),
}).configure({ ref: 'AdditionalBankIdentification' })

export type AdditionalBankIdentification = typeof AdditionalBankIdentificationSchema.infer

export const AmountSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
}).configure({ ref: 'Amount' })

export type Amount = typeof AmountSchema.infer

export const BRLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('The bank account number, without separators or whitespace.'),
      'bankCode?': type('string')
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
        .describe('The 3-digit bank code, with leading zeros.'),
      'branchNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe('The bank account branch number, without separators or whitespace.'),
      'ispb?': type('string')
        .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
        .describe('The 8-digit ISPB, with leading zeros.'),
      'type?': type('string').describe('**brLocal**'),
    }),
  )
  .configure({ ref: 'BRLocalAccountIdentification' })

export type BRLocalAccountIdentification = typeof BRLocalAccountIdentificationSchema.infer

export const BalanceSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  fee: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of the grant fee.'),
  principal: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The grant amount that is paid out to the user for business financing.'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total amount of the grant that the user must repay. It is the sum of the fee amount and the principal amount.',
    ),
}).configure({ ref: 'Balance' })

export type Balance = typeof BalanceSchema.infer

export const CALocalBankAccountTypeSchema = type("'checking' | 'savings'").configure({
  ref: 'CALocalBankAccountType',
})

export type CALocalBankAccountType = typeof CALocalBankAccountTypeSchema.infer

export const CALocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
        .describe('The 5- to 12-digit bank account number, without separators or whitespace.'),
      'accountType?': CALocalBankAccountTypeSchema.describe(
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      ),
      'institutionNumber?': type('string')
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
        .describe('The 3-digit institution number, without separators or whitespace.'),
      'transitNumber?': type('string')
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
        .describe('The 5-digit transit number, without separators or whitespace.'),
      'type?': type('string').describe('**caLocal**'),
    }),
  )
  .configure({ ref: 'CALocalAccountIdentification' })

export type CALocalAccountIdentification = typeof CALocalAccountIdentificationSchema.infer

export const CZLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
        .describe(
          'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
        ),
      'bankCode?': type('string')
        .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
        .describe('The 4-digit bank code (Kód banky), without separators or whitespace.'),
      'type?': type('string').describe('**czLocal**'),
    }),
  )
  .configure({ ref: 'CZLocalAccountIdentification' })

export type CZLocalAccountIdentification = typeof CZLocalAccountIdentificationSchema.infer

export const CalculateGrantOfferRequestSchema = type({
  amount: AmountSchema.describe(
    'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
  ),
}).configure({ ref: 'CalculateGrantOfferRequest' })

export type CalculateGrantOfferRequest = typeof CalculateGrantOfferRequestSchema.infer

export const GrantOfferFeeSchema = type({
  amount: AmountSchema.describe('Contains the amount of the offer fee.'),
  'aprBasisPoints?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Annual Percentage Rate (APR) of the offer. The percentage is expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
  ),
}).configure({ ref: 'GrantOfferFee' })

export type GrantOfferFee = typeof GrantOfferFeeSchema.infer

export const RepaymentTermSchema = type({
  estimatedDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The estimated duration of the repayment term, in days.',
  ),
  'maximumDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum duration of the repayment term, in days. Only applies when `contractType` is **loan**.',
  ),
}).configure({ ref: 'RepaymentTerm' })

export type RepaymentTerm = typeof RepaymentTermSchema.infer

export const ThresholdRepaymentSchema = type({
  amount: AmountSchema.describe(
    'The minimum threshold amount that your user must repay on every 30-day period.',
  ),
}).configure({ ref: 'ThresholdRepayment' })

export type ThresholdRepayment = typeof ThresholdRepaymentSchema.infer

export const RepaymentSchema = type({
  basisPoints: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
  ),
  'term?': RepaymentTermSchema.describe(
    'Contains information about the time period in which your user must repay the total amount of the grant.',
  ),
  'threshold?': ThresholdRepaymentSchema.describe(
    'Contains the minimum threshold amount that your user must repay every 30-day period.',
  ),
}).configure({ ref: 'Repayment' })

export type Repayment = typeof RepaymentSchema.infer

export const CalculatedGrantOfferSchema = type({
  accountHolderId: type('string').describe(
    'The unique identifier of the account holder that the dynamic offer is for.',
  ),
  amount: AmountSchema.describe('The financing amount that would be paid out to your user.'),
  contractType: type("'cashAdvance' | 'loan'").describe(
    'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiration date and time of the offer validity period.'),
  fee: GrantOfferFeeSchema.describe(
    'Contains information about the fee that your user would pay for the grant.',
  ),
  repayment: RepaymentSchema.describe(
    'Contains information about the repayment configuration of the grant.',
  ),
  startsAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting date and time of the offer validity period.'),
}).configure({ ref: 'CalculatedGrantOffer' })

export type CalculatedGrantOffer = typeof CalculatedGrantOfferSchema.infer

export const CreateGrantOfferRequestSchema = type({
  amount: AmountSchema.describe(
    'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
  ),
}).configure({ ref: 'CreateGrantOfferRequest' })

export type CreateGrantOfferRequest = typeof CreateGrantOfferRequestSchema.infer

export const DKLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe(
          'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
        ),
      'bankCode?': type('string')
        .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
        .describe(
          'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
        ),
      'type?': type('string').describe('**dkLocal**'),
    }),
  )
  .configure({ ref: 'DKLocalAccountIdentification' })

export type DKLocalAccountIdentification = typeof DKLocalAccountIdentificationSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
}).configure({ ref: 'InvalidField' })

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
})
  .describe('Standardized error response following RFC-7807 format')
  .configure({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const FeeSchema = type({
  amount: AmountSchema.describe('Contains the amount of the grant fee.'),
}).configure({ ref: 'Fee' })

export type Fee = typeof FeeSchema.infer

export const FundsCollectionTypeSchema = type("'UnscheduledRepayment' | 'Revocation'").configure({
  ref: 'FundsCollectionType',
})

export type FundsCollectionType = typeof FundsCollectionTypeSchema.infer

export const FundsCollectionSchema = type({
  'accountIdentification?': BankAccountIdentificationSchema.describe(
    'Contains the identification information of the account to which you can transfer funds related to repayments.',
  ),
  'fundsCollectionType?': FundsCollectionTypeSchema.describe(
    'The type of funds collection.\n\nPossible values: **UnscheduledRepayment**, **Revocation**.',
  ),
}).configure({ ref: 'FundsCollection' })

export type FundsCollection = typeof FundsCollectionSchema.infer

export const DisbursementRepaymentSchema = type({
  basisPoints: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 10000',
  ).describe(
    "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
  ),
  updateDescription: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
}).configure({ ref: 'DisbursementRepayment' })

export type DisbursementRepayment = typeof DisbursementRepaymentSchema.infer

export const DisbursementSchema = type({
  accountHolderId: type('string').describe(
    'The unique identifier of the account holder that received the disbursement.',
  ),
  amount: AmountSchema.describe('Contains information about the amount of the disbursement.'),
  balanceAccountId: type('string').describe(
    'The unique identifier of the balance account that received the disbursement.',
  ),
  balances: BalanceSchema.describe('Contains information about the balances of the disbursement.'),
  fee: FeeSchema.describe(
    'Contains information about the fee that your user must pay for the disbursement.',
  ),
  'fundsCollections?': type(FundsCollectionSchema)
    .array()
    .describe(
      'Contains information about the accounts that Adyen uses to collect funds related to repayments.',
    ),
  grantId: type('string').describe(
    'The unique identifier of the grant related to the disbursement.',
  ),
  id: type('string').describe('The unique identifier of the disbursement.'),
  repayment: DisbursementRepaymentSchema.describe(
    'Contains information about the basis points configured for repaying the disbursement.',
  ),
}).configure({ ref: 'Disbursement' })

export type Disbursement = typeof DisbursementSchema.infer

export const DisbursementRepaymentInfoUpdateSchema = type({
  'basisPoints?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 10000',
  ).describe(
    "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
  ),
  'updateDescription?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
}).configure({ ref: 'DisbursementRepaymentInfoUpdate' })

export type DisbursementRepaymentInfoUpdate = typeof DisbursementRepaymentInfoUpdateSchema.infer

export const DisbursementInfoUpdateSchema = type({
  'repayment?': DisbursementRepaymentInfoUpdateSchema.describe(
    'Contains information about the basis points configured for repaying the disbursement.',
  ),
}).configure({ ref: 'DisbursementInfoUpdate' })

export type DisbursementInfoUpdate = typeof DisbursementInfoUpdateSchema.infer

export const DisbursementsSchema = type({
  disbursements: type(DisbursementSchema)
    .array()
    .describe('Contains a list of all disbursements related to the specified grant.'),
}).configure({ ref: 'Disbursements' })

export type Disbursements = typeof DisbursementsSchema.infer

export const FinancingTypeSchema = type("'hardwareFinancing' | 'businessFinancing'").configure({
  ref: 'FinancingType',
})

export type FinancingType = typeof FinancingTypeSchema.infer

export const DynamicOfferRepaymentSchema = type({
  term: RepaymentTermSchema.describe(
    'Contains information about the time period in which your user must repay the total amount of the grant.',
  ),
}).configure({ ref: 'DynamicOfferRepayment' })

export type DynamicOfferRepayment = typeof DynamicOfferRepaymentSchema.infer

export const DynamicOfferSchema = type({
  accountHolderId: type('string').describe(
    'The unique identifier of the account holder that the dynamic offer is for.',
  ),
  contractType: type("'cashAdvance' | 'loan'").describe(
    'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiration date and time of the offer validity period.'),
  financingType: FinancingTypeSchema.describe(
    'The type of financing that the offer is for.\n\nPossible values: **businessFinancing**.',
  ),
  id: type('string').describe('The unique identifier of the dynamic offer.'),
  maximumAmount: AmountSchema.describe(
    'The maximum financing amount available to the account holder under this offer.',
  ),
  minimumAmount: AmountSchema.describe(
    'The minimum financing amount available to the account holder under this offer.',
  ),
  repayment: DynamicOfferRepaymentSchema.describe(
    'Contains information about the repayment configuration of the grant.',
  ),
  startsAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting date and time of the offer validity period.'),
}).configure({ ref: 'DynamicOffer' })

export type DynamicOffer = typeof DynamicOfferSchema.infer

export const GetDynamicOffersResponseSchema = type({
  dynamicOffers: type(DynamicOfferSchema)
    .array()
    .describe('Contains a list of available dynamic offers for the specified account holder.'),
}).configure({ ref: 'GetDynamicOffersResponse' })

export type GetDynamicOffersResponse = typeof GetDynamicOffersResponseSchema.infer

export const GrantCounterpartySchema = type({
  'accountHolderId?': type('string').describe(
    'The unique identifier of the account holder that receives the grant.',
  ),
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
  ),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
  ),
}).configure({ ref: 'GrantCounterparty' })

export type GrantCounterparty = typeof GrantCounterpartySchema.infer

export const StatusSchema = type({
  'actions?': type(ActionSchema)
    .array()
    .describe('A list of actions that need to be completed to proceed with the grant. '),
  code: type(
    "'Pending' | 'Active' | 'Repaid' | 'WrittenOff' | 'Failed' | 'Revoked' | 'Requested' | 'Reviewing' | 'Approved' | 'Rejected' | 'Cancelled'",
  ).describe(
    'The code for the status of the grant. Possible values:\n- **Pending**\n- **Active**\n- **Repaid**\n- **WrittenOff**\n- **Failed**\n- **Revoked**\n- **Requested**\n- **Reviewing**\n- **Approved**\n- **Rejected**\n- **Cancelled**',
  ),
}).configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const GrantSchema = type({
  balances: BalanceSchema.describe('Contains information about the balances of the grant.'),
  'counterparty?': GrantCounterpartySchema.describe(
    'Contains the details of the party that receives the grant.',
  ),
  grantAccountId: type('string').describe(
    'The unique identifier of the grant account that tracks this grant.',
  ),
  grantOfferId: type('string').describe(
    'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
  ),
  id: type('string').describe('The unique identifier of the grant reference.'),
  status: StatusSchema.describe('Contains the status of the grant.'),
}).configure({ ref: 'Grant' })

export type Grant = typeof GrantSchema.infer

export const GrantLimitSchema = type({
  'amount?': AmountSchema.describe('The limit amount of the grant account.'),
}).configure({ ref: 'GrantLimit' })

export type GrantLimit = typeof GrantLimitSchema.infer

export const GrantAccountSchema = type({
  'balances?': type(BalanceSchema)
    .array()
    .describe(
      'Contains the sum of the balances of all grants tracked by this grant account. The balances are separated by currency.',
    ),
  'fundingBalanceAccountId?': type('string').describe(
    'The unique identifier of the balance account used to fund the grant.',
  ),
  'id?': type('string').describe('The unique identifier of the grant account.'),
  'limits?': type(GrantLimitSchema)
    .array()
    .describe('Contains the maximum amount of funds that you can disburse for grants.'),
}).configure({ ref: 'GrantAccount' })

export type GrantAccount = typeof GrantAccountSchema.infer

export const GrantInfoCounterpartySchema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
  ),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
  ),
}).configure({ ref: 'GrantInfoCounterparty' })

export type GrantInfoCounterparty = typeof GrantInfoCounterpartySchema.infer

export const GrantInfoSchema = type({
  'counterparty?': GrantInfoCounterpartySchema.describe(
    'Contains the details of the party that receives the grant.',
  ),
  grantAccountId: type('string').describe(
    'The unique identifier of the grant account that tracks this grant.',
  ),
  grantOfferId: type('string').describe(
    'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
  ),
}).configure({ ref: 'GrantInfo' })

export type GrantInfo = typeof GrantInfoSchema.infer

export const GrantOfferSchema = type({
  accountHolderId: type('string').describe(
    'The unique identifier of the account holder to which the grant is offered.',
  ),
  'amount?': AmountSchema.describe(
    'The amount that would be paid out to the user for business financing.',
  ),
  'contractType?': type("'cashAdvance' | 'loan'").describe(
    'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiration date and time of the offer validity period.'),
  'fee?': GrantOfferFeeSchema.describe(
    'Contains information about the fee that your user would pay for the grant.',
  ),
  'id?': type('string').describe('The unique identifier of the offer.'),
  'repayment?': RepaymentSchema.describe(
    'Contains information about the repayment configuration of the grant.',
  ),
  'startsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting date and time of the offer validity period.'),
}).configure({ ref: 'GrantOffer' })

export type GrantOffer = typeof GrantOfferSchema.infer

export const GrantOffersSchema = type({
  grantOffers: type(GrantOfferSchema)
    .array()
    .describe('Contains a list of available offers for the specified account holder.'),
}).configure({ ref: 'GrantOffers' })

export type GrantOffers = typeof GrantOffersSchema.infer

export const GrantsSchema = type({
  grants: type(GrantSchema)
    .array()
    .describe('Contains a list of the grants that the account holder has received.'),
}).configure({ ref: 'Grants' })

export type Grants = typeof GrantsSchema.infer

export const HKLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
        .describe(
          'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
        ),
      'clearingCode?': type('string')
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
        .describe('The 3-digit clearing code, without separators or whitespace.'),
      'type?': type('string').describe('**hkLocal**'),
    }),
  )
  .configure({ ref: 'HKLocalAccountIdentification' })

export type HKLocalAccountIdentification = typeof HKLocalAccountIdentificationSchema.infer

export const HULocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('The 24-digit bank account number, without separators or whitespace.'),
      'type?': type('string').describe('**huLocal**'),
    }),
  )
  .configure({ ref: 'HULocalAccountIdentification' })

export type HULocalAccountIdentification = typeof HULocalAccountIdentificationSchema.infer

export const IbanAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'bic?': type('string').describe("The bank's 8- or 11-character BIC or SWIFT code."),
      'iban?': type('string').describe(
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      ),
      'type?': type('string').describe('**iban**'),
    }),
  )
  .configure({ ref: 'IbanAccountIdentification' })

export type IbanAccountIdentification = typeof IbanAccountIdentificationSchema.infer

export const NOLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))
        .describe('The 11-digit bank account number, without separators or whitespace.'),
      'type?': type('string').describe('**noLocal**'),
    }),
  )
  .configure({ ref: 'NOLocalAccountIdentification' })

export type NOLocalAccountIdentification = typeof NOLocalAccountIdentificationSchema.infer

export const NZLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
        .describe(
          'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
        ),
      'type?': type('string').describe('**nzLocal**'),
    }),
  )
  .configure({ ref: 'NZLocalAccountIdentification' })

export type NZLocalAccountIdentification = typeof NZLocalAccountIdentificationSchema.infer

export const NumberAndBicAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
        .describe(
          'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
        ),
      'additionalBankIdentification?': AdditionalBankIdentificationSchema.describe(
        'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
      ),
      'bic?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
        .describe("The bank's 8- or 11-character BIC or SWIFT code."),
      'type?': type('string').describe('**numberAndBic**'),
    }),
  )
  .configure({ ref: 'NumberAndBicAccountIdentification' })

export type NumberAndBicAccountIdentification = typeof NumberAndBicAccountIdentificationSchema.infer

export const PLLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
        .describe(
          'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
        ),
      'type?': type('string').describe('**plLocal**'),
    }),
  )
  .configure({ ref: 'PLLocalAccountIdentification' })

export type PLLocalAccountIdentification = typeof PLLocalAccountIdentificationSchema.infer

export const SELocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe(
          'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
        ),
      'clearingNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe(
          'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
        ),
      'type?': type('string').describe('**seLocal**'),
    }),
  )
  .configure({ ref: 'SELocalAccountIdentification' })

export type SELocalAccountIdentification = typeof SELocalAccountIdentificationSchema.infer

export const SGLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
        .describe('The 4- to 19-digit bank account number, without separators or whitespace.'),
      'bic?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
        .describe("The bank's 8- or 11-character BIC or SWIFT code."),
      'type?': type('string').describe('**sgLocal**'),
    }),
  )
  .configure({ ref: 'SGLocalAccountIdentification' })

export type SGLocalAccountIdentification = typeof SGLocalAccountIdentificationSchema.infer

export const UKLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
        .describe('The 8-digit bank account number, without separators or whitespace.'),
      'sortCode?': type('string')
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
        .describe(
          'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
        ),
      'type?': type('string').describe('**ukLocal**'),
    }),
  )
  .configure({ ref: 'UKLocalAccountIdentification' })

export type UKLocalAccountIdentification = typeof UKLocalAccountIdentificationSchema.infer

export const USLocalBankAccountTypeSchema = type("'checking' | 'savings'").configure({
  ref: 'USLocalBankAccountType',
})

export type USLocalBankAccountType = typeof USLocalBankAccountTypeSchema.infer

export const USLocalAccountIdentificationSchema = type(BankAccountIdentificationSchema)
  .and(
    type({
      'accountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
        .describe('The bank account number, without separators or whitespace.'),
      'accountType?': USLocalBankAccountTypeSchema.describe(
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      ),
      'routingNumber?': type('string')
        .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
        .describe(
          'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
        ),
      'type?': type('string').describe('**usLocal**'),
    }),
  )
  .configure({ ref: 'USLocalAccountIdentification' })

export type USLocalAccountIdentification = typeof USLocalAccountIdentificationSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
