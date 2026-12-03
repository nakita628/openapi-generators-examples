import { Schema, SchemaTransformation } from 'effect'

export const AccessDTOSchema = Schema.Struct({
  change: Schema.optionalKey(Schema.Boolean),
  delete: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AccessDTO' })

export type AccessDTO = Schema.Schema.Type<typeof AccessDTOSchema>

export const AccessTokenDTOSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AccessTokenDTO' })

export type AccessTokenDTO = Schema.Schema.Type<typeof AccessTokenDTOSchema>

export const AccessTokenRequestDTOSchema = Schema.Struct({
  loginOrEmail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AccessTokenRequestDTO' })

export type AccessTokenRequestDTO = Schema.Schema.Type<typeof AccessTokenRequestDTOSchema>

export const ActionDTOSchema = Schema.Struct({
  header: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ActionDTO' })

export type ActionDTO = Schema.Schema.Type<typeof ActionDTOSchema>

export const ActionStartedDTOSchema = Schema.Struct({
  actionId: Schema.optionalKey(Schema.String),
  resultUrl: Schema.optionalKey(Schema.String),
  statusUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ActionStartedDTO' })

export type ActionStartedDTO = Schema.Schema.Type<typeof ActionStartedDTOSchema>

export const ActiveSubscriptionDTOSchema = Schema.Struct({
  embed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'additional fields which should be embedded in the event',
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'event to which you want to subscribe' }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: "filter expression in the form 'attribute=value'" }),
  ),
  subscriptionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'subscription identifier' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'url that will be invoked by XTRF on event' }),
  ),
}).annotate({ identifier: 'ActiveSubscriptionDTO' })

export type ActiveSubscriptionDTO = Schema.Schema.Type<typeof ActiveSubscriptionDTOSchema>

export const ExternalInfoSchema = Schema.Struct({
  steps: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
}).annotate({ identifier: 'ExternalInfo' })

export type ExternalInfo = Schema.Schema.Type<typeof ExternalInfoSchema>

export const AddJobToProcessDTOSchema = Schema.Struct({
  externalInfo: Schema.optionalKey(ExternalInfoSchema),
  externalProjectId: Schema.optionalKey(Schema.String),
  previousStepNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stepTypeId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddJobToProcessDTO' })

export type AddJobToProcessDTO = Schema.Schema.Type<typeof AddJobToProcessDTOSchema>

export const AddressDTOSchema = Schema.Struct({
  addressLine1: Schema.optionalKey(
    Schema.String.annotate({ description: 'first line of address' }),
  ),
  addressLine2: Schema.optionalKey(
    Schema.String.annotate({ description: 'second line of address' }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'city' })),
  countryId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'country' }),
  ),
  postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'postal code' })),
  provinceId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'province' }),
  ),
  sameAsBillingAddress: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'should billing address be used instead of this one' }),
  ),
}).annotate({ identifier: 'AddressDTO' })

export type AddressDTO = Schema.Schema.Type<typeof AddressDTOSchema>

export const AssignVendorDTOSchema = Schema.Struct({
  recalculateRates: Schema.optionalKey(Schema.Boolean),
  vendorPriceProfileId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'AssignVendorDTO' })

export type AssignVendorDTO = Schema.Schema.Type<typeof AssignVendorDTOSchema>

export const BigDecimalDTOSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'BigDecimalDTO' })

export type BigDecimalDTO = Schema.Schema.Type<typeof BigDecimalDTOSchema>

export const ContentDispositionSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fileName: Schema.optionalKey(Schema.String),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  readDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ContentDisposition' })

export type ContentDisposition = Schema.Schema.Type<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = Schema.Struct({}).annotate({
  identifier: 'MessageBodyWorkers',
})

export type MessageBodyWorkers = Schema.Schema.Type<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = Schema.Struct({
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ParameterizedHeader' })

export type ParameterizedHeader = Schema.Schema.Type<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: readonly string[] }
  mediaType?: {
    parameters?: { [key: string]: string }
    subtype?: string
    type?: string
    wildcardSubtype?: boolean
    wildcardType?: boolean
  }
  messageBodyWorkers?: Schema.Schema.Type<typeof MessageBodyWorkersSchema>
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
  parent?: Schema.Schema.Type<typeof MultiPartSchema>
  providers?: { [key: string]: unknown }
}

export const BodyPartSchema: Schema.Codec<BodyPartType, unknown> = Schema.Struct({
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(Schema.suspend(() => MultiPartSchema)),
  providers: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'BodyPart' })

export type BodyPart = Schema.Schema.Type<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts?: readonly Schema.Schema.Type<typeof BodyPartSchema>[]
  contentDisposition?: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: readonly string[] }
  mediaType?: {
    parameters?: { [key: string]: string }
    subtype?: string
    type?: string
    wildcardSubtype?: boolean
    wildcardType?: boolean
  }
  messageBodyWorkers?: Schema.Schema.Type<typeof MessageBodyWorkersSchema>
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
  parent?: MultiPartType
  providers?: { [key: string]: unknown }
}

export const MultiPartSchema: Schema.Codec<MultiPartType, unknown> = Schema.Struct({
  bodyParts: Schema.optionalKey(Schema.Array(Schema.suspend(() => BodyPartSchema))),
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(Schema.suspend(() => MultiPartSchema)),
  providers: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'MultiPart' })

export type MultiPart = Schema.Schema.Type<typeof MultiPartSchema>

export const CATToolProjectDTOSchema = Schema.Struct({
  projectCreatedInCatToolOrCreationIsQueued: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CATToolProjectDTO' })

export type CATToolProjectDTO = Schema.Schema.Type<typeof CATToolProjectDTOSchema>

export const CalculationUnitDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  canBeUsedInCatAnalysis: Schema.optionalKey(Schema.Boolean),
  catQuantityConversionExpression: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  exchangeRatio: Schema.optionalKey(Schema.Number),
  fileStatsConversionExpression: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  jobTypeIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(Schema.String),
  timeToQuantityConversionExpression: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['TIME', 'VOLUME', 'PERCENT'])),
}).annotate({ identifier: 'CalculationUnitDTO' })

export type CalculationUnitDTO = Schema.Schema.Type<typeof CalculationUnitDTOSchema>

export const CategoriesDTOSchema = Schema.Struct({
  empty: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CategoriesDTO' })

export type CategoriesDTO = Schema.Schema.Type<typeof CategoriesDTOSchema>

export const CategoryDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  supportedClasses: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'PROJECT',
        'QUOTE',
        'QUOTE_TASK',
        'TASK',
        'PROVIDER',
        'CUSTOMER',
        'CUSTOMER_PERSON',
        'PROVIDER_PERSON',
        'FINANCIAL_REPORT',
        'REMINDER',
        'PROVIDER_INVOICE',
        'CUSTOMER_INVOICE',
        'PROJECT_GROUP',
      ]).annotate({ description: 'set of types for which this category can be selected' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'set of types for which this category can be selected' }),
  ),
})
  .annotate({
    description:
      'group of things (ie. customers or projects) similar in some way (ie. VIP customers)',
  })
  .annotate({ identifier: 'CategoryDTO' })

export type CategoryDTO = Schema.Schema.Type<typeof CategoryDTOSchema>

export const ChargeLanguageCombinationDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ChargeLanguageCombinationDTO' })

export type ChargeLanguageCombinationDTO = Schema.Schema.Type<
  typeof ChargeLanguageCombinationDTOSchema
>

export const ChargeDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
}).annotate({ identifier: 'ChargeDTO' })

export type ChargeDTO = Schema.Schema.Type<typeof ChargeDTOSchema>

