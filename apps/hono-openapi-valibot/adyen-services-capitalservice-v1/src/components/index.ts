import * as v from 'valibot'

export const BankAccountIdentificationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          'The type of account, which depends on the country of the account and the currency of the transfer.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BankAccountIdentification' }),
)

export type BankAccountIdentification = v.InferOutput<typeof BankAccountIdentificationSchema>

export const AULocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(9)),
          v.description('The bank account number, without separators or whitespace.'),
        ),
      ),
      bsbCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(6)),
          v.description(
            'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'auLocal'), v.description('**auLocal**')),
    }),
  ]),
  v.metadata({ ref: 'AULocalAccountIdentification' }),
)

export type AULocalAccountIdentification = v.InferOutput<typeof AULocalAccountIdentificationSchema>

export const ActionSchema = v.pipe(
  v.object({
    actionCode: v.pipe(
      v.string(),
      v.description('The code identifying the action that needs to be completed.'),
    ),
    resolved: v.pipe(
      v.boolean(),
      v.description('Indicates whether this action has been successfully completed.'),
    ),
  }),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AdditionalBankIdentificationSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('The value of the additional bank identification.')),
      type: v.pipe(
        v.picklist(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']),
        v.description(
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalBankIdentification' }),
)

export type AdditionalBankIdentification = v.InferOutput<typeof AdditionalBankIdentificationSchema>

export const AmountSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      ),
    ),
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      ),
    ),
  }),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const BRLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description('The bank account number, without separators or whitespace.'),
        ),
      ),
      bankCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(3)),
          v.description('The 3-digit bank code, with leading zeros.'),
        ),
      ),
      branchNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
          v.description('The bank account branch number, without separators or whitespace.'),
        ),
      ),
      ispb: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(8)),
          v.description('The 8-digit ISPB, with leading zeros.'),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'brLocal'), v.description('**brLocal**')),
    }),
  ]),
  v.metadata({ ref: 'BRLocalAccountIdentification' }),
)

export type BRLocalAccountIdentification = v.InferOutput<typeof BRLocalAccountIdentificationSchema>

export const BalanceSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    fee: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of the grant fee.'),
    ),
    principal: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The grant amount that is paid out to the user for business financing.'),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The total amount of the grant that the user must repay. It is the sum of the fee amount and the principal amount.',
      ),
    ),
  }),
  v.metadata({ ref: 'Balance' }),
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const CALocalBankAccountTypeSchema = v.pipe(
  v.picklist(['checking', 'savings']),
  v.metadata({ ref: 'CALocalBankAccountType' }),
)

export type CALocalBankAccountType = v.InferOutput<typeof CALocalBankAccountTypeSchema>

export const CALocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(12)),
          v.description(
            'The 5- to 12-digit bank account number, without separators or whitespace.',
          ),
        ),
      ),
      accountType: v.pipe(
        v.optional(CALocalBankAccountTypeSchema, 'checking'),
        v.description(
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        ),
      ),
      institutionNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(3)),
          v.description('The 3-digit institution number, without separators or whitespace.'),
        ),
      ),
      transitNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(5)),
          v.description('The 5-digit transit number, without separators or whitespace.'),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'caLocal'), v.description('**caLocal**')),
    }),
  ]),
  v.metadata({ ref: 'CALocalAccountIdentification' }),
)

export type CALocalAccountIdentification = v.InferOutput<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(17)),
          v.description(
            'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
          ),
        ),
      ),
      bankCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(4)),
          v.description('The 4-digit bank code (Kód banky), without separators or whitespace.'),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'czLocal'), v.description('**czLocal**')),
    }),
  ]),
  v.metadata({ ref: 'CZLocalAccountIdentification' }),
)

export type CZLocalAccountIdentification = v.InferOutput<typeof CZLocalAccountIdentificationSchema>

export const CalculateGrantOfferRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
      ),
    ),
  }),
  v.metadata({ ref: 'CalculateGrantOfferRequest' }),
)

