import { Type, type Static } from 'typebox'

export const BankAccountIdentificationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'The type of account, which depends on the country of the account and the currency of the transfer.',
      }),
    ),
  },
  { ref: 'BankAccountIdentification' },
)

export type BankAccountIdentification = Static<typeof BankAccountIdentificationSchema>

export const AULocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 5,
          maxLength: 9,
          description: 'The bank account number, without separators or whitespace.',
        }),
      ),
      bsbCode: Type.Optional(
        Type.String({
          minLength: 6,
          maxLength: 6,
          description:
            'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**auLocal**', default: 'auLocal' })),
    }),
  ],
  { ref: 'AULocalAccountIdentification' },
)

export type AULocalAccountIdentification = Static<typeof AULocalAccountIdentificationSchema>

export const ActionSchema = Type.Object(
  {
    actionCode: Type.String({
      description: 'The code identifying the action that needs to be completed.',
    }),
    resolved: Type.Boolean({
      description: 'Indicates whether this action has been successfully completed.',
    }),
  },
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const AdditionalBankIdentificationSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'The value of the additional bank identification.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('auBsbCode'),
          Type.Literal('caRoutingNumber'),
          Type.Literal('gbSortCode'),
          Type.Literal('usRoutingNumber'),
        ],
        {
          description:
            'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
        },
      ),
    ),
  },
  { ref: 'AdditionalBankIdentification' },
)

export type AdditionalBankIdentification = Static<typeof AdditionalBankIdentificationSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const BRLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'The bank account number, without separators or whitespace.',
        }),
      ),
      bankCode: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 3,
          description: 'The 3-digit bank code, with leading zeros.',
        }),
      ),
      branchNumber: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 4,
          description: 'The bank account branch number, without separators or whitespace.',
        }),
      ),
      ispb: Type.Optional(
        Type.String({
          minLength: 8,
          maxLength: 8,
          description: 'The 8-digit ISPB, with leading zeros.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**brLocal**', default: 'brLocal' })),
    }),
  ],
  { ref: 'BRLocalAccountIdentification' },
)

export type BRLocalAccountIdentification = Static<typeof BRLocalAccountIdentificationSchema>

export const BalanceSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    fee: Type.Integer({ description: 'The amount of the grant fee.' }),
    principal: Type.Integer({
      description: 'The grant amount that is paid out to the user for business financing.',
    }),
    total: Type.Integer({
      description:
        'The total amount of the grant that the user must repay. It is the sum of the fee amount and the principal amount.',
    }),
  },
  { ref: 'Balance' },
)

export type Balance = Static<typeof BalanceSchema>

export const CALocalBankAccountTypeSchema = Type.Union(
  [Type.Literal('checking'), Type.Literal('savings')],
  { ref: 'CALocalBankAccountType' },
)

export type CALocalBankAccountType = Static<typeof CALocalBankAccountTypeSchema>

export const CALocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 5,
          maxLength: 12,
          description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
        }),
      ),
      accountType: Type.Optional(
        Type.Intersect([CALocalBankAccountTypeSchema], { default: 'checking' }),
      ),
      institutionNumber: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 3,
          description: 'The 3-digit institution number, without separators or whitespace.',
        }),
      ),
      transitNumber: Type.Optional(
        Type.String({
          minLength: 5,
          maxLength: 5,
          description: 'The 5-digit transit number, without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**caLocal**', default: 'caLocal' })),
    }),
  ],
  { ref: 'CALocalAccountIdentification' },
)

export type CALocalAccountIdentification = Static<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 2,
          maxLength: 17,
          description:
            'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
        }),
      ),
      bankCode: Type.Optional(
        Type.String({
          minLength: 4,
          maxLength: 4,
          description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**czLocal**', default: 'czLocal' })),
    }),
  ],
  { ref: 'CZLocalAccountIdentification' },
)

export type CZLocalAccountIdentification = Static<typeof CZLocalAccountIdentificationSchema>

export const CalculateGrantOfferRequestSchema = Type.Object(
  { amount: AmountSchema },
  { ref: 'CalculateGrantOfferRequest' },
)

export type CalculateGrantOfferRequest = Static<typeof CalculateGrantOfferRequestSchema>