export const ContactsDTOSchema = Schema.Struct({
  additionalIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  primaryId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  sendBackToId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ContactsDTO' })

export type ContactsDTO = Schema.Schema.Type<typeof ContactsDTOSchema>

export const ResponsiblePersonsDTOSchema = Schema.Struct({
  projectCoordinatorId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  projectManagerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ResponsiblePersonsDTO' })

export type ResponsiblePersonsDTO = Schema.Schema.Type<typeof ResponsiblePersonsDTOSchema>

export const ClassicPeopleDTOSchema = Schema.Struct({
  customerContacts: Schema.optionalKey(ContactsDTOSchema),
  responsiblePersons: Schema.optionalKey(ResponsiblePersonsDTOSchema),
})
  .annotate({ description: 'people' })
  .annotate({ identifier: 'ClassicPeopleDTO' })

export type ClassicPeopleDTO = Schema.Schema.Type<typeof ClassicPeopleDTOSchema>

export const TimeDTOSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'TimeDTO' })

export type TimeDTO = Schema.Schema.Type<typeof TimeDTOSchema>

export const ProjectDatesDTOSchema = Schema.Struct({
  actualDeliveryDate: Schema.optionalKey(TimeDTOSchema),
  actualStartDate: Schema.optionalKey(TimeDTOSchema),
  deadline: Schema.optionalKey(TimeDTOSchema),
  startDate: Schema.optionalKey(TimeDTOSchema),
}).annotate({ identifier: 'ProjectDatesDTO' })

export type ProjectDatesDTO = Schema.Schema.Type<typeof ProjectDatesDTOSchema>

export const TaskFileDTOSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE']).annotate({
      description: 'file category',
    }),
  ),
  content: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'describes files; remember that either url, content or token should be filled',
  })
  .annotate({ identifier: 'TaskFileDTO' })

export type TaskFileDTO = Schema.Schema.Type<typeof TaskFileDTOSchema>

export const InstructionsDTOSchema = Schema.Struct({
  forProvider: Schema.optionalKey(Schema.String),
  fromCustomer: Schema.optionalKey(Schema.String),
  internal: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  paymentNoteForCustomer: Schema.optionalKey(Schema.String),
  paymentNoteForVendor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InstructionsDTO' })

export type InstructionsDTO = Schema.Schema.Type<typeof InstructionsDTOSchema>

export const ClassicProjectCreateDTOSchema = Schema.Struct({
  categoriesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        .annotate({ description: 'list of language categories' }),
    ).annotate({ description: 'list of language categories' }),
  ),
  customerId: Schema.Union([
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
    ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  inputFiles: Schema.optionalKey(
    Schema.Array(TaskFileDTOSchema).annotate({ description: 'input files' }),
  ),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  name: Schema.optionalKey(Schema.String),
  people: Schema.optionalKey(ClassicPeopleDTOSchema),
  serviceId: Schema.Union([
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
    ),
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  specializationId: Schema.Union([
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
    ),
  targetLanguagesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'ClassicProjectCreateDTO' })

export type ClassicProjectCreateDTO = Schema.Schema.Type<typeof ClassicProjectCreateDTOSchema>

export const JsonNodeSchema = Schema.Struct({}).annotate({ identifier: 'JsonNode' })

export type JsonNode = Schema.Schema.Type<typeof JsonNodeSchema>

export const ColumnDTOSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  settings: Schema.optionalKey(JsonNodeSchema),
}).annotate({ identifier: 'ColumnDTO' })

export type ColumnDTO = Schema.Schema.Type<typeof ColumnDTOSchema>

export const CommonLanguageCombinationDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
})
  .annotate({ description: 'language combination (ie. PL -> EN)' })
  .annotate({ identifier: 'CommonLanguageCombinationDTO' })

export type CommonLanguageCombinationDTO = Schema.Schema.Type<
  typeof CommonLanguageCombinationDTOSchema
>

export const CompetenciesDTOSchema = Schema.Struct({
  languageCombinations: Schema.optionalKey(Schema.Array(CommonLanguageCombinationDTOSchema)),
}).annotate({ identifier: 'CompetenciesDTO' })

export type CompetenciesDTO = Schema.Schema.Type<typeof CompetenciesDTOSchema>

export const CustomerContactEmailsDTOSchema = Schema.Struct({
  additional: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'additional e-mails addresses' })).annotate({
      description: 'additional e-mails addresses',
    }),
  ),
  cc: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'e-mails which will be included in the CC list' }),
    ).annotate({ description: 'e-mails which will be included in the CC list' }),
  ),
  primary: Schema.String.annotate({ description: 'primary e-mail' }),
})
  .annotate({ description: 'emails' })
  .annotate({ identifier: 'CustomerContactEmailsDTO' })

export type CustomerContactEmailsDTO = Schema.Schema.Type<typeof CustomerContactEmailsDTOSchema>

export const ContactDTOSchema = Schema.Struct({
  emails: Schema.optionalKey(CustomerContactEmailsDTOSchema),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'fax number' })),
  phones: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "phones' numbers" })).annotate({
      description: "phones' numbers",
    }),
  ),
  sms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'mobile phone for which SMS notifications will be sent (if configured)',
    }),
  ),
  websites: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'websites' })).annotate({
      description: 'websites',
    }),
  ),
}).annotate({ identifier: 'ContactDTO' })

export type ContactDTO = Schema.Schema.Type<typeof ContactDTOSchema>

export const CountryDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'specific symbol or abbreviation' }),
  ),
})
  .annotate({ description: 'distinct entity in political geography (ie. Poland)' })
  .annotate({ identifier: 'CountryDTO' })

export type CountryDTO = Schema.Schema.Type<typeof CountryDTOSchema>

export const CurrencyDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  isoCode: Schema.optionalKey(
    Schema.String.annotate({
      description: '<a href="http://en.wikipedia.org/wiki/ISO_4217">ISO 4217 code</a>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'specific symbol or abbreviation' }),
  ),
})
  .annotate({ description: 'medium of money exchange (ie. euro or dollar)' })
  .annotate({ identifier: 'CurrencyDTO' })

export type CurrencyDTO = Schema.Schema.Type<typeof CurrencyDTOSchema>

export const CurrencyHistoryDTOSchema = Schema.Struct({
  dateFrom: Schema.optionalKey(TimeDTOSchema),
  exchangeRate: Schema.optionalKey(Schema.String),
  lastModification: Schema.optionalKey(TimeDTOSchema),
  originDetails: Schema.optionalKey(Schema.String),
  publicationDate: Schema.optionalKey(TimeDTOSchema),
}).annotate({ identifier: 'CurrencyHistoryDTO' })

export type CurrencyHistoryDTO = Schema.Schema.Type<typeof CurrencyHistoryDTOSchema>

export const CustomFieldDTOSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
      'TEXT',
      'DATE',
      'DATE_AND_TIME',
      'NUMBER',
      'CHECKBOX',
      'SELECTION',
      'MULTI_SELECTION',
    ]),
  ),
  value: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'CustomFieldDTO' })

export type CustomFieldDTO = Schema.Schema.Type<typeof CustomFieldDTOSchema>

export const CustomFieldsDTOSchema = Schema.Struct({
  customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CustomFieldsDTO' })

export type CustomFieldsDTO = Schema.Schema.Type<typeof CustomFieldsDTOSchema>

export const CustomerTaxNoDTOSchema = Schema.Struct({
  number: Schema.optionalKey(Schema.String.annotate({ description: 'tax number' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'type (ie. NIP, VAT Reg No, P.IVA) or empty value if unknown',
    }),
  ),
}).annotate({ identifier: 'CustomerTaxNoDTO' })

export type CustomerTaxNoDTO = Schema.Schema.Type<typeof CustomerTaxNoDTOSchema>

export const CustomerAccountingDTOSchema = Schema.Struct({
  taxNumbers: Schema.optionalKey(Schema.Array(CustomerTaxNoDTOSchema)),
}).annotate({ identifier: 'CustomerAccountingDTO' })

export type CustomerAccountingDTO = Schema.Schema.Type<typeof CustomerAccountingDTOSchema>

export const PersonContactEmailsDTOSchema = Schema.Struct({
  additional: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'additional e-mails addresses' })).annotate({
      description: 'additional e-mails addresses',
    }),
  ),
  primary: Schema.String.annotate({ description: 'primary e-mail' }),
})
  .annotate({ description: 'emails' })
  .annotate({ identifier: 'PersonContactEmailsDTO' })