export type CalculateGrantOfferRequest = v.InferOutput<typeof CalculateGrantOfferRequestSchema>

export const GrantOfferFeeSchema = v.pipe(
  v.object({
    amount: v.pipe(AmountSchema, v.description('Contains the amount of the offer fee.')),
    aprBasisPoints: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Annual Percentage Rate (APR) of the offer. The percentage is expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'GrantOfferFee' }),
)

export type GrantOfferFee = v.InferOutput<typeof GrantOfferFeeSchema>

export const RepaymentTermSchema = v.pipe(
  v.object({
    estimatedDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The estimated duration of the repayment term, in days.'),
    ),
    maximumDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum duration of the repayment term, in days. Only applies when `contractType` is **loan**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'RepaymentTerm' }),
)

export type RepaymentTerm = v.InferOutput<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The minimum threshold amount that your user must repay on every 30-day period.',
      ),
    ),
  }),
  v.metadata({ ref: 'ThresholdRepayment' }),
)

export type ThresholdRepayment = v.InferOutput<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = v.pipe(
  v.object({
    basisPoints: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
      ),
    ),
    term: v.optional(
      v.pipe(
        RepaymentTermSchema,
        v.description(
          'Contains information about the time period in which your user must repay the total amount of the grant.',
        ),
      ),
    ),
    threshold: v.optional(
      v.pipe(
        ThresholdRepaymentSchema,
        v.description(
          'Contains the minimum threshold amount that your user must repay every 30-day period.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Repayment' }),
)

export type Repayment = v.InferOutput<typeof RepaymentSchema>

export const CalculatedGrantOfferSchema = v.pipe(
  v.object({
    accountHolderId: v.pipe(
      v.string(),
      v.description('The unique identifier of the account holder that the dynamic offer is for.'),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The financing amount that would be paid out to your user.'),
    ),
    contractType: v.pipe(
      v.picklist(['cashAdvance', 'loan']),
      v.description(
        'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      ),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The expiration date and time of the offer validity period.'),
    ),
    fee: v.pipe(
      GrantOfferFeeSchema,
      v.description('Contains information about the fee that your user would pay for the grant.'),
    ),
    repayment: v.pipe(
      RepaymentSchema,
      v.description('Contains information about the repayment configuration of the grant.'),
    ),
    startsAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The starting date and time of the offer validity period.'),
    ),
  }),
  v.metadata({ ref: 'CalculatedGrantOffer' }),
)

export type CalculatedGrantOffer = v.InferOutput<typeof CalculatedGrantOfferSchema>

export const CreateGrantOfferRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateGrantOfferRequest' }),
)

export type CreateGrantOfferRequest = v.InferOutput<typeof CreateGrantOfferRequestSchema>

export const DKLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(10)),
          v.description(
            'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
          ),
        ),
      ),
      bankCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(4)),
          v.description(
            'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'dkLocal'), v.description('**dkLocal**')),
    }),
  ]),
  v.metadata({ ref: 'DKLocalAccountIdentification' }),
)

export type DKLocalAccountIdentification = v.InferOutput<typeof DKLocalAccountIdentificationSchema>