export const GrantOfferFeeSchema = Type.Object(
  {
    amount: AmountSchema,
    aprBasisPoints: Type.Optional(
      Type.Integer({
        description:
          'Annual Percentage Rate (APR) of the offer. The percentage is expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
      }),
    ),
  },
  { ref: 'GrantOfferFee' },
)

export type GrantOfferFee = Static<typeof GrantOfferFeeSchema>

export const RepaymentTermSchema = Type.Object(
  {
    estimatedDays: Type.Integer({
      description: 'The estimated duration of the repayment term, in days.',
    }),
    maximumDays: Type.Optional(
      Type.Integer({
        description:
          'The maximum duration of the repayment term, in days. Only applies when `contractType` is **loan**.',
      }),
    ),
  },
  { ref: 'RepaymentTerm' },
)

export type RepaymentTerm = Static<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = Type.Object(
  { amount: AmountSchema },
  { ref: 'ThresholdRepayment' },
)

export type ThresholdRepayment = Static<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = Type.Object(
  {
    basisPoints: Type.Integer({
      description:
        "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
    }),
    term: Type.Optional(RepaymentTermSchema),
    threshold: Type.Optional(ThresholdRepaymentSchema),
  },
  { ref: 'Repayment' },
)

export type Repayment = Static<typeof RepaymentSchema>

export const CalculatedGrantOfferSchema = Type.Object(
  {
    accountHolderId: Type.String({
      description: 'The unique identifier of the account holder that the dynamic offer is for.',
    }),
    amount: AmountSchema,
    contractType: Type.Union([Type.Literal('cashAdvance'), Type.Literal('loan')], {
      description:
        'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The expiration date and time of the offer validity period.',
    }),
    fee: GrantOfferFeeSchema,
    repayment: RepaymentSchema,
    startsAt: Type.String({
      format: 'date-time',
      description: 'The starting date and time of the offer validity period.',
    }),
  },
  { ref: 'CalculatedGrantOffer' },
)

export type CalculatedGrantOffer = Static<typeof CalculatedGrantOfferSchema>

export const CreateGrantOfferRequestSchema = Type.Object(
  { amount: AmountSchema },
  { ref: 'CreateGrantOfferRequest' },
)

export type CreateGrantOfferRequest = Static<typeof CreateGrantOfferRequestSchema>

export const DKLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 4,
          maxLength: 10,
          description:
            'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
        }),
      ),
      bankCode: Type.Optional(
        Type.String({
          minLength: 4,
          maxLength: 4,
          description:
            'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**dkLocal**', default: 'dkLocal' })),
    }),
  ],
  { ref: 'DKLocalAccountIdentification' },
)

export type DKLocalAccountIdentification = Static<typeof DKLocalAccountIdentificationSchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const FeeSchema = Type.Object({ amount: AmountSchema }, { ref: 'Fee' })

export type Fee = Static<typeof FeeSchema>

export const FundsCollectionTypeSchema = Type.Union(
  [Type.Literal('UnscheduledRepayment'), Type.Literal('Revocation')],
  { ref: 'FundsCollectionType' },
)

export type FundsCollectionType = Static<typeof FundsCollectionTypeSchema>

export const FundsCollectionSchema = Type.Object(
  {
    accountIdentification: Type.Optional(BankAccountIdentificationSchema),
    fundsCollectionType: Type.Optional(FundsCollectionTypeSchema),
  },
  { ref: 'FundsCollection' },
)

export type FundsCollection = Static<typeof FundsCollectionSchema>

export const DisbursementRepaymentSchema = Type.Object(
  {
    basisPoints: Type.Integer({
      minimum: 0,
      maximum: 10000,
      description:
        "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
    }),
    updateDescription: Type.String({ minLength: 1, maxLength: 240, deprecated: true }),
  },
  { ref: 'DisbursementRepayment' },
)

export type DisbursementRepayment = Static<typeof DisbursementRepaymentSchema>