export type PersonContactEmailsDTO = Schema.Schema.Type<typeof PersonContactEmailsDTOSchema>

export const PersonContactDTOSchema = Schema.Struct({
  emails: Schema.optionalKey(PersonContactEmailsDTOSchema),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'fax number' })),
  phones: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "phones' numbers" })).annotate({
      description: "phones' numbers",
    }),
  ),
  sms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'mobile phone for which SMS notifications will be sent (if configured)',
    }),
  ),
}).annotate({ identifier: 'PersonContactDTO' })

export type PersonContactDTO = Schema.Schema.Type<typeof PersonContactDTOSchema>

export const CustomerPersonDTOSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  contact: Schema.optionalKey(PersonContactDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  firstProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firstQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  gender: Schema.optionalKey(Schema.Literals(['FEMALE', 'MALE'])),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  lastProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  motherTonguesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  name: Schema.optionalKey(Schema.String),
  numberOfProjects: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfQuotes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  positionId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
})
  .annotate({ description: 'CustomerPerson' })
  .annotate({ identifier: 'CustomerPersonDTO' })

export type CustomerPersonDTO = Schema.Schema.Type<typeof CustomerPersonDTOSchema>

export const CustomerResponsiblePersonsDTOSchema = Schema.Struct({
  accountManagerId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'account manager' }),
  ),
  projectCoordinatorId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'project coordinator' }),
  ),
  projectManagerId: Schema.Union([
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
    .annotate({ description: 'project manager' }),
  salesPersonId: Schema.Union([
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
    .annotate({ description: 'sales person' }),
}).annotate({ identifier: 'CustomerResponsiblePersonsDTO' })

export type CustomerResponsiblePersonsDTO = Schema.Schema.Type<
  typeof CustomerResponsiblePersonsDTOSchema
>

export const CustomerDTOSchema = Schema.Struct({
  accountOnCustomerServer: Schema.optionalKey(Schema.String),
  accounting: Schema.optionalKey(CustomerAccountingDTOSchema),
  billingAddress: Schema.optionalKey(AddressDTOSchema),
  branchId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  categoriesIds: Schema.optionalKey(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) })),
  clientFirstProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientFirstQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientLastProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientLastQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientNumberOfProjects: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clientNumberOfQuotes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  contact: Schema.optionalKey(ContactDTOSchema),
  contractNumber: Schema.optionalKey(Schema.String),
  correspondenceAddress: Schema.optionalKey(AddressDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  fullName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  industriesIds: Schema.optionalKey(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) })),
  leadSourceId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  limitAccessToPeopleResponsible: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  persons: Schema.optionalKey(Schema.Array(CustomerPersonDTOSchema)),
  responsiblePersons: Schema.optionalKey(CustomerResponsiblePersonsDTOSchema),
  salesNotes: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'INACTIVE', 'POTENTIAL'])),
}).annotate({ identifier: 'CustomerDTO' })

export type CustomerDTO = Schema.Schema.Type<typeof CustomerDTOSchema>

export const CustomerDetailsDTOSchema = Schema.Struct({
  addressLine: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  countryId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  postalCode: Schema.optionalKey(Schema.String),
  vatUE: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CustomerDetailsDTO' })

export type CustomerDetailsDTO = Schema.Schema.Type<typeof CustomerDetailsDTOSchema>

export const CustomerInvoiceCreateDTOSchema = Schema.Struct({
  prepaymentsIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
  tasksIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals(['FINAL', 'DRAFT', 'CREDIT_NOTE'])),
}).annotate({ identifier: 'CustomerInvoiceCreateDTO' })

export type CustomerInvoiceCreateDTO = Schema.Schema.Type<typeof CustomerInvoiceCreateDTOSchema>

export const CustomerInvoiceCreateResultDTOSchema = Schema.Struct({
  invoiceUrl: Schema.optionalKey(Schema.String),
  invoicesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'CustomerInvoiceCreateResultDTO' })

export type CustomerInvoiceCreateResultDTO = Schema.Schema.Type<
  typeof CustomerInvoiceCreateResultDTOSchema
>

export const CustomerInvoiceDatesDTOSchema = Schema.Struct({
  draftDate: Schema.optionalKey(TimeDTOSchema),
  finalDate: Schema.optionalKey(TimeDTOSchema),
  invoiceDate: Schema.optionalKey(TimeDTOSchema),
  paymentDueDate: Schema.optionalKey(TimeDTOSchema),
}).annotate({ identifier: 'CustomerInvoiceDatesDTO' })

export type CustomerInvoiceDatesDTO = Schema.Schema.Type<typeof CustomerInvoiceDatesDTOSchema>

export const PaymentTermsDTOSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PaymentTermsDTO' })

export type PaymentTermsDTO = Schema.Schema.Type<typeof PaymentTermsDTOSchema>

export const TaskFinanceDTOSchema = Schema.Struct({
  invoiceable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'is this task invoiceable or not' }),
  ),
})
  .annotate({ description: 'finance' })
  .annotate({ identifier: 'TaskFinanceDTO' })

export type TaskFinanceDTO = Schema.Schema.Type<typeof TaskFinanceDTOSchema>

export const TaskJobsDTOSchema = Schema.Struct({
  jobCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  jobIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'TaskJobsDTO' })

export type TaskJobsDTO = Schema.Schema.Type<typeof TaskJobsDTOSchema>

export const TaskDTOSchema = Schema.Struct({
  clientTaskPONumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'client task PO number' }),
  ),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  finance: Schema.optionalKey(TaskFinanceDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  idNumber: Schema.optionalKey(Schema.String.annotate({ description: 'identifier' })),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  jobs: Schema.optionalKey(TaskJobsDTOSchema),
  languageCombination: Schema.optionalKey(CommonLanguageCombinationDTOSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name' })),
  people: Schema.optionalKey(ClassicPeopleDTOSchema),
  projectId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: "project's internal identifier" }),
  ),
  quoteId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: "quote's internal identifier" }),
  ),
}).annotate({ identifier: 'TaskDTO' })

export type TaskDTO = Schema.Schema.Type<typeof TaskDTOSchema>

export const CustomerInvoiceDTOSchema = Schema.Struct({
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  customerDetails: Schema.optionalKey(CustomerDetailsDTOSchema),
  customerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  dates: Schema.optionalKey(CustomerInvoiceDatesDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  invoiceNumber: Schema.optionalKey(Schema.String),
  paymentMethodId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  paymentTerms: Schema.optionalKey(PaymentTermsDTOSchema),
  status: Schema.optionalKey(Schema.Literals(['NOT_READY', 'READY', 'SENT'])),
  tasks: Schema.optionalKey(Schema.Array(TaskDTOSchema)),
  tasksValue: Schema.optionalKey(Schema.Number),
  totalGross: Schema.optionalKey(Schema.Number),
  totalInWords: Schema.optionalKey(Schema.String),
  totalNetto: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['FINAL', 'DRAFT', 'CREDIT_NOTE'])),
  vatCalculationRule: Schema.optionalKey(Schema.Literals(['SUM_ITEMS', 'BY_NET_TOTAL'])),
}).annotate({ identifier: 'CustomerInvoiceDTO' })

export type CustomerInvoiceDTO = Schema.Schema.Type<typeof CustomerInvoiceDTOSchema>

