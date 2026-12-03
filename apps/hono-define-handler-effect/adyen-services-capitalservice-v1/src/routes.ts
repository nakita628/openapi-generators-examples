import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BankAccountIdentificationSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of account, which depends on the country of the account and the currency of the transfer.',
    }),
  ),
})

export type BankAccountIdentification = Schema.Schema.Type<typeof BankAccountIdentificationSchema>

export const AULocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 5, {
          expected: 'a string of at least 5 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    ),
    bsbCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ).annotate({
        description:
          'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('auLocal'))).annotate({
      description: '**auLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AULocalAccountIdentification = Schema.Schema.Type<
  typeof AULocalAccountIdentificationSchema
>

export const ActionSchema = Schema.Struct({
  actionCode: Schema.String.annotate({
    description: 'The code identifying the action that needs to be completed.',
  }),
  resolved: Schema.Boolean.annotate({
    description: 'Indicates whether this action has been successfully completed.',
  }),
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const AdditionalBankIdentificationSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the additional bank identification.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']).annotate({
      description:
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
    }),
  ),
})

export type AdditionalBankIdentification = Schema.Schema.Type<
  typeof AdditionalBankIdentificationSchema
>

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const BRLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    ),
    bankCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).annotate({ description: 'The 3-digit bank code, with leading zeros.' }),
    ),
    branchNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ).annotate({
        description: 'The bank account branch number, without separators or whitespace.',
      }),
    ),
    ispb: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ).annotate({ description: 'The 8-digit ISPB, with leading zeros.' }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('brLocal'))).annotate({
      description: '**brLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BRLocalAccountIdentification = Schema.Schema.Type<
  typeof BRLocalAccountIdentificationSchema
>

export const BalanceSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  fee: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The amount of the grant fee.' }),
  principal: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The grant amount that is paid out to the user for business financing.',
    }),
  total: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The total amount of the grant that the user must repay. It is the sum of the fee amount and the principal amount.',
    }),
})

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const CALocalBankAccountTypeSchema = Schema.Literals(['checking', 'savings'])

export type CALocalBankAccountType = Schema.Schema.Type<typeof CALocalBankAccountTypeSchema>

export const CALocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 5, {
          expected: 'a string of at least 5 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
      }),
    ),
    accountType: CALocalBankAccountTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('checking')),
    ).annotate({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    }),
    institutionNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).annotate({
        description: 'The 3-digit institution number, without separators or whitespace.',
      }),
    ),
    transitNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 5, {
          expected: 'a string of 5 characters',
        }),
      ).annotate({ description: 'The 5-digit transit number, without separators or whitespace.' }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('caLocal'))).annotate({
      description: '**caLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CALocalAccountIdentification = Schema.Schema.Type<
  typeof CALocalAccountIdentificationSchema
>

export const CZLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 17, {
          expected: 'a string of at most 17 characters',
        }),
      ).annotate({
        description:
          'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
      }),
    ),
    bankCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({
        description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('czLocal'))).annotate({
      description: '**czLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CZLocalAccountIdentification = Schema.Schema.Type<
  typeof CZLocalAccountIdentificationSchema
>

export const CalculateGrantOfferRequestSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description:
      'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
  }),
})

export type CalculateGrantOfferRequest = Schema.Schema.Type<typeof CalculateGrantOfferRequestSchema>

export const GrantOfferFeeSchema = Schema.Struct({
  amount: AmountSchema.annotate({ description: 'Contains the amount of the offer fee.' }),
  aprBasisPoints: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Annual Percentage Rate (APR) of the offer. The percentage is expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    }),
  ),
})

export type GrantOfferFee = Schema.Schema.Type<typeof GrantOfferFeeSchema>

export const RepaymentTermSchema = Schema.Struct({
  estimatedDays: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The estimated duration of the repayment term, in days.',
  }),
  maximumDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum duration of the repayment term, in days. Only applies when `contractType` is **loan**.',
    }),
  ),
})

export type RepaymentTerm = Schema.Schema.Type<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description: 'The minimum threshold amount that your user must repay on every 30-day period.',
  }),
})

export type ThresholdRepayment = Schema.Schema.Type<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = Schema.Struct({
  basisPoints: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
  }),
  term: Schema.optionalKey(
    RepaymentTermSchema.annotate({
      description:
        'Contains information about the time period in which your user must repay the total amount of the grant.',
    }),
  ),
  threshold: Schema.optionalKey(
    ThresholdRepaymentSchema.annotate({
      description:
        'Contains the minimum threshold amount that your user must repay every 30-day period.',
    }),
  ),
})