export const DisbursementSchema = Type.Object(
  {
    accountHolderId: Type.String({
      description: 'The unique identifier of the account holder that received the disbursement.',
    }),
    amount: AmountSchema,
    balanceAccountId: Type.String({
      description: 'The unique identifier of the balance account that received the disbursement.',
    }),
    balances: BalanceSchema,
    fee: FeeSchema,
    fundsCollections: Type.Optional(
      Type.Array(FundsCollectionSchema, {
        description:
          'Contains information about the accounts that Adyen uses to collect funds related to repayments.',
      }),
    ),
    grantId: Type.String({
      description: 'The unique identifier of the grant related to the disbursement.',
    }),
    id: Type.String({ description: 'The unique identifier of the disbursement.' }),
    repayment: DisbursementRepaymentSchema,
  },
  { ref: 'Disbursement' },
)

export type Disbursement = Static<typeof DisbursementSchema>

export const DisbursementRepaymentInfoUpdateSchema = Type.Object(
  {
    basisPoints: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description:
          "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
      }),
    ),
    updateDescription: Type.Optional(
      Type.String({ minLength: 0, maxLength: 240, deprecated: true }),
    ),
  },
  { ref: 'DisbursementRepaymentInfoUpdate' },
)

export type DisbursementRepaymentInfoUpdate = Static<typeof DisbursementRepaymentInfoUpdateSchema>

export const DisbursementInfoUpdateSchema = Type.Object(
  { repayment: Type.Optional(DisbursementRepaymentInfoUpdateSchema) },
  { ref: 'DisbursementInfoUpdate' },
)

export type DisbursementInfoUpdate = Static<typeof DisbursementInfoUpdateSchema>

export const DisbursementsSchema = Type.Object(
  {
    disbursements: Type.Array(DisbursementSchema, {
      description: 'Contains a list of all disbursements related to the specified grant.',
    }),
  },
  { ref: 'Disbursements' },
)

export type Disbursements = Static<typeof DisbursementsSchema>

export const FinancingTypeSchema = Type.Union(
  [Type.Literal('hardwareFinancing'), Type.Literal('businessFinancing')],
  { ref: 'FinancingType' },
)

export type FinancingType = Static<typeof FinancingTypeSchema>

export const DynamicOfferRepaymentSchema = Type.Object(
  { term: RepaymentTermSchema },
  { ref: 'DynamicOfferRepayment' },
)

export type DynamicOfferRepayment = Static<typeof DynamicOfferRepaymentSchema>

export const DynamicOfferSchema = Type.Object(
  {
    accountHolderId: Type.String({
      description: 'The unique identifier of the account holder that the dynamic offer is for.',
    }),
    contractType: Type.Union([Type.Literal('cashAdvance'), Type.Literal('loan')], {
      description:
        'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The expiration date and time of the offer validity period.',
    }),
    financingType: FinancingTypeSchema,
    id: Type.String({ description: 'The unique identifier of the dynamic offer.' }),
    maximumAmount: AmountSchema,
    minimumAmount: AmountSchema,
    repayment: DynamicOfferRepaymentSchema,
    startsAt: Type.String({
      format: 'date-time',
      description: 'The starting date and time of the offer validity period.',
    }),
  },
  { ref: 'DynamicOffer' },
)

export type DynamicOffer = Static<typeof DynamicOfferSchema>

export const GetDynamicOffersResponseSchema = Type.Object(
  {
    dynamicOffers: Type.Array(DynamicOfferSchema, {
      description: 'Contains a list of available dynamic offers for the specified account holder.',
    }),
  },
  { ref: 'GetDynamicOffersResponse' },
)

export type GetDynamicOffersResponse = Static<typeof GetDynamicOffersResponseSchema>

export const GrantCounterpartySchema = Type.Object(
  {
    accountHolderId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the account holder that receives the grant.',
      }),
    ),
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
      }),
    ),
  },
  { ref: 'GrantCounterparty' },
)

export type GrantCounterparty = Static<typeof GrantCounterpartySchema>