export const EventSchema = Schema.Struct({
  raiseTime: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ writeOnly: true }),
  ),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventsQueueSchema = Schema.Struct({
  all: Schema.optionalKey(Schema.Array(EventSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  readyToBeDispatched: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'EventsQueue' })

export type EventsQueue = Schema.Schema.Type<typeof EventsQueueSchema>

export const IdentifierSchema = Schema.Struct({
  compoundId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'Identifier' })

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const DictionaryEntitySchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  andClearEventsQueue: Schema.optionalKey(EventsQueueSchema),
  auditDisplayName: Schema.optionalKey(Schema.String),
  auditPath: Schema.optionalKey(Schema.String),
  classNameKey: Schema.optionalKey(Schema.String),
  classSimpleName: Schema.optionalKey(Schema.String),
  compoundId: Schema.optionalKey(Schema.String),
  defaultEntity: Schema.optionalKey(Schema.Boolean),
  displayName: Schema.optionalKey(Schema.String),
  entityMarkedAsNotSupposedToBePersisted: Schema.optionalKey(Schema.Boolean),
  eventsQueueReadyToBeDispatched: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  identifier: Schema.optionalKey(IdentifierSchema),
  internalDescription: Schema.optionalKey(Schema.String),
  lastModificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.String,
  packedCompoundId: Schema.optionalKey(Schema.String),
  preferedEntity: Schema.Boolean,
  preferred: Schema.optionalKey(Schema.Boolean),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DictionaryEntity' })

export type DictionaryEntity = Schema.Schema.Type<typeof DictionaryEntitySchema>

export const DocumentsDTOSchema = Schema.Struct({
  projectConfirmationStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DocumentsDTO' })

export type DocumentsDTO = Schema.Schema.Type<typeof DocumentsDTOSchema>

export const DownloadDocumentsRequestDTOSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'DownloadDocumentsRequestDTO' })

export type DownloadDocumentsRequestDTO = Schema.Schema.Type<
  typeof DownloadDocumentsRequestDTOSchema
>

export const EntityWithNameDTOSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'EntityWithNameDTO' })

export type EntityWithNameDTO = Schema.Schema.Type<typeof EntityWithNameDTOSchema>

export const ExportRequestDTOSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'ExportRequestDTO' })

export type ExportRequestDTO = Schema.Schema.Type<typeof ExportRequestDTOSchema>

export const LanguageCombinationDtoSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'LanguageCombinationDto' })

export type LanguageCombinationDto = Schema.Schema.Type<typeof LanguageCombinationDtoSchema>

export const ExternalFileDtoSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  externalInfo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  filename: Schema.optionalKey(Schema.String),
  languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'ExternalFileDto' })

export type ExternalFileDto = Schema.Schema.Type<typeof ExternalFileDtoSchema>

export const FileCategorizationDtoSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  fileId: Schema.optionalKey(Schema.String),
  languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'FileCategorizationDto' })

export type FileCategorizationDto = Schema.Schema.Type<typeof FileCategorizationDtoSchema>

export const FileCategorizationsDtoSchema = Schema.Struct({
  files: Schema.optionalKey(Schema.Array(FileCategorizationDtoSchema)),
}).annotate({ identifier: 'FileCategorizationsDto' })

export type FileCategorizationsDto = Schema.Schema.Type<typeof FileCategorizationsDtoSchema>

export const FileDTOSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FileDTO' })

export type FileDTO = Schema.Schema.Type<typeof FileDTOSchema>

export const FileDtoSchema = Schema.Struct({ fileId: Schema.optionalKey(Schema.String) }).annotate({
  identifier: 'FileDto',
})

export type FileDto = Schema.Schema.Type<typeof FileDtoSchema>

export const FileLinkCategorizationDtoSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  externalInfo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  filename: Schema.optionalKey(Schema.String),
  languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
  toBeGenerated: Schema.optionalKey(Schema.Boolean),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FileLinkCategorizationDto' })

export type FileLinkCategorizationDto = Schema.Schema.Type<typeof FileLinkCategorizationDtoSchema>

export const FileLinkCategorizationsDtoSchema = Schema.Struct({
  fileLinks: Schema.optionalKey(Schema.Array(FileLinkCategorizationDtoSchema)),
}).annotate({ identifier: 'FileLinkCategorizationsDto' })

export type FileLinkCategorizationsDto = Schema.Schema.Type<typeof FileLinkCategorizationsDtoSchema>

export const FileMetadataDTOSchema = Schema.Struct({
  categoryKey: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  lastModifiedOn: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'FileMetadataDTO' })

export type FileMetadataDTO = Schema.Schema.Type<typeof FileMetadataDTOSchema>

export const FileShareStatusDtoSchema = Schema.Struct({
  fileId: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  successful: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'FileShareStatusDto' })

export type FileShareStatusDto = Schema.Schema.Type<typeof FileShareStatusDtoSchema>

export const FileToUploadDtoSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.instanceOf(File)),
}).annotate({ identifier: 'FileToUploadDto' })

export type FileToUploadDto = Schema.Schema.Type<typeof FileToUploadDtoSchema>

export const FilesArchiveDtoSchema = Schema.Struct({
  archiveUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FilesArchiveDto' })

export type FilesArchiveDto = Schema.Schema.Type<typeof FilesArchiveDtoSchema>

export const FilesDtoSchema = Schema.Struct({
  files: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
}).annotate({ identifier: 'FilesDto' })

export type FilesDto = Schema.Schema.Type<typeof FilesDtoSchema>

export const FilesShareStatusDtoSchema = Schema.Struct({
  statuses: Schema.optionalKey(Schema.Array(FileShareStatusDtoSchema).check(Schema.isUnique())),
}).annotate({ identifier: 'FilesShareStatusDto' })

export type FilesShareStatusDto = Schema.Schema.Type<typeof FilesShareStatusDtoSchema>

export const FilterDTOSchema = Schema.Struct({
  properties: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
}).annotate({ identifier: 'FilterDTO' })

export type FilterDTO = Schema.Schema.Type<typeof FilterDTOSchema>

export const FilterPropertyDTOSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  settings: Schema.optionalKey(Schema.Struct({})),
  settingsPresent: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FilterPropertyDTO' })

export type FilterPropertyDTO = Schema.Schema.Type<typeof FilterPropertyDTOSchema>

export const FinanceDTOSchema = Schema.Struct({
  ROI: Schema.optionalKey(Schema.Number),
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  margin: Schema.optionalKey(Schema.Number),
  payables: Schema.optionalKey(Schema.Array(ChargeDTOSchema)),
  profit: Schema.optionalKey(Schema.Number),
  receivables: Schema.optionalKey(Schema.Array(ChargeDTOSchema)),
  totalAgreed: Schema.optionalKey(Schema.Number),
  totalCost: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'FinanceDTO' })

export type FinanceDTO = Schema.Schema.Type<typeof FinanceDTOSchema>

export const FormDataContentDispositionSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fileName: Schema.optionalKey(Schema.String),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  readDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FormDataContentDisposition' })

export type FormDataContentDisposition = Schema.Schema.Type<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = Schema.Struct({
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  formDataContentDisposition: Schema.optionalKey(FormDataContentDispositionSchema),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  name: Schema.optionalKey(Schema.String),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(MultiPartSchema),
  providers: Schema.optionalKey(Schema.Struct({})),
  simple: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FormDataBodyPart' })

export type FormDataBodyPart = Schema.Schema.Type<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = Schema.Struct({
  bodyParts: Schema.optionalKey(Schema.Array(BodyPartSchema)),
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(FormDataBodyPartSchema))),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(MultiPartSchema),
  providers: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'FormDataMultiPart' })

export type FormDataMultiPart = Schema.Schema.Type<typeof FormDataMultiPartSchema>

export const ParameterSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Parameter' })

export type Parameter = Schema.Schema.Type<typeof ParameterSchema>

export const GetLicenseResultSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, ParameterSchema)),
}).annotate({ identifier: 'GetLicenseResult' })