export type Repayment = Schema.Schema.Type<typeof RepaymentSchema>

export const CalculatedGrantOfferSchema = Schema.Struct({
  accountHolderId: Schema.String.annotate({
    description: 'The unique identifier of the account holder that the dynamic offer is for.',
  }),
  amount: AmountSchema.annotate({
    description: 'The financing amount that would be paid out to your user.',
  }),
  contractType: Schema.Literals(['cashAdvance', 'loan']).annotate({
    description:
      'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The expiration date and time of the offer validity period.' }),
  fee: GrantOfferFeeSchema.annotate({
    description: 'Contains information about the fee that your user would pay for the grant.',
  }),
  repayment: RepaymentSchema.annotate({
    description: 'Contains information about the repayment configuration of the grant.',
  }),
  startsAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The starting date and time of the offer validity period.' }),
})

export type CalculatedGrantOffer = Schema.Schema.Type<typeof CalculatedGrantOfferSchema>

export const CreateGrantOfferRequestSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description:
      'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
  }),
})

export type CreateGrantOfferRequest = Schema.Schema.Type<typeof CreateGrantOfferRequestSchema>

export const DKLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({
        description:
          'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
      }),
    ),
    bankCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({
        description:
          'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dkLocal'))).annotate({
      description: '**dkLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DKLocalAccountIdentification = Schema.Schema.Type<
  typeof DKLocalAccountIdentificationSchema
>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const FeeSchema = Schema.Struct({
  amount: AmountSchema.annotate({ description: 'Contains the amount of the grant fee.' }),
})

export type Fee = Schema.Schema.Type<typeof FeeSchema>

export const FundsCollectionTypeSchema = Schema.Literals(['UnscheduledRepayment', 'Revocation'])

export type FundsCollectionType = Schema.Schema.Type<typeof FundsCollectionTypeSchema>

export const FundsCollectionSchema = Schema.Struct({
  accountIdentification: Schema.optionalKey(
    BankAccountIdentificationSchema.annotate({
      description:
        'Contains the identification information of the account to which you can transfer funds related to repayments.',
    }),
  ),
  fundsCollectionType: Schema.optionalKey(
    FundsCollectionTypeSchema.annotate({
      description:
        'The type of funds collection.\n\nPossible values: **UnscheduledRepayment**, **Revocation**.',
    }),
  ),
})

export type FundsCollection = Schema.Schema.Type<typeof FundsCollectionSchema>

export const DisbursementRepaymentSchema = Schema.Struct({
  basisPoints: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10000),
  ).annotate({
    description:
      "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
  }),
  updateDescription: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 240, {
      expected: 'a string of at most 240 characters',
    }),
  ).annotate({ jsonSchemaDeprecated: true }),
})

export type DisbursementRepayment = Schema.Schema.Type<typeof DisbursementRepaymentSchema>

export const DisbursementSchema = Schema.Struct({
  accountHolderId: Schema.String.annotate({
    description: 'The unique identifier of the account holder that received the disbursement.',
  }),
  amount: AmountSchema.annotate({
    description: 'Contains information about the amount of the disbursement.',
  }),
  balanceAccountId: Schema.String.annotate({
    description: 'The unique identifier of the balance account that received the disbursement.',
  }),
  balances: BalanceSchema.annotate({
    description: 'Contains information about the balances of the disbursement.',
  }),
  fee: FeeSchema.annotate({
    description: 'Contains information about the fee that your user must pay for the disbursement.',
  }),
  fundsCollections: Schema.optionalKey(
    Schema.Array(FundsCollectionSchema).annotate({
      description:
        'Contains information about the accounts that Adyen uses to collect funds related to repayments.',
    }),
  ),
  grantId: Schema.String.annotate({
    description: 'The unique identifier of the grant related to the disbursement.',
  }),
  id: Schema.String.annotate({ description: 'The unique identifier of the disbursement.' }),
  repayment: DisbursementRepaymentSchema.annotate({
    description:
      'Contains information about the basis points configured for repaying the disbursement.',
  }),
})

export type Disbursement = Schema.Schema.Type<typeof DisbursementSchema>

export const DisbursementRepaymentInfoUpdateSchema = Schema.Struct({
  basisPoints: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({
      description:
        "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
    }),
  ),
  updateDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 240, {
        expected: 'a string of at most 240 characters',
      }),
    ).annotate({ jsonSchemaDeprecated: true }),
  ),
})