export const StatusSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(ActionSchema, {
        description: 'A list of actions that need to be completed to proceed with the grant. ',
      }),
    ),
    code: Type.Union(
      [
        Type.Literal('Pending'),
        Type.Literal('Active'),
        Type.Literal('Repaid'),
        Type.Literal('WrittenOff'),
        Type.Literal('Failed'),
        Type.Literal('Revoked'),
        Type.Literal('Requested'),
        Type.Literal('Reviewing'),
        Type.Literal('Approved'),
        Type.Literal('Rejected'),
        Type.Literal('Cancelled'),
      ],
      {
        description:
          'The code for the status of the grant. Possible values:\n- **Pending**\n- **Active**\n- **Repaid**\n- **WrittenOff**\n- **Failed**\n- **Revoked**\n- **Requested**\n- **Reviewing**\n- **Approved**\n- **Rejected**\n- **Cancelled**',
      },
    ),
  },
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const GrantSchema = Type.Object(
  {
    balances: BalanceSchema,
    counterparty: Type.Optional(GrantCounterpartySchema),
    grantAccountId: Type.String({
      description: 'The unique identifier of the grant account that tracks this grant.',
    }),
    grantOfferId: Type.String({
      description:
        'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
    }),
    id: Type.String({ description: 'The unique identifier of the grant reference.' }),
    status: StatusSchema,
  },
  { ref: 'Grant' },
)

export type Grant = Static<typeof GrantSchema>

export const GrantLimitSchema = Type.Object(
  { amount: Type.Optional(AmountSchema) },
  { ref: 'GrantLimit' },
)

export type GrantLimit = Static<typeof GrantLimitSchema>

export const GrantAccountSchema = Type.Object(
  {
    balances: Type.Optional(
      Type.Array(BalanceSchema, {
        description:
          'Contains the sum of the balances of all grants tracked by this grant account. The balances are separated by currency.',
      }),
    ),
    fundingBalanceAccountId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the balance account used to fund the grant.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the grant account.' })),
    limits: Type.Optional(
      Type.Array(GrantLimitSchema, {
        description: 'Contains the maximum amount of funds that you can disburse for grants.',
      }),
    ),
  },
  { ref: 'GrantAccount' },
)

export type GrantAccount = Static<typeof GrantAccountSchema>

export const GrantInfoCounterpartySchema = Type.Object(
  {
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
      }),
    ),
  },
  { ref: 'GrantInfoCounterparty' },
)

export type GrantInfoCounterparty = Static<typeof GrantInfoCounterpartySchema>

export const GrantInfoSchema = Type.Object(
  {
    counterparty: Type.Optional(GrantInfoCounterpartySchema),
    grantAccountId: Type.String({
      description: 'The unique identifier of the grant account that tracks this grant.',
    }),
    grantOfferId: Type.String({
      description:
        'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
    }),
  },
  { ref: 'GrantInfo' },
)

export type GrantInfo = Static<typeof GrantInfoSchema>

export const GrantOfferSchema = Type.Object(
  {
    accountHolderId: Type.String({
      description: 'The unique identifier of the account holder to which the grant is offered.',
    }),
    amount: Type.Optional(AmountSchema),
    contractType: Type.Optional(
      Type.Union([Type.Literal('cashAdvance'), Type.Literal('loan')], {
        description:
          'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expiration date and time of the offer validity period.',
      }),
    ),
    fee: Type.Optional(GrantOfferFeeSchema),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the offer.' })),
    repayment: Type.Optional(RepaymentSchema),
    startsAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The starting date and time of the offer validity period.',
      }),
    ),
  },
  { ref: 'GrantOffer' },
)

export type GrantOffer = Static<typeof GrantOfferSchema>

export const GrantOffersSchema = Type.Object(
  {
    grantOffers: Type.Array(GrantOfferSchema, {
      description: 'Contains a list of available offers for the specified account holder.',
    }),
  },
  { ref: 'GrantOffers' },
)

export type GrantOffers = Static<typeof GrantOffersSchema>

export const GrantsSchema = Type.Object(
  {
    grants: Type.Array(GrantSchema, {
      description: 'Contains a list of the grants that the account holder has received.',
    }),
  },
  { ref: 'Grants' },
)

export type Grants = Static<typeof GrantsSchema>

export const HKLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 9,
          maxLength: 17,
          description:
            'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
        }),
      ),
      clearingCode: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 3,
          description: 'The 3-digit clearing code, without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**hkLocal**', default: 'hkLocal' })),
    }),
  ],
  { ref: 'HKLocalAccountIdentification' },
)