export type GetLicenseResult = Schema.Schema.Type<typeof GetLicenseResultSchema>

export const ImportRequestDTOSchema = Schema.Struct({
  fileToken: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ImportRequestDTO' })

export type ImportRequestDTO = Schema.Schema.Type<typeof ImportRequestDTOSchema>

export const ImportResultDTOSchema = Schema.Struct({
  currentSystemVersion: Schema.optionalKey(Schema.String),
  importedReportsNames: Schema.optionalKey(Schema.Array(Schema.String)),
  invalidReportsNames: Schema.optionalKey(Schema.Array(Schema.String)),
  targetSystemVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ImportResultDTO' })

export type ImportResultDTO = Schema.Schema.Type<typeof ImportResultDTOSchema>

export const IndustriesDTOSchema = Schema.Struct({
  empty: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'IndustriesDTO' })

export type IndustriesDTO = Schema.Schema.Type<typeof IndustriesDTOSchema>

export const IndustryDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})
  .annotate({ description: 'industry related with translation (ie. biotechnology)' })
  .annotate({ identifier: 'IndustryDTO' })

export type IndustryDTO = Schema.Schema.Type<typeof IndustryDTOSchema>

export const InputFilesDTOSchema = Schema.Struct({
  logFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  referenceFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  terminology: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  tm: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  workFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
}).annotate({ identifier: 'InputFilesDTO' })

export type InputFilesDTO = Schema.Schema.Type<typeof InputFilesDTOSchema>

export const InvitationStatisticsDTOSchema = Schema.Struct({
  alreadyRegisteredPersonsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  invitedPersonsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  providersWithAlreadyRegisteredPersonCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()),
  ),
  providersWithInvitedPersonCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  providersWithoutPersonCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'InvitationStatisticsDTO' })

export type InvitationStatisticsDTO = Schema.Schema.Type<typeof InvitationStatisticsDTOSchema>

export const JobCommunicationDtoSchema = Schema.Struct({
  instructionsForAllJobs: Schema.optionalKey(Schema.String),
  instructionsForJob: Schema.optionalKey(Schema.String),
  noteFromVendor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JobCommunicationDto' })

export type JobCommunicationDto = Schema.Schema.Type<typeof JobCommunicationDtoSchema>

export const JobFilesDTOSchema = Schema.Struct({
  inputFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  outputFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
}).annotate({ identifier: 'JobFilesDTO' })

export type JobFilesDTO = Schema.Schema.Type<typeof JobFilesDTOSchema>

export const JobDTOSchema = Schema.Struct({
  files: Schema.optionalKey(JobFilesDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JobDTO' })

export type JobDTO = Schema.Schema.Type<typeof JobDTOSchema>

export const JobDatesDtoSchema = Schema.Struct({
  actualEndDate: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  actualStartDate: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  deadline: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  startDate: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'JobDatesDto' })

export type JobDatesDto = Schema.Schema.Type<typeof JobDatesDtoSchema>

export const JobDocumentsDtoSchema = Schema.Struct({
  purchaseOrderStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JobDocumentsDto' })

export type JobDocumentsDto = Schema.Schema.Type<typeof JobDocumentsDtoSchema>

export const JobFilesDtoSchema = Schema.Struct({
  deliveredInJobFiles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  sharedReferenceFiles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  sharedWorkFiles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
}).annotate({ identifier: 'JobFilesDto' })

export type JobFilesDto = Schema.Schema.Type<typeof JobFilesDtoSchema>

export const JobLanguageCombinationDtoSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'JobLanguageCombinationDto' })

export type JobLanguageCombinationDto = Schema.Schema.Type<typeof JobLanguageCombinationDtoSchema>

export const StepTypeSemanticsDtoSchema = Schema.Struct({
  canVerifyFiles: Schema.optionalKey(Schema.Boolean),
  isScripted: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'StepTypeSemanticsDto' })

export type StepTypeSemanticsDto = Schema.Schema.Type<typeof StepTypeSemanticsDtoSchema>

export const StepTypeDtoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  semantics: Schema.optionalKey(StepTypeSemanticsDtoSchema),
}).annotate({ identifier: 'StepTypeDto' })

export type StepTypeDto = Schema.Schema.Type<typeof StepTypeDtoSchema>

export const JobDtoSchema = Schema.Struct({
  communication: Schema.optionalKey(JobCommunicationDtoSchema),
  dates: Schema.optionalKey(JobDatesDtoSchema),
  documents: Schema.optionalKey(JobDocumentsDtoSchema),
  files: Schema.optionalKey(JobFilesDtoSchema),
  id: Schema.optionalKey(Schema.String),
  idNumber: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(Schema.Array(JobLanguageCombinationDtoSchema)),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  stepNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stepType: Schema.optionalKey(StepTypeDtoSchema),
  vendorId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  vendorPriceProfileId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'JobDto' })

export type JobDto = Schema.Schema.Type<typeof JobDtoSchema>

export const JobStatusDTOSchema = Schema.Struct({
  externalId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JobStatusDTO' })

export type JobStatusDTO = Schema.Schema.Type<typeof JobStatusDTOSchema>

export const JobTypeDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  calculationUnitIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  filesNeeded: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  providedByClient: Schema.optionalKey(Schema.Boolean),
  relationToLanguage: Schema.optionalKey(
    Schema.Literals([
      'LANGUAGE_COMBINATION_RELATED',
      'SOURCE_LANGUAGE_RELATED_ONLY',
      'TARGET_LANGUAGE_RELATED_ONLY',
      'LANGUAGE_INDEPENDENT',
    ]),
  ),
  vendorProductivity: Schema.optionalKey(Schema.Number),
  vendorProductivityCalculationUnitId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'JobTypeDTO' })

export type JobTypeDTO = Schema.Schema.Type<typeof JobTypeDTOSchema>

export const LanguageCombinationDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'LanguageCombinationDTO' })

export type LanguageCombinationDTO = Schema.Schema.Type<typeof LanguageCombinationDTOSchema>

export const LanguageDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  iso6391: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-1_codes">ISO 639-1 code</a>',
    }),
  ),
  iso6392: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-2_codes">ISO 639-2 code</a>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'specific symbol or abbreviation' }),
  ),
})
  .annotate({ description: 'language (ie. Polish)' })
  .annotate({ identifier: 'LanguageDTO' })

export type LanguageDTO = Schema.Schema.Type<typeof LanguageDTOSchema>

export const LanguageRelationDtoSchema = Schema.Struct({
  languageCombinations: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languages: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
}).annotate({ identifier: 'LanguageRelationDto' })

export type LanguageRelationDto = Schema.Schema.Type<typeof LanguageRelationDtoSchema>

export const LanguageSpecializationDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})
  .annotate({ description: 'language specialization (ie. railways)' })
  .annotate({ identifier: 'LanguageSpecializationDTO' })

export type LanguageSpecializationDTO = Schema.Schema.Type<typeof LanguageSpecializationDTOSchema>

export const LastModificationDTOSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  modifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LastModificationDTO' })

export type LastModificationDTO = Schema.Schema.Type<typeof LastModificationDTOSchema>

export const LeadSourceDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  availableForCustomer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'should be available for customer' }),
  ),
  availableForProvider: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'should be available for provider' }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})
  .annotate({ description: 'origin of a customer (ie. recomendation from another customer)' })
  .annotate({ identifier: 'LeadSourceDTO' })

export type LeadSourceDTO = Schema.Schema.Type<typeof LeadSourceDTOSchema>

