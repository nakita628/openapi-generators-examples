import { Schema, SchemaTransformation } from 'effect'

export const ApiCoreDtoAccountingConversionOptionsSchema = Schema.Struct({
  hideComCost: Schema.optionalKey(Schema.Boolean),
  hideCost: Schema.optionalKey(Schema.Boolean),
  hideCount: Schema.optionalKey(Schema.Boolean),
  hideParams: Schema.optionalKey(Schema.Boolean),
  hideValue: Schema.optionalKey(Schema.Boolean),
  percentCommission: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  percentValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ApiCoreDtoAccountingConversionOptions = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingDomainWhitelistEntry = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = Schema.Struct({
  allowAllGrants: Schema.optionalKey(Schema.Boolean),
  allowGroupCreation: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoAccountingExtendedGrants = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = Schema.Struct({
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
  uri: Schema.optionalKey(Schema.String),
})

export type ApiCoreResponsesEntityUriSystemInt64 = Schema.Schema.Type<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = Schema.Struct({
  DatapointType: Schema.optionalKey(Schema.String),
  Entity: Schema.optionalKey(ApiCoreResponsesEntityUriSystemInt64Schema),
  EntityName: Schema.optionalKey(Schema.String),
  EntityType: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoGrantsGrant = Schema.Schema.Type<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = Schema.Struct({
  hideReferrer: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoAccountingHitOptions = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingHitOptionsSchema
>

export const ApiCoreDtoAccountingGuestSchema = Schema.Struct({
  apiKey: Schema.optionalKey(Schema.String),
  conversionOptions: Schema.optionalKey(ApiCoreDtoAccountingConversionOptionsSchema),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  currentGrant: Schema.optionalKey(ApiCoreDtoGrantsGrantSchema),
  dateFormat: Schema.optionalKey(Schema.String),
  decimalSeparator: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  extendedGrants: Schema.optionalKey(ApiCoreDtoAccountingExtendedGrantsSchema),
  groupGrants: Schema.optionalKey(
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
  hitOptions: Schema.optionalKey(ApiCoreDtoAccountingHitOptionsSchema),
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
  key: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  loginCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  numberGroupSeparator: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  timeFormat: Schema.optionalKey(Schema.Literals(['AmPm', 'H24'])),
  timeZone: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timeframeMinDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  timezonename: Schema.optionalKey(Schema.String),
  tlGrants: Schema.optionalKey(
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
  tpGrants: Schema.optionalKey(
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
  userName: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingGuest = Schema.Schema.Type<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingIpBlacklistEntry = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = Schema.Struct({
  allowedPersonalDomains: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  allowedPersonalUrls: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  billingPeriodEnd: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  billingPeriodStart: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  bonusMonthlyEvents: Schema.optionalKey(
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
  maximumDatapoints: Schema.optionalKey(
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
  maximumGuests: Schema.optionalKey(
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
  monthlyEvents: Schema.optionalKey(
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
  price: Schema.optionalKey(Schema.Number),
  profileId: Schema.optionalKey(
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
  recurring: Schema.optionalKey(Schema.Boolean),
  recurringPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  usedDatapoints: Schema.optionalKey(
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
  usedMonthlyEvents: Schema.optionalKey(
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

export type ApiCoreDtoAccountingPlan = Schema.Schema.Type<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = Schema.Struct({
  boGoVal: Schema.optionalKey(Schema.String),
  bonusClicks: Schema.optionalKey(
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
  companyName: Schema.optionalKey(Schema.String),
  companyRole: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  redirectOnly: Schema.optionalKey(Schema.Boolean),
  registrationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  timeframeMinDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  timezone: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timezonename: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingUser = Schema.Schema.Type<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = Schema.Struct({})

export type SystemObject = Schema.Schema.Type<typeof SystemObjectSchema>

type ApiCoreDtoAggregatedAggregatedResultType = {
  activityDay?: string
  commissionsCost?: number
  conversionsCost?: number
  conversionsValue?: number
  convertedClicks?: number
  entityData?: Schema.Schema.Type<typeof SystemObjectSchema>
  entityId?: string
  fromDay?: string
  hourlyBreakDown?: { [key: string]: ApiCoreDtoAggregatedAggregatedResultType }
  lastHitDate?: string
  spiderHitsCount?: number
  toDay?: string
  totalClicks?: number
  totalViews?: number
  uniqueClicks?: number
  uniqueConversions?: number
  uniqueViews?: number
}

export const ApiCoreDtoAggregatedAggregatedResultSchema: Schema.Codec<
  ApiCoreDtoAggregatedAggregatedResultType,
  unknown
> = Schema.Struct({
  activityDay: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  commissionsCost: Schema.optionalKey(Schema.Number),
  conversionsCost: Schema.optionalKey(Schema.Number),
  conversionsValue: Schema.optionalKey(Schema.Number),
  convertedClicks: Schema.optionalKey(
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
  entityData: Schema.optionalKey(SystemObjectSchema),
  entityId: Schema.optionalKey(Schema.String),
  fromDay: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  hourlyBreakDown: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => ApiCoreDtoAggregatedAggregatedResultSchema),
    ),
  ),
  lastHitDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  spiderHitsCount: Schema.optionalKey(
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
  toDay: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  totalClicks: Schema.optionalKey(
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
  totalViews: Schema.optionalKey(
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
  uniqueClicks: Schema.optionalKey(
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
  uniqueConversions: Schema.optionalKey(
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
  uniqueViews: Schema.optionalKey(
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

export type ApiCoreDtoAggregatedAggregatedResult = Schema.Schema.Type<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = Schema.Struct({
  count: Schema.optionalKey(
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
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offset: Schema.optionalKey(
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
  result: Schema.optionalKey(Schema.Array(ApiCoreDtoAggregatedAggregatedResultSchema)),
})

export type ApiCoreDtoAggregatedAggregatedSummaryResult = Schema.Schema.Type<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = Schema.Struct({
  browserType: Schema.optionalKey(Schema.String),
  familyId: Schema.optionalKey(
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
  familyName: Schema.optionalKey(Schema.String),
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
})

export type ApiCoreDtoClickStreamHitBrowserInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = Schema.Struct({
  accessTime: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  comcost: Schema.optionalKey(Schema.Number),
  cost: Schema.optionalKey(Schema.Number),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  deleted: Schema.optionalKey(Schema.Boolean),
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
  parameter: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Number),
})

export type ApiCoreDtoClickStreamHitConversionInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = Schema.Struct({
  datapoints: Schema.optionalKey(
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
  groups: Schema.optionalKey(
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
})

export type ApiCoreDtoTagsTag = Schema.Schema.Type<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  datapointFavourite: Schema.optionalKey(Schema.Boolean),
  datapointId: Schema.optionalKey(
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
  datapointName: Schema.optionalKey(Schema.String),
  datapointTitle: Schema.optionalKey(Schema.String),
  datapointType: Schema.optionalKey(Schema.String),
  destinationUrl: Schema.optionalKey(Schema.String),
  groupId: Schema.optionalKey(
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
  groupName: Schema.optionalKey(Schema.String),
  isABTest: Schema.optionalKey(Schema.Boolean),
  isPrivateShared: Schema.optionalKey(Schema.Boolean),
  isPublic: Schema.optionalKey(Schema.Boolean),
  notes: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
  tags: Schema.optionalKey(Schema.Array(ApiCoreDtoTagsTagSchema)),
  trackingCode: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitDatapointInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = Schema.Struct({
  areacode: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  metrocode: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  postalcode: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitLocationInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = Schema.Struct({
  familyId: Schema.optionalKey(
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
  familyName: Schema.optionalKey(Schema.String),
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
})

export type ApiCoreDtoClickStreamHitOsInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitOsInfoSchema
>

export const ApiCoreDtoClickStreamHitSourceSchema = Schema.Struct({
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
  param: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitSource = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitSourceSchema
>

export const ApiCoreDtoClickStreamHitSchema = Schema.Struct({
  accessTime: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  browser: Schema.optionalKey(ApiCoreDtoClickStreamHitBrowserInfoSchema),
  clientLanguage: Schema.optionalKey(Schema.String),
  conversion1: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion2: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion3: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion4: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion5: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversions: Schema.optionalKey(Schema.Array(ApiCoreDtoClickStreamHitConversionInfoSchema)),
  entity: Schema.optionalKey(ApiCoreDtoClickStreamHitDatapointInfoSchema),
  ip: Schema.optionalKey(Schema.String),
  isProxy: Schema.optionalKey(Schema.String),
  isSpider: Schema.optionalKey(Schema.String),
  isUnique: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(ApiCoreDtoClickStreamHitLocationInfoSchema),
  org: Schema.optionalKey(Schema.String),
  os: Schema.optionalKey(ApiCoreDtoClickStreamHitOsInfoSchema),
  queryParams: Schema.optionalKey(Schema.String),
  realDestinationUrl: Schema.optionalKey(Schema.String),
  referer: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(ApiCoreDtoClickStreamHitSourceSchema),
  type: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHit = Schema.Schema.Type<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = Schema.Struct({
  hits: Schema.optionalKey(Schema.Array(ApiCoreDtoClickStreamHitSchema)),
  lastKey: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitListPage = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitListPageSchema
>

export const ApiCoreDtoConversionsConversionSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  deleted: Schema.optionalKey(Schema.Boolean),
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
  name: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.Literals(['Http', 'Https'])),
  value: Schema.optionalKey(Schema.Number),
})

export type ApiCoreDtoConversionsConversion = Schema.Schema.Type<
  typeof ApiCoreDtoConversionsConversionSchema
>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = Schema.Struct({
  emailDestinationUrl: Schema.optionalKey(Schema.String),
  mobileDestinationUrl: Schema.optionalKey(Schema.String),
  spidersDestinationUrl: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsMultipleDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = Schema.Struct({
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
})

export type ApiCoreDtoDatapointsDatapointRetargetingInfo = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = Schema.Struct({
  firstDestinationUrl: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsUniqueDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = Schema.Struct({
  languageCode: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsUrlByLanguageItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = Schema.Struct({
  nation: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsUrlByNationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ApiCoreDtoDatapointsWeightedDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = Schema.Struct({
  appendQuery: Schema.optionalKey(Schema.Boolean),
  browserDestinationItem: Schema.optionalKey(ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema),
  destinationMode: Schema.optionalKey(
    Schema.Literals([
      'Simple',
      'RandomDestination',
      'DestinationByLanguage',
      'SpilloverDestination',
      'DynamicUrl',
      'BrowserDestination',
      'DestinationByNation',
      'UniqueDestination',
      'SequentialDestination',
      'WeightedDestination',
    ]),
  ),
  domainId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  encodeUrl: Schema.optionalKey(Schema.Boolean),
  expirationClicks: Schema.optionalKey(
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
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  firstUrl: Schema.optionalKey(Schema.String),
  goDomainId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  hideUrl: Schema.optionalKey(Schema.Boolean),
  hideUrlTitle: Schema.optionalKey(Schema.String),
  isABTest: Schema.optionalKey(Schema.Boolean),
  password: Schema.optionalKey(Schema.String),
  pauseAfterClicksExpiration: Schema.optionalKey(Schema.Boolean),
  pauseAfterDateExpiration: Schema.optionalKey(Schema.Boolean),
  randomDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
  ),
  redirectType: Schema.optionalKey(Schema.Literals(['PermanentRedirect', 'TemporaryRedirect'])),
  referrerClean: Schema.optionalKey(Schema.Literals(['None', 'Clean', 'Myself'])),
  scripts: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema)),
  sequentialDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
  ),
  spilloverDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
  ),
  uniqueDestinationItem: Schema.optionalKey(ApiCoreDtoDatapointsUniqueDestinationItemSchema),
  url: Schema.optionalKey(Schema.String),
  urlAfterClicksExpiration: Schema.optionalKey(Schema.String),
  urlAfterDateExpiration: Schema.optionalKey(Schema.String),
  urlsByLanguage: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
  urlsByNation: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
  weightedDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsWeightedDestinationItemSchema),
  ),
})

export type ApiCoreDtoDatapointsTrackingLinkSpecifics = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = Schema.Struct({
  parameterNote: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsTrackingPixelSpecifics = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  encodeIp: Schema.optionalKey(Schema.Boolean),
  fifthConversionId: Schema.optionalKey(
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
  fifthConversionName: Schema.optionalKey(Schema.String),
  firstConversionId: Schema.optionalKey(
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
  firstConversionName: Schema.optionalKey(Schema.String),
  fourthConversionId: Schema.optionalKey(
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
  fourthConversionName: Schema.optionalKey(Schema.String),
  groupId: Schema.optionalKey(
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
  groupName: Schema.optionalKey(Schema.String),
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
  isPublic: Schema.optionalKey(Schema.Boolean),
  isSecured: Schema.optionalKey(Schema.Boolean),
  lightTracking: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  preferred: Schema.optionalKey(Schema.Boolean),
  redirectOnly: Schema.optionalKey(Schema.Boolean),
  secondConversionId: Schema.optionalKey(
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
  secondConversionName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
  tags: Schema.optionalKey(Schema.Array(ApiCoreDtoTagsTagSchema)),
  thirdConversionId: Schema.optionalKey(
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
  thirdConversionName: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  trackingCode: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
  typeTL: Schema.optionalKey(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
  typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
  writePermited: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoDatapointsDatapoint = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsDatapointSchema
>

export const ApiCoreDtoDomainsDomainSchema = Schema.Struct({
  custom404: Schema.optionalKey(Schema.String),
  customHomepage: Schema.optionalKey(Schema.String),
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
  type: Schema.optionalKey(Schema.Literals(['System', 'Go', 'Dedicated', 'Personal'])),
})

export type ApiCoreDtoDomainsDomain = Schema.Schema.Type<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = Schema.Struct({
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
  uri: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoEntityUriLong = Schema.Schema.Type<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  deleted: Schema.optionalKey(Schema.Boolean),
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
  isPublic: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  preferred: Schema.optionalKey(Schema.Boolean),
  redirectOnly: Schema.optionalKey(Schema.Boolean),
  tags: Schema.optionalKey(Schema.Array(ApiCoreDtoTagsTagSchema)),
  writePermited: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoGroupsGroup = Schema.Schema.Type<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = Schema.Struct({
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
  script: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoRetargetingRetargetingScript = Schema.Schema.Type<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = Schema.Struct({
  entityData: Schema.optionalKey(SystemObjectSchema),
  id: Schema.optionalKey(Schema.String),
  lastHitDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  spiderClicks: Schema.optionalKey(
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
  spiderHits: Schema.optionalKey(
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
  spiderViews: Schema.optionalKey(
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
  totalClicks: Schema.optionalKey(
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
  totalCommissionsCost: Schema.optionalKey(Schema.Number),
  totalConversions: Schema.optionalKey(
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
  totalConversionsCost: Schema.optionalKey(Schema.Number),
  totalConversionsValue: Schema.optionalKey(Schema.Number),
  totalHits: Schema.optionalKey(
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
  totalViews: Schema.optionalKey(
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
  uniqueClicks: Schema.optionalKey(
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
  uniqueHits: Schema.optionalKey(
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
  uniqueViews: Schema.optionalKey(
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

export type ApiCoreDtoTopsTopItem = Schema.Schema.Type<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  data: Schema.optionalKey(Schema.Array(ApiCoreDtoTopsTopItemSchema)),
  key: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoTopsTop = Schema.Schema.Type<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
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
  ReplaceId: Schema.optionalKey(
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

export type ApiCoreRequestsConversionPatchBody = Schema.Schema.Type<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = Schema.Struct({
  List: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsDatapointSchema)),
})

export type ApiCoreRequestsDatapointsBatch = Schema.Schema.Type<
  typeof ApiCoreRequestsDatapointsBatchSchema
>

export const ApiCoreRequestsDeleteBatchSchema = Schema.Struct({
  Entities: Schema.optionalKey(Schema.Array(ApiCoreDtoEntityUriLongSchema)),
})

export type ApiCoreRequestsDeleteBatch = Schema.Schema.Type<typeof ApiCoreRequestsDeleteBatchSchema>

export const ApiCoreRequestsGenericTextPatchSchema = Schema.Struct({
  Text: Schema.optionalKey(Schema.String),
})

export type ApiCoreRequestsGenericTextPatch = Schema.Schema.Type<
  typeof ApiCoreRequestsGenericTextPatchSchema
>

export const ApiCoreRequestsPatchBodySchema = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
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

export type ApiCoreRequestsPatchBody = Schema.Schema.Type<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = Schema.Struct({
  PatchRequests: Schema.optionalKey(Schema.Array(ApiCoreRequestsPatchBodySchema)),
})

export type ApiCoreRequestsPatchBodyBatch = Schema.Schema.Type<
  typeof ApiCoreRequestsPatchBodyBatchSchema
>

export const ApiCoreRequestsPermissionPatchRequestSchema = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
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
  Verb: Schema.optionalKey(Schema.String),
})

export type ApiCoreRequestsPermissionPatchRequest = Schema.Schema.Type<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = Schema.Struct({
  count: Schema.optionalKey(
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

export type ApiCoreResponsesCountResponce = Schema.Schema.Type<
  typeof ApiCoreResponsesCountResponceSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreDtoAggregatedAggregatedResultSchema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(ApiCoreDtoClickStreamHitSchema)),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit = Schema.Schema.Type<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(ApiCoreDtoGrantsGrantSchema)),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant = Schema.Schema.Type<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreResponsesEntityUriSystemInt64Schema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema
  >

export const ClickMeterInfrastructureValidationValidationFailureSchema = Schema.Struct({
  code: Schema.optionalKey(SystemObjectSchema),
  errorMessage: Schema.optionalKey(Schema.String),
  errorValue: Schema.optionalKey(SystemObjectSchema),
  property: Schema.optionalKey(Schema.String),
})

export type ClickMeterInfrastructureValidationValidationFailure = Schema.Schema.Type<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  Schema.Struct({
    entityData: Schema.optionalKey(ApiCoreDtoDatapointsDatapointSchema),
    errors: Schema.optionalKey(
      Schema.Array(ClickMeterInfrastructureValidationValidationFailureSchema),
    ),
    result: Schema.optionalKey(ApiCoreResponsesEntityUriSystemInt64Schema),
    status: Schema.optionalKey(Schema.String),
  })

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64 =
  Schema.Schema.Type<
    typeof ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema
  >

export const ApiKeySecurityScheme = {
  description: 'API Key Authentication',
  in: 'header',
  name: 'X-Clickmeter-AuthKey',
  type: 'apiKey',
}

export const ApiCoreDtoDatapointsDatapointRequestBody = {
  content: {
    'application/json': { schema: ApiCoreDtoDatapointsDatapointSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreDtoDatapointsDatapointSchema },
    'text/json': { schema: ApiCoreDtoDatapointsDatapointSchema },
  },
  description: 'The body of the datapoint',
  required: true,
}
export const ApiCoreDtoGroupsGroupRequestBody = {
  content: {
    'application/json': { schema: ApiCoreDtoGroupsGroupSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreDtoGroupsGroupSchema },
    'text/json': { schema: ApiCoreDtoGroupsGroupSchema },
  },
  description: 'The body of the group',
  required: true,
}
export const ApiCoreDtoRetargetingRetargetingScriptRequestBody = {
  content: {
    'application/json': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'application/xml': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'text/json': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'text/xml': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
  },
  description: 'The body of the retargeting script',
  required: true,
}
export const ApiCoreRequestsGenericTextPatchRequestBody = {
  content: {
    'application/json': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'application/xml': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'text/json': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'text/xml': { schema: ApiCoreRequestsGenericTextPatchSchema },
  },
  description: 'Patch requests',
  required: true,
}
export const ApiCoreRequestsPatchBodyRequestBody = {
  content: {
    'application/json': { schema: ApiCoreRequestsPatchBodySchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreRequestsPatchBodySchema },
    'application/xml': { schema: ApiCoreRequestsPatchBodySchema },
    'text/json': { schema: ApiCoreRequestsPatchBodySchema },
    'text/xml': { schema: ApiCoreRequestsPatchBodySchema },
  },
  description: 'The body patch',
  required: true,
}
export const ApiCoreRequestsPermissionPatchRequestRequestBody = {
  content: {
    'application/json': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'application/xml': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'text/json': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'text/xml': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
  },
  description: 'The patch permission request',
  required: true,
}