export type HKLocalAccountIdentification = Static<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 24,
          maxLength: 24,
          description: 'The 24-digit bank account number, without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**huLocal**', default: 'huLocal' })),
    }),
  ],
  { ref: 'HULocalAccountIdentification' },
)

export type HULocalAccountIdentification = Static<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      bic: Type.Optional(
        Type.String({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
      ),
      iban: Type.Optional(
        Type.String({
          description:
            'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**iban**', default: 'iban' })),
    }),
  ],
  { ref: 'IbanAccountIdentification' },
)

export type IbanAccountIdentification = Static<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 11,
          maxLength: 11,
          description: 'The 11-digit bank account number, without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**noLocal**', default: 'noLocal' })),
    }),
  ],
  { ref: 'NOLocalAccountIdentification' },
)

export type NOLocalAccountIdentification = Static<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 15,
          maxLength: 16,
          description:
            'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**nzLocal**', default: 'nzLocal' })),
    }),
  ],
  { ref: 'NZLocalAccountIdentification' },
)

export type NZLocalAccountIdentification = Static<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          maxLength: 34,
          description:
            'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
        }),
      ),
      additionalBankIdentification: Type.Optional(AdditionalBankIdentificationSchema),
      bic: Type.Optional(
        Type.String({
          minLength: 8,
          maxLength: 11,
          description: "The bank's 8- or 11-character BIC or SWIFT code.",
        }),
      ),
      type: Type.Optional(
        Type.String({ description: '**numberAndBic**', default: 'numberAndBic' }),
      ),
    }),
  ],
  { ref: 'NumberAndBicAccountIdentification' },
)

export type NumberAndBicAccountIdentification = Static<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 26,
          maxLength: 26,
          description:
            'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**plLocal**', default: 'plLocal' })),
    }),
  ],
  { ref: 'PLLocalAccountIdentification' },
)

export type PLLocalAccountIdentification = Static<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 7,
          maxLength: 10,
          description:
            'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
        }),
      ),
      clearingNumber: Type.Optional(
        Type.String({
          minLength: 4,
          maxLength: 5,
          description:
            'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**seLocal**', default: 'seLocal' })),
    }),
  ],
  { ref: 'SELocalAccountIdentification' },
)

export type SELocalAccountIdentification = Static<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 4,
          maxLength: 19,
          description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
        }),
      ),
      bic: Type.Optional(
        Type.String({
          minLength: 8,
          maxLength: 11,
          description: "The bank's 8- or 11-character BIC or SWIFT code.",
        }),
      ),
      type: Type.Optional(Type.String({ description: '**sgLocal**', default: 'sgLocal' })),
    }),
  ],
  { ref: 'SGLocalAccountIdentification' },
)

export type SGLocalAccountIdentification = Static<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 8,
          maxLength: 8,
          description: 'The 8-digit bank account number, without separators or whitespace.',
        }),
      ),
      sortCode: Type.Optional(
        Type.String({
          minLength: 6,
          maxLength: 6,
          description:
            'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**ukLocal**', default: 'ukLocal' })),
    }),
  ],
  { ref: 'UKLocalAccountIdentification' },
)

export type UKLocalAccountIdentification = Static<typeof UKLocalAccountIdentificationSchema>

export const USLocalBankAccountTypeSchema = Type.Union(
  [Type.Literal('checking'), Type.Literal('savings')],
  { ref: 'USLocalBankAccountType' },
)

export type USLocalBankAccountType = Static<typeof USLocalBankAccountTypeSchema>

export const USLocalAccountIdentificationSchema = Type.Intersect(
  [
    BankAccountIdentificationSchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          minLength: 2,
          maxLength: 18,
          description: 'The bank account number, without separators or whitespace.',
        }),
      ),
      accountType: Type.Optional(
        Type.Intersect([USLocalBankAccountTypeSchema], { default: 'checking' }),
      ),
      routingNumber: Type.Optional(
        Type.String({
          minLength: 9,
          maxLength: 9,
          description:
            'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
        }),
      ),
      type: Type.Optional(Type.String({ description: '**usLocal**', default: 'usLocal' })),
    }),
  ],
  { ref: 'USLocalAccountIdentification' },
)

export type USLocalAccountIdentification = Static<typeof USLocalAccountIdentificationSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