export type DisbursementRepaymentInfoUpdate = Schema.Schema.Type<
  typeof DisbursementRepaymentInfoUpdateSchema
>

export const DisbursementInfoUpdateSchema = Schema.Struct({
  repayment: Schema.optionalKey(
    DisbursementRepaymentInfoUpdateSchema.annotate({
      description:
        'Contains information about the basis points configured for repaying the disbursement.',
    }),
  ),
})

export type DisbursementInfoUpdate = Schema.Schema.Type<typeof DisbursementInfoUpdateSchema>

export const DisbursementsSchema = Schema.Struct({
  disbursements: Schema.Array(DisbursementSchema).annotate({
    description: 'Contains a list of all disbursements related to the specified grant.',
  }),
})

export type Disbursements = Schema.Schema.Type<typeof DisbursementsSchema>

export const FinancingTypeSchema = Schema.Literals(['hardwareFinancing', 'businessFinancing'])

export type FinancingType = Schema.Schema.Type<typeof FinancingTypeSchema>

export const DynamicOfferRepaymentSchema = Schema.Struct({
  term: RepaymentTermSchema.annotate({
    description:
      'Contains information about the time period in which your user must repay the total amount of the grant.',
  }),
})

export type DynamicOfferRepayment = Schema.Schema.Type<typeof DynamicOfferRepaymentSchema>

export const DynamicOfferSchema = Schema.Struct({
  accountHolderId: Schema.String.annotate({
    description: 'The unique identifier of the account holder that the dynamic offer is for.',
  }),
  contractType: Schema.Literals(['cashAdvance', 'loan']).annotate({
    description:
      'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The expiration date and time of the offer validity period.' }),
  financingType: FinancingTypeSchema.annotate({
    description:
      'The type of financing that the offer is for.\n\nPossible values: **businessFinancing**.',
  }),
  id: Schema.String.annotate({ description: 'The unique identifier of the dynamic offer.' }),
  maximumAmount: AmountSchema.annotate({
    description: 'The maximum financing amount available to the account holder under this offer.',
  }),
  minimumAmount: AmountSchema.annotate({
    description: 'The minimum financing amount available to the account holder under this offer.',
  }),
  repayment: DynamicOfferRepaymentSchema.annotate({
    description: 'Contains information about the repayment configuration of the grant.',
  }),
  startsAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The starting date and time of the offer validity period.' }),
})

export type DynamicOffer = Schema.Schema.Type<typeof DynamicOfferSchema>

export const GetDynamicOffersResponseSchema = Schema.Struct({
  dynamicOffers: Schema.Array(DynamicOfferSchema).annotate({
    description: 'Contains a list of available dynamic offers for the specified account holder.',
  }),
})

export type GetDynamicOffersResponse = Schema.Schema.Type<typeof GetDynamicOffersResponseSchema>

export const GrantCounterpartySchema = Schema.Struct({
  accountHolderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the account holder that receives the grant.',
    }),
  ),
  balanceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
    }),
  ),
  transferInstrumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
    }),
  ),
})

export type GrantCounterparty = Schema.Schema.Type<typeof GrantCounterpartySchema>

export const StatusSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(ActionSchema).annotate({
      description: 'A list of actions that need to be completed to proceed with the grant. ',
    }),
  ),
  code: Schema.Literals([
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
  ]).annotate({
    description:
      'The code for the status of the grant. Possible values:\n- **Pending**\n- **Active**\n- **Repaid**\n- **WrittenOff**\n- **Failed**\n- **Revoked**\n- **Requested**\n- **Reviewing**\n- **Approved**\n- **Rejected**\n- **Cancelled**',
  }),
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const GrantSchema = Schema.Struct({
  balances: BalanceSchema.annotate({
    description: 'Contains information about the balances of the grant.',
  }),
  counterparty: Schema.optionalKey(
    GrantCounterpartySchema.annotate({
      description: 'Contains the details of the party that receives the grant.',
    }),
  ),
  grantAccountId: Schema.String.annotate({
    description: 'The unique identifier of the grant account that tracks this grant.',
  }),
  grantOfferId: Schema.String.annotate({
    description:
      'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
  }),
  id: Schema.String.annotate({ description: 'The unique identifier of the grant reference.' }),
  status: StatusSchema.annotate({ description: 'Contains the status of the grant.' }),
})