export const LocalSettingsDTOSchema = Schema.Struct({
  maxLinesInRow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maxRows: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'LocalSettingsDTO' })

export type LocalSettingsDTO = Schema.Schema.Type<typeof LocalSettingsDTOSchema>

export const LongDTOSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'LongDTO' })

export type LongDTO = Schema.Schema.Type<typeof LongDTOSchema>

export const MacroRequestDTOSchema = Schema.Struct({
  async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
    }),
  ),
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
            'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
        }),
    ).annotate({
      description:
        'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({}).annotate({
        description:
          'map of custom key-value pairs that can optionally parametrize the macro execution',
      }),
    ).annotate({
      description:
        'map of custom key-value pairs that can optionally parametrize the macro execution',
    }),
  ),
}).annotate({ identifier: 'MacroRequestDTO' })

export type MacroRequestDTO = Schema.Schema.Type<typeof MacroRequestDTOSchema>

export const PersonDepartmentDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})
  .annotate({ description: "person's department (ie. human resources)" })
  .annotate({ identifier: 'PersonDepartmentDTO' })

export type PersonDepartmentDTO = Schema.Schema.Type<typeof PersonDepartmentDTOSchema>

export const PersonPositionDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})
  .annotate({ description: "person's position (ie. proofreader)" })
  .annotate({ identifier: 'PersonPositionDTO' })

export type PersonPositionDTO = Schema.Schema.Type<typeof PersonPositionDTOSchema>

export const ProvinceDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  countryId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: "country's identifier" }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})
  .annotate({ description: 'territorial unit within a country (ie. Nebraska)' })
  .annotate({ identifier: 'ProvinceDTO' })

export type ProvinceDTO = Schema.Schema.Type<typeof ProvinceDTOSchema>

export const ManyValuesPerTypeDTOSchema = Schema.Struct({
  calculationUnit: Schema.optionalKey(Schema.Array(CalculationUnitDTOSchema)),
  category: Schema.optionalKey(Schema.Array(CategoryDTOSchema)),
  country: Schema.optionalKey(Schema.Array(CountryDTOSchema)),
  currency: Schema.optionalKey(Schema.Array(CurrencyDTOSchema)),
  industry: Schema.optionalKey(Schema.Array(IndustryDTOSchema)),
  jobType: Schema.optionalKey(Schema.Array(JobTypeDTOSchema)),
  language: Schema.optionalKey(Schema.Array(LanguageDTOSchema)),
  leadSource: Schema.optionalKey(Schema.Array(LeadSourceDTOSchema)),
  personDepartment: Schema.optionalKey(Schema.Array(PersonDepartmentDTOSchema)),
  personPosition: Schema.optionalKey(Schema.Array(PersonPositionDTOSchema)),
  province: Schema.optionalKey(Schema.Array(ProvinceDTOSchema)),
  specialization: Schema.optionalKey(Schema.Array(LanguageSpecializationDTOSchema)),
}).annotate({ identifier: 'ManyValuesPerTypeDTO' })

export type ManyValuesPerTypeDTO = Schema.Schema.Type<typeof ManyValuesPerTypeDTOSchema>

export const OrderDTOSchema = Schema.Struct({
  column: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OrderDTO' })

export type OrderDTO = Schema.Schema.Type<typeof OrderDTOSchema>

export const PayableCreateDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  catLogFile: Schema.optionalKey(FileDTOSchema),
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobId: Schema.optionalKey(Schema.Struct({})),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
}).annotate({ identifier: 'PayableCreateDTO' })

export type PayableCreateDTO = Schema.Schema.Type<typeof PayableCreateDTOSchema>

export const PayableDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobId: Schema.optionalKey(Schema.Struct({})),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
}).annotate({ identifier: 'PayableDTO' })

export type PayableDTO = Schema.Schema.Type<typeof PayableDTOSchema>

export const PaymentDTOSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number),
  notes: Schema.optionalKey(Schema.String),
  paymentDate: Schema.optionalKey(TimeDTOSchema),
  paymentMethodId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'PaymentDTO' })

export type PaymentDTO = Schema.Schema.Type<typeof PaymentDTOSchema>

export const PeopleDTOSchema = Schema.Struct({
  projectManagerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'PeopleDTO' })

export type PeopleDTO = Schema.Schema.Type<typeof PeopleDTOSchema>

export const PermissionsDTOSchema = Schema.Struct({
  sharedGroups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
}).annotate({ identifier: 'PermissionsDTO' })

export type PermissionsDTO = Schema.Schema.Type<typeof PermissionsDTOSchema>