export const InvalidFieldSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Description of the validation error.')),
    name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
    value: v.pipe(v.string(), v.description('The invalid value.')),
  }),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('A human-readable explanation specific to this occurrence of the problem.'),
        ),
        errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
        instance: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the specific occurrence of the problem if applicable.',
          ),
        ),
        invalidFields: v.pipe(
          v.array(InvalidFieldSchema),
          v.description('Array of fields with validation errors when applicable.'),
        ),
        requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('A short, human-readable summary of the problem type.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
          ),
        ),
      }),
    ),
    v.description('Standardized error response following RFC-7807 format'),
    v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
  ),
  v.metadata({ ref: 'DefaultErrorResponseEntity' }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const FeeSchema = v.pipe(
  v.object({
    amount: v.pipe(AmountSchema, v.description('Contains the amount of the grant fee.')),
  }),
  v.metadata({ ref: 'Fee' }),
)

export type Fee = v.InferOutput<typeof FeeSchema>

export const FundsCollectionTypeSchema = v.pipe(
  v.picklist(['UnscheduledRepayment', 'Revocation']),
  v.metadata({ ref: 'FundsCollectionType' }),
)

export type FundsCollectionType = v.InferOutput<typeof FundsCollectionTypeSchema>

export const FundsCollectionSchema = v.pipe(
  v.partial(
    v.object({
      accountIdentification: v.pipe(
        BankAccountIdentificationSchema,
        v.description(
          'Contains the identification information of the account to which you can transfer funds related to repayments.',
        ),
      ),
      fundsCollectionType: v.pipe(
        FundsCollectionTypeSchema,
        v.description(
          'The type of funds collection.\n\nPossible values: **UnscheduledRepayment**, **Revocation**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FundsCollection' }),
)

export type FundsCollection = v.InferOutput<typeof FundsCollectionSchema>

export const DisbursementRepaymentSchema = v.pipe(
  v.object({
    basisPoints: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(10000),
      ),
      v.description(
        "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
      ),
    ),
    updateDescription: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'DisbursementRepayment' }),
)

export type DisbursementRepayment = v.InferOutput<typeof DisbursementRepaymentSchema>

export const DisbursementSchema = v.pipe(
  v.object({
    accountHolderId: v.pipe(
      v.string(),
      v.description('The unique identifier of the account holder that received the disbursement.'),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('Contains information about the amount of the disbursement.'),
    ),
    balanceAccountId: v.pipe(
      v.string(),
      v.description('The unique identifier of the balance account that received the disbursement.'),
    ),
    balances: v.pipe(
      BalanceSchema,
      v.description('Contains information about the balances of the disbursement.'),
    ),
    fee: v.pipe(
      FeeSchema,
      v.description(
        'Contains information about the fee that your user must pay for the disbursement.',
      ),
    ),
    fundsCollections: v.optional(
      v.pipe(
        v.array(FundsCollectionSchema),
        v.description(
          'Contains information about the accounts that Adyen uses to collect funds related to repayments.',
        ),
      ),
    ),
    grantId: v.pipe(
      v.string(),
      v.description('The unique identifier of the grant related to the disbursement.'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the disbursement.')),
    repayment: v.pipe(
      DisbursementRepaymentSchema,
      v.description(
        'Contains information about the basis points configured for repaying the disbursement.',
      ),
    ),
  }),
  v.metadata({ ref: 'Disbursement' }),
)

export type Disbursement = v.InferOutput<typeof DisbursementSchema>

export const DisbursementRepaymentInfoUpdateSchema = v.pipe(
  v.partial(
    v.object({
      basisPoints: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(10000),
        ),
        v.description(
          "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
        ),
      ),
      updateDescription: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(240)),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DisbursementRepaymentInfoUpdate' }),
)

export type DisbursementRepaymentInfoUpdate = v.InferOutput<
  typeof DisbursementRepaymentInfoUpdateSchema
>

export const DisbursementInfoUpdateSchema = v.pipe(
  v.partial(
    v.object({
      repayment: v.pipe(
        DisbursementRepaymentInfoUpdateSchema,
        v.description(
          'Contains information about the basis points configured for repaying the disbursement.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DisbursementInfoUpdate' }),
)

export type DisbursementInfoUpdate = v.InferOutput<typeof DisbursementInfoUpdateSchema>

export const DisbursementsSchema = v.pipe(
  v.object({
    disbursements: v.pipe(
      v.array(DisbursementSchema),
      v.description('Contains a list of all disbursements related to the specified grant.'),
    ),
  }),
  v.metadata({ ref: 'Disbursements' }),
)

export type Disbursements = v.InferOutput<typeof DisbursementsSchema>

export const FinancingTypeSchema = v.pipe(
  v.picklist(['hardwareFinancing', 'businessFinancing']),
  v.metadata({ ref: 'FinancingType' }),
)

export type FinancingType = v.InferOutput<typeof FinancingTypeSchema>

export const DynamicOfferRepaymentSchema = v.pipe(
  v.object({
    term: v.pipe(
      RepaymentTermSchema,
      v.description(
        'Contains information about the time period in which your user must repay the total amount of the grant.',
      ),
    ),
  }),
  v.metadata({ ref: 'DynamicOfferRepayment' }),
)

export type DynamicOfferRepayment = v.InferOutput<typeof DynamicOfferRepaymentSchema>

export const DynamicOfferSchema = v.pipe(
  v.object({
    accountHolderId: v.pipe(
      v.string(),
      v.description('The unique identifier of the account holder that the dynamic offer is for.'),
    ),
    contractType: v.pipe(
      v.picklist(['cashAdvance', 'loan']),
      v.description(
        'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      ),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The expiration date and time of the offer validity period.'),
    ),
    financingType: v.pipe(
      FinancingTypeSchema,
      v.description(
        'The type of financing that the offer is for.\n\nPossible values: **businessFinancing**.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the dynamic offer.')),
    maximumAmount: v.pipe(
      AmountSchema,
      v.description(
        'The maximum financing amount available to the account holder under this offer.',
      ),
    ),
    minimumAmount: v.pipe(
      AmountSchema,
      v.description(
        'The minimum financing amount available to the account holder under this offer.',
      ),
    ),
    repayment: v.pipe(
      DynamicOfferRepaymentSchema,
      v.description('Contains information about the repayment configuration of the grant.'),
    ),
    startsAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The starting date and time of the offer validity period.'),
    ),
  }),
  v.metadata({ ref: 'DynamicOffer' }),
)

export type DynamicOffer = v.InferOutput<typeof DynamicOfferSchema>

export const GetDynamicOffersResponseSchema = v.pipe(
  v.object({
    dynamicOffers: v.pipe(
      v.array(DynamicOfferSchema),
      v.description(
        'Contains a list of available dynamic offers for the specified account holder.',
      ),
    ),
  }),
  v.metadata({ ref: 'GetDynamicOffersResponse' }),
)

export type GetDynamicOffersResponse = v.InferOutput<typeof GetDynamicOffersResponseSchema>

export const GrantCounterpartySchema = v.pipe(
  v.partial(
    v.object({
      accountHolderId: v.pipe(
        v.string(),
        v.description('The unique identifier of the account holder that receives the grant.'),
      ),
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
        ),
      ),
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GrantCounterparty' }),
)

export type GrantCounterparty = v.InferOutput<typeof GrantCounterpartySchema>

export const StatusSchema = v.pipe(
  v.object({
    actions: v.optional(
      v.pipe(
        v.array(ActionSchema),
        v.description('A list of actions that need to be completed to proceed with the grant. '),
      ),
    ),
    code: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The code for the status of the grant. Possible values:\n- **Pending**\n- **Active**\n- **Repaid**\n- **WrittenOff**\n- **Failed**\n- **Revoked**\n- **Requested**\n- **Reviewing**\n- **Approved**\n- **Rejected**\n- **Cancelled**',
      ),
    ),
  }),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const GrantSchema = v.pipe(
  v.object({
    balances: v.pipe(
      BalanceSchema,
      v.description('Contains information about the balances of the grant.'),
    ),
    counterparty: v.optional(
      v.pipe(
        GrantCounterpartySchema,
        v.description('Contains the details of the party that receives the grant.'),
      ),
    ),
    grantAccountId: v.pipe(
      v.string(),
      v.description('The unique identifier of the grant account that tracks this grant.'),
    ),
    grantOfferId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the grant reference.')),
    status: v.pipe(StatusSchema, v.description('Contains the status of the grant.')),
  }),
  v.metadata({ ref: 'Grant' }),
)

export type Grant = v.InferOutput<typeof GrantSchema>

export const GrantLimitSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(AmountSchema, v.description('The limit amount of the grant account.')),
    }),
  ),
  v.metadata({ ref: 'GrantLimit' }),
)

export type GrantLimit = v.InferOutput<typeof GrantLimitSchema>

export const GrantAccountSchema = v.pipe(
  v.partial(
    v.object({
      balances: v.pipe(
        v.array(BalanceSchema),
        v.description(
          'Contains the sum of the balances of all grants tracked by this grant account. The balances are separated by currency.',
        ),
      ),
      fundingBalanceAccountId: v.pipe(
        v.string(),
        v.description('The unique identifier of the balance account used to fund the grant.'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of the grant account.')),
      limits: v.pipe(
        v.array(GrantLimitSchema),
        v.description('Contains the maximum amount of funds that you can disburse for grants.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GrantAccount' }),
)

export type GrantAccount = v.InferOutput<typeof GrantAccountSchema>

export const GrantInfoCounterpartySchema = v.pipe(
  v.partial(
    v.object({
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
        ),
      ),
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GrantInfoCounterparty' }),
)

export type GrantInfoCounterparty = v.InferOutput<typeof GrantInfoCounterpartySchema>

export const GrantInfoSchema = v.pipe(
  v.object({
    counterparty: v.optional(
      v.pipe(
        GrantInfoCounterpartySchema,
        v.description('Contains the details of the party that receives the grant.'),
      ),
    ),
    grantAccountId: v.pipe(
      v.string(),
      v.description('The unique identifier of the grant account that tracks this grant.'),
    ),
    grantOfferId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
      ),
    ),
  }),
  v.metadata({ ref: 'GrantInfo' }),
)

export type GrantInfo = v.InferOutput<typeof GrantInfoSchema>

export const GrantOfferSchema = v.pipe(
  v.object({
    accountHolderId: v.pipe(
      v.string(),
      v.description('The unique identifier of the account holder to which the grant is offered.'),
    ),
    amount: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The amount that would be paid out to the user for business financing.'),
      ),
    ),
    contractType: v.optional(
      v.pipe(
        v.picklist(['cashAdvance', 'loan']),
        v.description(
          'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
        ),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The expiration date and time of the offer validity period.'),
      ),
    ),
    fee: v.optional(
      v.pipe(
        GrantOfferFeeSchema,
        v.description('Contains information about the fee that your user would pay for the grant.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The unique identifier of the offer.'))),
    repayment: v.optional(
      v.pipe(
        RepaymentSchema,
        v.description('Contains information about the repayment configuration of the grant.'),
      ),
    ),
    startsAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The starting date and time of the offer validity period.'),
      ),
    ),
  }),
  v.metadata({ ref: 'GrantOffer' }),
)

export type GrantOffer = v.InferOutput<typeof GrantOfferSchema>

export const GrantOffersSchema = v.pipe(
  v.object({
    grantOffers: v.pipe(
      v.array(GrantOfferSchema),
      v.description('Contains a list of available offers for the specified account holder.'),
    ),
  }),
  v.metadata({ ref: 'GrantOffers' }),
)

export type GrantOffers = v.InferOutput<typeof GrantOffersSchema>

export const GrantsSchema = v.pipe(
  v.object({
    grants: v.pipe(
      v.array(GrantSchema),
      v.description('Contains a list of the grants that the account holder has received.'),
    ),
  }),
  v.metadata({ ref: 'Grants' }),
)

export type Grants = v.InferOutput<typeof GrantsSchema>

export const HKLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(9), v.maxCodePoints(17)),
          v.description(
            'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
          ),
        ),
      ),
      clearingCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(3)),
          v.description('The 3-digit clearing code, without separators or whitespace.'),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'hkLocal'), v.description('**hkLocal**')),
    }),
  ]),
  v.metadata({ ref: 'HKLocalAccountIdentification' }),
)