export type Grant = Schema.Schema.Type<typeof GrantSchema>

export const GrantLimitSchema = Schema.Struct({
  amount: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The limit amount of the grant account.' }),
  ),
})

export type GrantLimit = Schema.Schema.Type<typeof GrantLimitSchema>

export const GrantAccountSchema = Schema.Struct({
  balances: Schema.optionalKey(
    Schema.Array(BalanceSchema).annotate({
      description:
        'Contains the sum of the balances of all grants tracked by this grant account. The balances are separated by currency.',
    }),
  ),
  fundingBalanceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the balance account used to fund the grant.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the grant account.' }),
  ),
  limits: Schema.optionalKey(
    Schema.Array(GrantLimitSchema).annotate({
      description: 'Contains the maximum amount of funds that you can disburse for grants.',
    }),
  ),
})

export type GrantAccount = Schema.Schema.Type<typeof GrantAccountSchema>

export const GrantInfoCounterpartySchema = Schema.Struct({
  balanceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
    }),
  ),
  transferInstrumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
    }),
  ),
})

export type GrantInfoCounterparty = Schema.Schema.Type<typeof GrantInfoCounterpartySchema>

export const GrantInfoSchema = Schema.Struct({
  counterparty: Schema.optionalKey(
    GrantInfoCounterpartySchema.annotate({
      description: 'Contains the details of the party that receives the grant.',
    }),
  ),
  grantAccountId: Schema.String.annotate({
    description: 'The unique identifier of the grant account that tracks this grant.',
  }),
  grantOfferId: Schema.String.annotate({
    description:
      'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
  }),
})

export type GrantInfo = Schema.Schema.Type<typeof GrantInfoSchema>

export const GrantOfferSchema = Schema.Struct({
  accountHolderId: Schema.String.annotate({
    description: 'The unique identifier of the account holder to which the grant is offered.',
  }),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount that would be paid out to the user for business financing.',
    }),
  ),
  contractType: Schema.optionalKey(
    Schema.Literals(['cashAdvance', 'loan']).annotate({
      description:
        'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The expiration date and time of the offer validity period.' }),
  ),
  fee: Schema.optionalKey(
    GrantOfferFeeSchema.annotate({
      description: 'Contains information about the fee that your user would pay for the grant.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the offer.' }),
  ),
  repayment: Schema.optionalKey(
    RepaymentSchema.annotate({
      description: 'Contains information about the repayment configuration of the grant.',
    }),
  ),
  startsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The starting date and time of the offer validity period.' }),
  ),
})

export type GrantOffer = Schema.Schema.Type<typeof GrantOfferSchema>

export const GrantOffersSchema = Schema.Struct({
  grantOffers: Schema.Array(GrantOfferSchema).annotate({
    description: 'Contains a list of available offers for the specified account holder.',
  }),
})

export type GrantOffers = Schema.Schema.Type<typeof GrantOffersSchema>

export const GrantsSchema = Schema.Struct({
  grants: Schema.Array(GrantSchema).annotate({
    description: 'Contains a list of the grants that the account holder has received.',
  }),
})

export type Grants = Schema.Schema.Type<typeof GrantsSchema>