export const PreferredRequestDTOSchema = Schema.Struct({
  preferred: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PreferredRequestDTO' })

export type PreferredRequestDTO = Schema.Schema.Type<typeof PreferredRequestDTOSchema>

export const ProjectCreateDTOSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  externalId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  serviceId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ProjectCreateDTO' })

export type ProjectCreateDTO = Schema.Schema.Type<typeof ProjectCreateDTOSchema>

export const ProjectDTOv1Schema = Schema.Struct({
  categoriesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  contactPersonId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  contacts: Schema.optionalKey(ContactsDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  finance: Schema.optionalKey(FinanceDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  isClassicProject: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  projectId: Schema.optionalKey(Schema.String),
  projectManagerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['REQUESTED_PROJECT', 'OPENED', 'CLOSED', 'CANCELLED', 'CLAIM']),
  ),
  tasks: Schema.optionalKey(Schema.Array(TaskDTOSchema)),
}).annotate({ identifier: 'ProjectDTOv1' })

export type ProjectDTOv1 = Schema.Schema.Type<typeof ProjectDTOv1Schema>

export const ProjectLanguagesDTOSchema = Schema.Struct({
  languageCombinations: Schema.optionalKey(Schema.Array(LanguageCombinationDTOSchema)),
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  targetLanguageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'ProjectLanguagesDTO' })

export type ProjectLanguagesDTO = Schema.Schema.Type<typeof ProjectLanguagesDTOSchema>

export const VolumeDTOSchema = Schema.Struct({
  unitId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  value: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'VolumeDTO' })

export type VolumeDTO = Schema.Schema.Type<typeof VolumeDTOSchema>

export const ProjectDTOv2Schema = Schema.Struct({
  budgetCode: Schema.optionalKey(Schema.String),
  categoryIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  clientDeadline: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  clientId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  clientNotes: Schema.optionalKey(Schema.String),
  clientReferenceNumber: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(DocumentsDTOSchema),
  id: Schema.optionalKey(Schema.String),
  instructionsForAllJobs: Schema.optionalKey(Schema.String),
  internalNotes: Schema.optionalKey(Schema.String),
  isClassicProject: Schema.optionalKey(Schema.Boolean),
  languages: Schema.optionalKey(ProjectLanguagesDTOSchema),
  name: Schema.optionalKey(Schema.String),
  orderedOn: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  origin: Schema.optionalKey(Schema.String),
  people: Schema.optionalKey(PeopleDTOSchema),
  projectId: Schema.optionalKey(Schema.String),
  projectIdNumber: Schema.optionalKey(Schema.String),
  quoteIdNumber: Schema.optionalKey(Schema.String),
  serviceId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  status: Schema.optionalKey(Schema.String),
  volume: Schema.optionalKey(VolumeDTOSchema),
}).annotate({ identifier: 'ProjectDTOv2' })

export type ProjectDTOv2 = Schema.Schema.Type<typeof ProjectDTOv2Schema>

export const ProjectFileAddedByDtoSchema = Schema.Struct({
  userType: Schema.optionalKey(Schema.String),
  vendorId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ProjectFileAddedByDto' })

export type ProjectFileAddedByDto = Schema.Schema.Type<typeof ProjectFileAddedByDtoSchema>

export const RemoteCATToolReferencesDtoSchema = Schema.Struct({
  catResourceId: Schema.optionalKey(Schema.String),
  catToolDocumentId: Schema.optionalKey(Schema.String),
  editorUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RemoteCATToolReferencesDto' })

export type RemoteCATToolReferencesDto = Schema.Schema.Type<typeof RemoteCATToolReferencesDtoSchema>

export const ProjectFileDtoSchema = Schema.Struct({
  addedBy: Schema.optionalKey(ProjectFileAddedByDtoSchema),
  addedInJob: Schema.optionalKey(Schema.String),
  addedInLastStep: Schema.optionalKey(Schema.Boolean),
  addedInStep: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  categoryKey: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isAccepted: Schema.optionalKey(Schema.Boolean),
  isLink: Schema.optionalKey(Schema.Boolean),
  isRemote: Schema.optionalKey(Schema.Boolean),
  languageRelation: Schema.optionalKey(LanguageRelationDtoSchema),
  lastModifiedOn: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  remoteCATToolReferences: Schema.optionalKey(RemoteCATToolReferencesDtoSchema),
  sharedWithJobs: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  size: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ProjectFileDto' })

export type ProjectFileDto = Schema.Schema.Type<typeof ProjectFileDtoSchema>

export const ProjectStatusDTOSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ProjectStatusDTO' })

export type ProjectStatusDTO = Schema.Schema.Type<typeof ProjectStatusDTOSchema>

export const ProviderPersonDTOSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  contact: Schema.optionalKey(PersonContactDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  gender: Schema.optionalKey(Schema.Literals(['FEMALE', 'MALE'])),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  motherTonguesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  name: Schema.optionalKey(Schema.String),
  positionId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  providerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ProviderPersonDTO' })

export type ProviderPersonDTO = Schema.Schema.Type<typeof ProviderPersonDTOSchema>

export const ProviderDTOSchema = Schema.Struct({
  billingAddress: Schema.optionalKey(AddressDTOSchema),
  branchId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  competencies: Schema.optionalKey(CompetenciesDTOSchema),
  contact: Schema.optionalKey(ContactDTOSchema),
  correspondenceAddress: Schema.optionalKey(AddressDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  fullName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  leadSourceId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  persons: Schema.optionalKey(Schema.Array(ProviderPersonDTOSchema)),
  status: Schema.optionalKey(
    Schema.Literals([
      'ACTIVE',
      'INACTIVE',
      'WAITING_FOR_APPROVAL',
      'REJECTED',
      'TOO_EXPENSIVE',
      'INCOMPLETE_DATA',
      'POTENTIAL',
      'NOT_CONFIRMED',
    ]),
  ),
}).annotate({ identifier: 'ProviderDTO' })

export type ProviderDTO = Schema.Schema.Type<typeof ProviderDTOSchema>

export const ProviderInvoiceCreateDTOSchema = Schema.Struct({
  jobsIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'ProviderInvoiceCreateDTO' })

export type ProviderInvoiceCreateDTO = Schema.Schema.Type<typeof ProviderInvoiceCreateDTOSchema>

export const ProviderInvoiceCreateResultDTOSchema = Schema.Struct({
  invoiceUrl: Schema.optionalKey(Schema.String),
  invoicesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'ProviderInvoiceCreateResultDTO' })

export type ProviderInvoiceCreateResultDTO = Schema.Schema.Type<
  typeof ProviderInvoiceCreateResultDTOSchema
>

export const ProviderInvoiceDatesDTOSchema = Schema.Struct({
  draftDate: Schema.optionalKey(TimeDTOSchema),
  finalDate: Schema.optionalKey(TimeDTOSchema),
  invoiceUploadedDate: Schema.optionalKey(TimeDTOSchema),
  paymentDueDate: Schema.optionalKey(TimeDTOSchema),
}).annotate({ identifier: 'ProviderInvoiceDatesDTO' })

export type ProviderInvoiceDatesDTO = Schema.Schema.Type<typeof ProviderInvoiceDatesDTOSchema>

export const ProviderInvoiceDTOSchema = Schema.Struct({
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  dates: Schema.optionalKey(ProviderInvoiceDatesDTOSchema),
  draftNumber: Schema.optionalKey(Schema.String),
  finalNumber: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  internalNumber: Schema.optionalKey(Schema.String),
  jobsNetValue: Schema.optionalKey(Schema.Number),
  notesFromProvider: Schema.optionalKey(Schema.String),
  paymentStatus: Schema.optionalKey(
    Schema.Literals(['NOT_PAID', 'FULLY_PAID', 'IRRECOVERABLE', 'PARTIALLY_PAID']),
  ),
  providerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
  ),
  totalGross: Schema.optionalKey(Schema.Number),
  totalGrossInWords: Schema.optionalKey(Schema.String),
  totalNetto: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ProviderInvoiceDTO' })

export type ProviderInvoiceDTO = Schema.Schema.Type<typeof ProviderInvoiceDTOSchema>

export const QuoteCreateDTOSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  opportunityOfferId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  serviceId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'QuoteCreateDTO' })

export type QuoteCreateDTO = Schema.Schema.Type<typeof QuoteCreateDTOSchema>

export const QuoteDatesDTOSchema = Schema.Struct({
  createdOn: Schema.optionalKey(TimeDTOSchema),
  deadline: Schema.optionalKey(TimeDTOSchema),
  offerExpiry: Schema.optionalKey(TimeDTOSchema),
  startDate: Schema.optionalKey(TimeDTOSchema),
}).annotate({ identifier: 'QuoteDatesDTO' })

export type QuoteDatesDTO = Schema.Schema.Type<typeof QuoteDatesDTOSchema>

export const QuoteDTOv1Schema = Schema.Struct({
  automaticallyAcceptSentQuote: Schema.optionalKey(Schema.Boolean),
  categoriesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  contactPersonId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  dates: Schema.optionalKey(QuoteDatesDTOSchema),
  finance: Schema.optionalKey(FinanceDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  isClassicQuote: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  quoteId: Schema.optionalKey(Schema.String),
  salesPersonId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  status: Schema.optionalKey(Schema.String),
  tasks: Schema.optionalKey(Schema.Array(TaskDTOSchema)),
}).annotate({ identifier: 'QuoteDTOv1' })

export type QuoteDTOv1 = Schema.Schema.Type<typeof QuoteDTOv1Schema>

export const QuoteDTOv2Schema = Schema.Struct({
  budgetCode: Schema.optionalKey(Schema.String),
  businessDays: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  categoryIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  clientDeadline: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  clientId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  clientNotes: Schema.optionalKey(Schema.String),
  clientReferenceNumber: Schema.optionalKey(Schema.String),
  createdOn: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  documents: Schema.optionalKey(DocumentsDTOSchema),
  expectedDeliveryDate: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  id: Schema.optionalKey(Schema.String),
  instructionsForAllJobs: Schema.optionalKey(Schema.String),
  internalNotes: Schema.optionalKey(Schema.String),
  isClassicQuote: Schema.optionalKey(Schema.Boolean),
  languages: Schema.optionalKey(ProjectLanguagesDTOSchema),
  name: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String),
  people: Schema.optionalKey(PeopleDTOSchema),
  quoteExpiry: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  quoteId: Schema.optionalKey(Schema.String),
  quoteIdNumber: Schema.optionalKey(Schema.String),
  serviceId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  status: Schema.optionalKey(Schema.String),
  volume: Schema.optionalKey(VolumeDTOSchema),
}).annotate({ identifier: 'QuoteDTOv2' })

export type QuoteDTOv2 = Schema.Schema.Type<typeof QuoteDTOv2Schema>

export const ReceivableCreateDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  catLogFile: Schema.optionalKey(FileDTOSchema),
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  taskId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
}).annotate({ identifier: 'ReceivableCreateDTO' })

export type ReceivableCreateDTO = Schema.Schema.Type<typeof ReceivableCreateDTOSchema>

export const ReceivableDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  currencyId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  taskId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
}).annotate({ identifier: 'ReceivableDTO' })

export type ReceivableDTO = Schema.Schema.Type<typeof ReceivableDTOSchema>

export const ReportResultDTOSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ReportResultDTO' })

export type ReportResultDTO = Schema.Schema.Type<typeof ReportResultDTOSchema>

export const SendRemindersRequestDTOSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'SendRemindersRequestDTO' })

export type SendRemindersRequestDTO = Schema.Schema.Type<typeof SendRemindersRequestDTOSchema>

export const SendRemindersResponseDTOSchema = Schema.Struct({
  numberOfSentEmails: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'SendRemindersResponseDTO' })

export type SendRemindersResponseDTO = Schema.Schema.Type<typeof SendRemindersResponseDTOSchema>

export const ServiceDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
}).annotate({ identifier: 'ServiceDTO' })

export type ServiceDTO = Schema.Schema.Type<typeof ServiceDTOSchema>

export const SettingsDTOSchema = Schema.Struct({
  local: Schema.optionalKey(LocalSettingsDTOSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SettingsDTO' })

export type SettingsDTO = Schema.Schema.Type<typeof SettingsDTOSchema>

export const SmartContactsDTOSchema = Schema.Struct({
  additionalIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ).check(Schema.isUnique()),
  ),
  primaryId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'SmartContactsDTO' })

export type SmartContactsDTO = Schema.Schema.Type<typeof SmartContactsDTOSchema>

export const SmartCustomFieldDTOSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'SmartCustomFieldDTO' })