export type HKLocalAccountIdentification = v.InferOutput<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(24)),
          v.description('The 24-digit bank account number, without separators or whitespace.'),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'huLocal'), v.description('**huLocal**')),
    }),
  ]),
  v.metadata({ ref: 'HULocalAccountIdentification' }),
)

export type HULocalAccountIdentification = v.InferOutput<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      bic: v.optional(
        v.pipe(v.string(), v.description("The bank's 8- or 11-character BIC or SWIFT code.")),
      ),
      iban: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'iban'), v.description('**iban**')),
    }),
  ]),
  v.metadata({ ref: 'IbanAccountIdentification' }),
)

export type IbanAccountIdentification = v.InferOutput<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(11)),
          v.description('The 11-digit bank account number, without separators or whitespace.'),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'noLocal'), v.description('**noLocal**')),
    }),
  ]),
  v.metadata({ ref: 'NOLocalAccountIdentification' }),
)

export type NOLocalAccountIdentification = v.InferOutput<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(16)),
          v.description(
            'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'nzLocal'), v.description('**nzLocal**')),
    }),
  ]),
  v.metadata({ ref: 'NZLocalAccountIdentification' }),
)

export type NZLocalAccountIdentification = v.InferOutput<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(34)),
          v.description(
            'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
          ),
        ),
      ),
      additionalBankIdentification: v.optional(
        v.pipe(
          AdditionalBankIdentificationSchema,
          v.description(
            'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
          ),
        ),
      ),
      bic: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
          v.description("The bank's 8- or 11-character BIC or SWIFT code."),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'numberAndBic'), v.description('**numberAndBic**')),
    }),
  ]),
  v.metadata({ ref: 'NumberAndBicAccountIdentification' }),
)