export const HKLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 9, {
          expected: 'a string of at least 9 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 17, {
          expected: 'a string of at most 17 characters',
        }),
      ).annotate({
        description:
          'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
      }),
    ),
    clearingCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).annotate({ description: 'The 3-digit clearing code, without separators or whitespace.' }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('hkLocal'))).annotate({
      description: '**hkLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HKLocalAccountIdentification = Schema.Schema.Type<
  typeof HKLocalAccountIdentificationSchema
>

export const HULocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 24, {
          expected: 'a string of 24 characters',
        }),
      ).annotate({
        description: 'The 24-digit bank account number, without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('huLocal'))).annotate({
      description: '**huLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HULocalAccountIdentification = Schema.Schema.Type<
  typeof HULocalAccountIdentificationSchema
>

export const IbanAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    bic: Schema.optionalKey(
      Schema.String.annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('iban'))).annotate({
      description: '**iban**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type IbanAccountIdentification = Schema.Schema.Type<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 11, {
          expected: 'a string of 11 characters',
        }),
      ).annotate({
        description: 'The 11-digit bank account number, without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('noLocal'))).annotate({
      description: '**noLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NOLocalAccountIdentification = Schema.Schema.Type<
  typeof NOLocalAccountIdentificationSchema
>

export const NZLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 15, {
          expected: 'a string of at least 15 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('nzLocal'))).annotate({
      description: '**nzLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NZLocalAccountIdentification = Schema.Schema.Type<
  typeof NZLocalAccountIdentificationSchema
>

export const NumberAndBicAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 34, {
          expected: 'a string of at most 34 characters',
        }),
      ).annotate({
        description:
          'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
      }),
    ),
    additionalBankIdentification: Schema.optionalKey(
      AdditionalBankIdentificationSchema.annotate({
        description:
          'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
      }),
    ),
    bic: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 11, {
          expected: 'a string of at most 11 characters',
        }),
      ).annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('numberAndBic'))).annotate({
      description: '**numberAndBic**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NumberAndBicAccountIdentification = Schema.Schema.Type<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({
        description:
          'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plLocal'))).annotate({
      description: '**plLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PLLocalAccountIdentification = Schema.Schema.Type<
  typeof PLLocalAccountIdentificationSchema
>

export const SELocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 7, {
          expected: 'a string of at least 7 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({
        description:
          'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
      }),
    ),
    clearingNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 5, {
          expected: 'a string of at most 5 characters',
        }),
      ).annotate({
        description:
          'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seLocal'))).annotate({
      description: '**seLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SELocalAccountIdentification = Schema.Schema.Type<
  typeof SELocalAccountIdentificationSchema
>

export const SGLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 19, {
          expected: 'a string of at most 19 characters',
        }),
      ).annotate({
        description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
      }),
    ),
    bic: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 11, {
          expected: 'a string of at most 11 characters',
        }),
      ).annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sgLocal'))).annotate({
      description: '**sgLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SGLocalAccountIdentification = Schema.Schema.Type<
  typeof SGLocalAccountIdentificationSchema
>

export const UKLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ).annotate({
        description: 'The 8-digit bank account number, without separators or whitespace.',
      }),
    ),
    sortCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ).annotate({
        description:
          'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ukLocal'))).annotate({
      description: '**ukLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UKLocalAccountIdentification = Schema.Schema.Type<
  typeof UKLocalAccountIdentificationSchema
>

export const USLocalBankAccountTypeSchema = Schema.Literals(['checking', 'savings'])

export type USLocalBankAccountType = Schema.Schema.Type<typeof USLocalBankAccountTypeSchema>

export const USLocalAccountIdentificationSchema = (() => {
  const M0 = BankAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 18, {
          expected: 'a string of at most 18 characters',
        }),
      ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    ),
    accountType: USLocalBankAccountTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('checking')),
    ).annotate({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    }),
    routingNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 9, {
          expected: 'a string of 9 characters',
        }),
      ).annotate({
        description:
          'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usLocal'))).annotate({
      description: '**usLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type USLocalAccountIdentification = Schema.Schema.Type<
  typeof USLocalAccountIdentificationSchema
>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getDynamicOffersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountHolderId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      financingType: Schema.optionalKey(FinancingTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDynamicOffersResponseSchema),
})

export const postDynamicOffersIdCalculateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CalculateGrantOfferRequestSchema),
  response: Schema.toStandardSchemaV1(CalculatedGrantOfferSchema),
})

export const postDynamicOffersIdGrantOfferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateGrantOfferRequestSchema),
  response: Schema.toStandardSchemaV1(GrantOfferSchema),
})

export const getGrantAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GrantAccountSchema),
})

export const getGrantOffersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountHolderId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GrantOffersSchema),
})

export const getGrantOffersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GrantOfferSchema),
})

export const getGrantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ counterpartyAccountHolderId: Schema.String })),
  response: Schema.toStandardSchemaV1(GrantsSchema),
})

export const postGrantsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GrantInfoSchema),
  response: Schema.toStandardSchemaV1(GrantSchema),
})

export const getGrantsGrantIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String })),
  response: Schema.toStandardSchemaV1(GrantSchema),
})

export const getGrantsGrantIdDisbursementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String })),
  response: Schema.toStandardSchemaV1(DisbursementsSchema),
})

export const getGrantsGrantIdDisbursementsDisbursementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ grantId: Schema.String, disbursementId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DisbursementSchema),
})

export const patchGrantsGrantIdDisbursementsDisbursementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      grantId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      disbursementId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DisbursementInfoUpdateSchema),
  response: Schema.toStandardSchemaV1(DisbursementSchema),
})