export type SmartCustomFieldDTO = Schema.Schema.Type<typeof SmartCustomFieldDTOSchema>

export const SourceLanguageDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'SourceLanguageDTO' })

export type SourceLanguageDTO = Schema.Schema.Type<typeof SourceLanguageDTOSchema>

export const SpecializationDTOSchema = Schema.Struct({
  specializationId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'SpecializationDTO' })

export type SpecializationDTO = Schema.Schema.Type<typeof SpecializationDTOSchema>

export const StatusRequestDTOSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
  ),
}).annotate({ identifier: 'StatusRequestDTO' })

export type StatusRequestDTO = Schema.Schema.Type<typeof StatusRequestDTOSchema>

export const StringDTOSchema = Schema.Struct({ value: Schema.optionalKey(Schema.String) }).annotate(
  { identifier: 'StringDTO' },
)

export type StringDTO = Schema.Schema.Type<typeof StringDTOSchema>

export const SubscriptionDTOSchema = Schema.Struct({
  embed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'additional fields which should be embedded in the event',
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'event to which you want to subscribe' }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: "filter expression in the form 'attribute=value'" }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'url that will be invoked by XTRF on event' }),
  ),
}).annotate({ identifier: 'SubscriptionDTO' })

export type SubscriptionDTO = Schema.Schema.Type<typeof SubscriptionDTOSchema>

export const TargetLanguagesDTOSchema = Schema.Struct({
  targetLanguageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        ),
    ),
  ),
}).annotate({ identifier: 'TargetLanguagesDTO' })

export type TargetLanguagesDTO = Schema.Schema.Type<typeof TargetLanguagesDTOSchema>

export const TaskCreateDTOSchema = Schema.Struct({
  clientTaskPONumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'client task PO number' }),
  ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  files: Schema.optionalKey(Schema.Array(TaskFileDTOSchema).annotate({ description: 'files' })),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  languageCombination: Schema.optionalKey(CommonLanguageCombinationDTOSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name' })),
  people: Schema.optionalKey(ClassicPeopleDTOSchema),
  specializationId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'specialization' }),
  ),
  workflowId: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'workflow' }),
  ),
}).annotate({ identifier: 'TaskCreateDTO' })

export type TaskCreateDTO = Schema.Schema.Type<typeof TaskCreateDTOSchema>

export const TaskFilesDTOSchema = Schema.Struct({
  bundles: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(FileDTOSchema))),
  inputFiles: Schema.optionalKey(InputFilesDTOSchema),
  jobs: Schema.optionalKey(Schema.Array(JobDTOSchema)),
  outputFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
}).annotate({ identifier: 'TaskFilesDTO' })

export type TaskFilesDTO = Schema.Schema.Type<typeof TaskFilesDTOSchema>

export const TaskProgressDTOSchema = Schema.Struct({
  phase: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TaskProgressDTO' })

export type TaskProgressDTO = Schema.Schema.Type<typeof TaskProgressDTOSchema>

export const TimeZoneDTOSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'TimeZoneDTO' })

export type TimeZoneDTO = Schema.Schema.Type<typeof TimeZoneDTOSchema>

export const UrlResultDTOSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UrlResultDTO' })

export type UrlResultDTO = Schema.Schema.Type<typeof UrlResultDTOSchema>

export const UserDTOSchema = Schema.Struct({
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  login: Schema.optionalKey(Schema.String),
  mobilePhone: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  positionName: Schema.optionalKey(Schema.String),
  timeZoneId: Schema.optionalKey(Schema.String),
  userGroupName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserDTO' })

export type UserDTO = Schema.Schema.Type<typeof UserDTOSchema>

export const VendorPriceProfileDTOSchema = Schema.Struct({
  vendorPriceProfileId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'VendorPriceProfileDTO' })

export type VendorPriceProfileDTO = Schema.Schema.Type<typeof VendorPriceProfileDTOSchema>

export const ViewBriefDTOSchema = Schema.Struct({
  access: Schema.optionalKey(AccessDTOSchema),
  current: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
  lastModification: Schema.optionalKey(LastModificationDTOSchema),
  mine: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ViewBriefDTO' })

export type ViewBriefDTO = Schema.Schema.Type<typeof ViewBriefDTOSchema>

export const ViewDTOSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(ColumnDTOSchema)),
  order: Schema.optionalKey(OrderDTOSchema),
  permissions: Schema.optionalKey(PermissionsDTOSchema),
  settings: Schema.optionalKey(SettingsDTOSchema),
}).annotate({ identifier: 'ViewDTO' })

export type ViewDTO = Schema.Schema.Type<typeof ViewDTOSchema>

export const ViewDetailsDTOSchema = Schema.Struct({
  access: Schema.optionalKey(AccessDTOSchema),
  actions: Schema.optionalKey(Schema.Array(ActionDTOSchema)),
  filter: Schema.optionalKey(FilterDTOSchema),
  view: Schema.optionalKey(ViewDTOSchema),
  viewId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ViewDetailsDTO' })

export type ViewDetailsDTO = Schema.Schema.Type<typeof ViewDetailsDTOSchema>

export const ViewWithIdDTOSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(ColumnDTOSchema)),
  order: Schema.optionalKey(OrderDTOSchema),
  permissions: Schema.optionalKey(PermissionsDTOSchema),
  settings: Schema.optionalKey(SettingsDTOSchema),
  viewId: Schema.optionalKey(
    Schema.Union([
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
      ),
  ),
}).annotate({ identifier: 'ViewWithIdDTO' })

export type ViewWithIdDTO = Schema.Schema.Type<typeof ViewWithIdDTOSchema>

export const ViewsBriefDTOSchema = Schema.Struct({
  access: Schema.optionalKey(AccessDTOSchema),
  list: Schema.optionalKey(Schema.Array(ViewBriefDTOSchema)),
}).annotate({ identifier: 'ViewsBriefDTO' })

export type ViewsBriefDTO = Schema.Schema.Type<typeof ViewsBriefDTOSchema>

export const XAUTHACCESSTOKENSecurityScheme = {
  in: 'header',
  name: 'X-AUTH-ACCESS-TOKEN',
  type: 'apiKey',
}