export type NumberAndBicAccountIdentification = v.InferOutput<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.description(
            'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'plLocal'), v.description('**plLocal**')),
    }),
  ]),
  v.metadata({ ref: 'PLLocalAccountIdentification' }),
)

export type PLLocalAccountIdentification = v.InferOutput<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(10)),
          v.description(
            'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
          ),
        ),
      ),
      clearingNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(5)),
          v.description(
            'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'seLocal'), v.description('**seLocal**')),
    }),
  ]),
  v.metadata({ ref: 'SELocalAccountIdentification' }),
)

export type SELocalAccountIdentification = v.InferOutput<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
          v.description(
            'The 4- to 19-digit bank account number, without separators or whitespace.',
          ),
        ),
      ),
      bic: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
          v.description("The bank's 8- or 11-character BIC or SWIFT code."),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'sgLocal'), v.description('**sgLocal**')),
    }),
  ]),
  v.metadata({ ref: 'SGLocalAccountIdentification' }),
)

export type SGLocalAccountIdentification = v.InferOutput<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(8)),
          v.description('The 8-digit bank account number, without separators or whitespace.'),
        ),
      ),
      sortCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(6)),
          v.description(
            'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'ukLocal'), v.description('**ukLocal**')),
    }),
  ]),
  v.metadata({ ref: 'UKLocalAccountIdentification' }),
)

export type UKLocalAccountIdentification = v.InferOutput<typeof UKLocalAccountIdentificationSchema>

export const USLocalBankAccountTypeSchema = v.pipe(
  v.picklist(['checking', 'savings']),
  v.metadata({ ref: 'USLocalBankAccountType' }),
)

export type USLocalBankAccountType = v.InferOutput<typeof USLocalBankAccountTypeSchema>

export const USLocalAccountIdentificationSchema = v.pipe(
  v.intersect([
    BankAccountIdentificationSchema,
    v.object({
      accountNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(18)),
          v.description('The bank account number, without separators or whitespace.'),
        ),
      ),
      accountType: v.pipe(
        v.optional(USLocalBankAccountTypeSchema, 'checking'),
        v.description(
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        ),
      ),
      routingNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(9)),
          v.description(
            'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
          ),
        ),
      ),
      type: v.pipe(v.optional(v.string(), 'usLocal'), v.description('**usLocal**')),
    }),
  ]),
  v.metadata({ ref: 'USLocalAccountIdentification' }),
)

export type USLocalAccountIdentification = v.InferOutput<typeof USLocalAccountIdentificationSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
