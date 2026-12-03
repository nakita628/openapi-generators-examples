import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiCoreDtoAccountingConversionOptionsSchema = v.partial(
  v.object({
    hideComCost: v.boolean(),
    hideCost: v.boolean(),
    hideCount: v.boolean(),
    hideParams: v.boolean(),
    hideValue: v.boolean(),
    percentCommission: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    percentValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ApiCoreDtoAccountingConversionOptions = v.InferOutput<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = v.partial(
  v.object({ id: v.string(), name: v.string() }),
)

export type ApiCoreDtoAccountingDomainWhitelistEntry = v.InferOutput<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = v.partial(
  v.object({ allowAllGrants: v.boolean(), allowGroupCreation: v.boolean() }),
)

export type ApiCoreDtoAccountingExtendedGrants = v.InferOutput<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uri: v.string(),
  }),
)

export type ApiCoreResponsesEntityUriSystemInt64 = v.InferOutput<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = v.partial(
  v.object({
    DatapointType: v.string(),
    Entity: ApiCoreResponsesEntityUriSystemInt64Schema,
    EntityName: v.string(),
    EntityType: v.string(),
    Type: v.string(),
  }),
)

export type ApiCoreDtoGrantsGrant = v.InferOutput<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = v.partial(
  v.object({ hideReferrer: v.boolean() }),
)

export type ApiCoreDtoAccountingHitOptions = v.InferOutput<
  typeof ApiCoreDtoAccountingHitOptionsSchema
>

export const ApiCoreDtoAccountingGuestSchema = v.partial(
  v.object({
    apiKey: v.string(),
    conversionOptions: ApiCoreDtoAccountingConversionOptionsSchema,
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    currentGrant: ApiCoreDtoGrantsGrantSchema,
    dateFormat: v.string(),
    decimalSeparator: v.string(),
    email: v.string(),
    extendedGrants: ApiCoreDtoAccountingExtendedGrantsSchema,
    groupGrants: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hitOptions: ApiCoreDtoAccountingHitOptionsSchema,
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    key: v.string(),
    language: v.string(),
    loginCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
    notes: v.string(),
    numberGroupSeparator: v.string(),
    password: v.string(),
    timeFormat: v.picklist(['AmPm', 'H24']),
    timeZone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timeframeMinDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    timezonename: v.string(),
    tlGrants: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tpGrants: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    userName: v.string(),
  }),
)

export type ApiCoreDtoAccountingGuest = v.InferOutput<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = v.partial(
  v.object({ id: v.string(), ip: v.string() }),
)

export type ApiCoreDtoAccountingIpBlacklistEntry = v.InferOutput<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = v.partial(
  v.object({
    allowedPersonalDomains: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    allowedPersonalUrls: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    billingPeriodEnd: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    billingPeriodStart: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    bonusMonthlyEvents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maximumDatapoints: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maximumGuests: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    monthlyEvents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    price: v.number(),
    profileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recurring: v.boolean(),
    recurringPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    usedDatapoints: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    usedMonthlyEvents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ApiCoreDtoAccountingPlan = v.InferOutput<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = v.partial(
  v.object({
    boGoVal: v.string(),
    bonusClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    companyName: v.string(),
    companyRole: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    phone: v.string(),
    redirectOnly: v.boolean(),
    registrationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    timeframeMinDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    timezone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezonename: v.string(),
  }),
)

export type ApiCoreDtoAccountingUser = v.InferOutput<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = v.partial(v.object({}))

export type SystemObject = v.InferOutput<typeof SystemObjectSchema>

type ApiCoreDtoAggregatedAggregatedResultType = {
  activityDay?: string | undefined
  commissionsCost?: number | undefined
  conversionsCost?: number | undefined
  conversionsValue?: number | undefined
  convertedClicks?: number | undefined
  entityData?: v.InferOutput<typeof SystemObjectSchema> | undefined
  entityId?: string | undefined
  fromDay?: string | undefined
  hourlyBreakDown?: { [key: string]: ApiCoreDtoAggregatedAggregatedResultType } | undefined
  lastHitDate?: string | undefined
  spiderHitsCount?: number | undefined
  toDay?: string | undefined
  totalClicks?: number | undefined
  totalViews?: number | undefined
  uniqueClicks?: number | undefined
  uniqueConversions?: number | undefined
  uniqueViews?: number | undefined
}

export const ApiCoreDtoAggregatedAggregatedResultSchema: v.GenericSchema<ApiCoreDtoAggregatedAggregatedResultType> =
  v.partial(
    v.object({
      activityDay: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      commissionsCost: v.number(),
      conversionsCost: v.number(),
      conversionsValue: v.number(),
      convertedClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      entityData: SystemObjectSchema,
      entityId: v.string(),
      fromDay: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      hourlyBreakDown: v.record(
        v.string(),
        v.lazy(() => ApiCoreDtoAggregatedAggregatedResultSchema),
      ),
      lastHitDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      spiderHitsCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      toDay: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      totalClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalViews: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueConversions: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueViews: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )

export type ApiCoreDtoAggregatedAggregatedResult = v.InferOutput<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = v.partial(
  v.object({
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    result: v.array(ApiCoreDtoAggregatedAggregatedResultSchema),
  }),
)

export type ApiCoreDtoAggregatedAggregatedSummaryResult = v.InferOutput<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = v.partial(
  v.object({
    browserType: v.string(),
    familyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    familyName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitBrowserInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = v.partial(
  v.object({
    accessTime: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    comcost: v.number(),
    cost: v.number(),
    date: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    deleted: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    parameter: v.string(),
    value: v.number(),
  }),
)

export type ApiCoreDtoClickStreamHitConversionInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = v.partial(
  v.object({
    datapoints: v.array(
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
    ),
    groups: v.array(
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
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoTagsTag = v.InferOutput<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    datapointFavourite: v.boolean(),
    datapointId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    datapointName: v.string(),
    datapointTitle: v.string(),
    datapointType: v.string(),
    destinationUrl: v.string(),
    groupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groupName: v.string(),
    isABTest: v.boolean(),
    isPrivateShared: v.boolean(),
    isPublic: v.boolean(),
    notes: v.string(),
    status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
    tags: v.array(ApiCoreDtoTagsTagSchema),
    trackingCode: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitDatapointInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = v.partial(
  v.object({
    areacode: v.string(),
    city: v.string(),
    country: v.string(),
    latitude: v.number(),
    longitude: v.number(),
    metrocode: v.string(),
    organization: v.string(),
    postalcode: v.string(),
    region: v.string(),
    regionName: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitLocationInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = v.partial(
  v.object({
    familyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    familyName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitOsInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitOsInfoSchema
>

export const ApiCoreDtoClickStreamHitSourceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    param: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitSource = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitSourceSchema
>

export const ApiCoreDtoClickStreamHitSchema = v.partial(
  v.object({
    accessTime: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    browser: ApiCoreDtoClickStreamHitBrowserInfoSchema,
    clientLanguage: v.string(),
    conversion1: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion2: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion3: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion4: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion5: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversions: v.array(ApiCoreDtoClickStreamHitConversionInfoSchema),
    entity: ApiCoreDtoClickStreamHitDatapointInfoSchema,
    ip: v.string(),
    isProxy: v.string(),
    isSpider: v.string(),
    isUnique: v.string(),
    location: ApiCoreDtoClickStreamHitLocationInfoSchema,
    org: v.string(),
    os: ApiCoreDtoClickStreamHitOsInfoSchema,
    queryParams: v.string(),
    realDestinationUrl: v.string(),
    referer: v.string(),
    source: ApiCoreDtoClickStreamHitSourceSchema,
    type: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHit = v.InferOutput<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = v.partial(
  v.object({ hits: v.array(ApiCoreDtoClickStreamHitSchema), lastKey: v.string() }),
)

export type ApiCoreDtoClickStreamHitListPage = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitListPageSchema
>

export const ApiCoreDtoConversionsConversionSchema = v.partial(
  v.object({
    code: v.string(),
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    deleted: v.boolean(),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    protocol: v.picklist(['Http', 'Https']),
    value: v.number(),
  }),
)

export type ApiCoreDtoConversionsConversion = v.InferOutput<
  typeof ApiCoreDtoConversionsConversionSchema
>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = v.partial(
  v.object({
    emailDestinationUrl: v.string(),
    mobileDestinationUrl: v.string(),
    spidersDestinationUrl: v.string(),
  }),
)

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = v.partial(
  v.object({ url: v.string() }),
)

export type ApiCoreDtoDatapointsMultipleDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoDatapointsDatapointRetargetingInfo = v.InferOutput<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = v.partial(
  v.object({ firstDestinationUrl: v.string() }),
)

export type ApiCoreDtoDatapointsUniqueDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = v.partial(
  v.object({ languageCode: v.string(), url: v.string() }),
)

export type ApiCoreDtoDatapointsUrlByLanguageItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = v.partial(
  v.object({ nation: v.string(), url: v.string() }),
)

export type ApiCoreDtoDatapointsUrlByNationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = v.partial(
  v.object({
    url: v.string(),
    weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ApiCoreDtoDatapointsWeightedDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = v.partial(
  v.object({
    appendQuery: v.boolean(),
    browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
    destinationMode: v.picklist([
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
    domainId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    encodeUrl: v.boolean(),
    expirationClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    expirationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    firstUrl: v.string(),
    goDomainId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hideUrl: v.boolean(),
    hideUrlTitle: v.string(),
    isABTest: v.boolean(),
    password: v.string(),
    pauseAfterClicksExpiration: v.boolean(),
    pauseAfterDateExpiration: v.boolean(),
    randomDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
    referrerClean: v.picklist(['None', 'Clean', 'Myself']),
    scripts: v.array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema),
    sequentialDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    spilloverDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
    url: v.string(),
    urlAfterClicksExpiration: v.string(),
    urlAfterDateExpiration: v.string(),
    urlsByLanguage: v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
    urlsByNation: v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
    weightedDestinationItems: v.array(ApiCoreDtoDatapointsWeightedDestinationItemSchema),
  }),
)

export type ApiCoreDtoDatapointsTrackingLinkSpecifics = v.InferOutput<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = v.partial(
  v.object({ parameterNote: v.string() }),
)

export type ApiCoreDtoDatapointsTrackingPixelSpecifics = v.InferOutput<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    encodeIp: v.boolean(),
    fifthConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fifthConversionName: v.string(),
    firstConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    firstConversionName: v.string(),
    fourthConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fourthConversionName: v.string(),
    groupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groupName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isPublic: v.boolean(),
    isSecured: v.boolean(),
    lightTracking: v.boolean(),
    name: v.string(),
    notes: v.string(),
    preferred: v.boolean(),
    redirectOnly: v.boolean(),
    secondConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    secondConversionName: v.string(),
    status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
    tags: v.array(ApiCoreDtoTagsTagSchema),
    thirdConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    thirdConversionName: v.string(),
    title: v.string(),
    trackingCode: v.string(),
    type: v.picklist(['TrackingLink', 'TrackingPixel']),
    typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
    typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
    writePermited: v.boolean(),
  }),
)

export type ApiCoreDtoDatapointsDatapoint = v.InferOutput<
  typeof ApiCoreDtoDatapointsDatapointSchema
>

export const ApiCoreDtoDomainsDomainSchema = v.partial(
  v.object({
    custom404: v.string(),
    customHomepage: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    type: v.picklist(['System', 'Go', 'Dedicated', 'Personal']),
  }),
)

export type ApiCoreDtoDomainsDomain = v.InferOutput<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uri: v.string(),
  }),
)

export type ApiCoreDtoEntityUriLong = v.InferOutput<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    deleted: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isPublic: v.boolean(),
    name: v.string(),
    notes: v.string(),
    preferred: v.boolean(),
    redirectOnly: v.boolean(),
    tags: v.array(ApiCoreDtoTagsTagSchema),
    writePermited: v.boolean(),
  }),
)

export type ApiCoreDtoGroupsGroup = v.InferOutput<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    script: v.string(),
  }),
)

export type ApiCoreDtoRetargetingRetargetingScript = v.InferOutput<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = v.partial(
  v.object({
    entityData: SystemObjectSchema,
    id: v.string(),
    lastHitDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    spiderClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    spiderHits: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    spiderViews: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalCommissionsCost: v.number(),
    totalConversions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalConversionsCost: v.number(),
    totalConversionsValue: v.number(),
    totalHits: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalViews: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uniqueClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uniqueHits: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uniqueViews: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ApiCoreDtoTopsTopItem = v.InferOutput<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    data: v.array(ApiCoreDtoTopsTopItemSchema),
    key: v.string(),
  }),
)

export type ApiCoreDtoTopsTop = v.InferOutput<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = v.partial(
  v.object({
    Action: v.string(),
    Id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ReplaceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ApiCoreRequestsConversionPatchBody = v.InferOutput<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = v.partial(
  v.object({ List: v.array(ApiCoreDtoDatapointsDatapointSchema) }),
)

export type ApiCoreRequestsDatapointsBatch = v.InferOutput<
  typeof ApiCoreRequestsDatapointsBatchSchema
>

export const ApiCoreRequestsDeleteBatchSchema = v.partial(
  v.object({ Entities: v.array(ApiCoreDtoEntityUriLongSchema) }),
)

export type ApiCoreRequestsDeleteBatch = v.InferOutput<typeof ApiCoreRequestsDeleteBatchSchema>

export const ApiCoreRequestsGenericTextPatchSchema = v.partial(v.object({ Text: v.string() }))

export type ApiCoreRequestsGenericTextPatch = v.InferOutput<
  typeof ApiCoreRequestsGenericTextPatchSchema
>

export const ApiCoreRequestsPatchBodySchema = v.partial(
  v.object({
    Action: v.string(),
    Id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ApiCoreRequestsPatchBody = v.InferOutput<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = v.partial(
  v.object({ PatchRequests: v.array(ApiCoreRequestsPatchBodySchema) }),
)

export type ApiCoreRequestsPatchBodyBatch = v.InferOutput<
  typeof ApiCoreRequestsPatchBodyBatchSchema
>

export const ApiCoreRequestsPermissionPatchRequestSchema = v.partial(
  v.object({
    Action: v.string(),
    Id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Verb: v.string(),
  }),
)

export type ApiCoreRequestsPermissionPatchRequest = v.InferOutput<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = v.partial(
  v.object({
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ApiCoreResponsesCountResponce = v.InferOutput<
  typeof ApiCoreResponsesCountResponceSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  v.partial(v.object({ entities: v.array(ApiCoreDtoAccountingDomainWhitelistEntrySchema) }))

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry =
  v.InferOutput<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoAccountingIpBlacklistEntrySchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoAggregatedAggregatedResultSchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoClickStreamHitSchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoGrantsGrantSchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = v.partial(
  v.object({ entities: v.array(ApiCoreResponsesEntityUriSystemInt64Schema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema
>

export const ClickMeterInfrastructureValidationValidationFailureSchema = v.partial(
  v.object({
    code: SystemObjectSchema,
    errorMessage: v.string(),
    errorValue: SystemObjectSchema,
    property: v.string(),
  }),
)

export type ClickMeterInfrastructureValidationValidationFailure = v.InferOutput<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  v.partial(
    v.object({
      entityData: ApiCoreDtoDatapointsDatapointSchema,
      errors: v.array(ClickMeterInfrastructureValidationValidationFailureSchema),
      result: ApiCoreResponsesEntityUriSystemInt64Schema,
      status: v.string(),
    }),
  )

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64 =
  v.InferOutput<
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

export const getAccountHandler = defineHandler({ response: ApiCoreDtoAccountingUserSchema })

export const postAccountHandler = defineHandler({
  form: v.partial(
    v.object({
      boGoVal: v.string(),
      bonusClicks: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      companyName: v.string(),
      companyRole: v.string(),
      email: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      phone: v.string(),
      redirectOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      registrationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      timeframeMinDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      timezone: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      timezonename: v.string(),
    }),
  ),
  json: ApiCoreDtoAccountingUserSchema,
  response: ApiCoreDtoAccountingUserSchema,
})

export const getAccountDomainwhitelistHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
})

export const postAccountDomainwhitelistHandler = defineHandler({
  form: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  json: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  response: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
})

export const deleteAccountDomainwhitelistWhitelistIdHandler = defineHandler({
  param: v.object({ whitelistId: v.string() }),
  response: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
})

export const getAccountGuestsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sortBy: v.string(),
      sortDirection: v.picklist(['asc', 'desc']),
      textSearch: v.string(),
    }),
  ),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postAccountGuestsHandler = defineHandler({
  form: v.partial(
    v.object({
      apiKey: v.string(),
      conversionOptions: v.partial(
        v.object({
          hideComCost: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideCost: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideCount: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideParams: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideValue: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          percentCommission: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          percentValue: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      currentGrant: v.partial(
        v.object({
          DatapointType: v.string(),
          Entity: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              uri: v.string(),
            }),
          ),
          EntityName: v.string(),
          EntityType: v.string(),
          Type: v.string(),
        }),
      ),
      dateFormat: v.string(),
      decimalSeparator: v.string(),
      email: v.string(),
      extendedGrants: v.partial(
        v.object({
          allowAllGrants: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          allowGroupCreation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
      groupGrants: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      hitOptions: v.partial(
        v.object({
          hideReferrer: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      key: v.string(),
      language: v.string(),
      loginCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      name: v.string(),
      notes: v.string(),
      numberGroupSeparator: v.string(),
      password: v.string(),
      timeFormat: v.picklist(['AmPm', 'H24']),
      timeZone: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      timeframeMinDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      timezonename: v.string(),
      tlGrants: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tpGrants: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      userName: v.string(),
    }),
  ),
  json: ApiCoreDtoAccountingGuestSchema,
  response: ApiCoreDtoAccountingGuestSchema,
})

export const getAccountGuestsCountHandler = defineHandler({
  query: v.partial(v.object({ textSearch: v.string() })),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getAccountGuestsGuestIdHandler = defineHandler({
  param: v.object({
    guestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreDtoAccountingGuestSchema,
})

export const postAccountGuestsGuestIdHandler = defineHandler({
  param: v.object({
    guestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      apiKey: v.string(),
      conversionOptions: v.partial(
        v.object({
          hideComCost: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideCost: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideCount: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideParams: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideValue: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          percentCommission: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          percentValue: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      currentGrant: v.partial(
        v.object({
          DatapointType: v.string(),
          Entity: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              uri: v.string(),
            }),
          ),
          EntityName: v.string(),
          EntityType: v.string(),
          Type: v.string(),
        }),
      ),
      dateFormat: v.string(),
      decimalSeparator: v.string(),
      email: v.string(),
      extendedGrants: v.partial(
        v.object({
          allowAllGrants: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          allowGroupCreation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
      groupGrants: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      hitOptions: v.partial(
        v.object({
          hideReferrer: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      key: v.string(),
      language: v.string(),
      loginCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      name: v.string(),
      notes: v.string(),
      numberGroupSeparator: v.string(),
      password: v.string(),
      timeFormat: v.picklist(['AmPm', 'H24']),
      timeZone: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      timeframeMinDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      timezonename: v.string(),
      tlGrants: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tpGrants: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      userName: v.string(),
    }),
  ),
  json: ApiCoreDtoAccountingGuestSchema,
  response: ApiCoreDtoAccountingGuestSchema,
})

export const deleteAccountGuestsGuestIdHandler = defineHandler({
  param: v.object({
    guestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getAccountGuestsGuestIdPermissionsHandler = defineHandler({
  param: v.object({
    guestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      entityType: v.picklist(['datapoint', 'group']),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      type: v.picklist(['r', 'w']),
      entityId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
})

export const getAccountGuestsGuestIdPermissionsCountHandler = defineHandler({
  param: v.object({
    guestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      entityType: v.picklist(['datapoint', 'group']),
      type: v.picklist(['r', 'w']),
      entityId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: v.object({
    guestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.picklist(['datapoint', 'group']),
  }),
  form: v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Verb: v.string(),
    }),
  ),
  json: ApiCoreRequestsPermissionPatchRequestSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: v.object({
    guestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.picklist(['datapoint', 'group']),
  }),
  form: v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Verb: v.string(),
    }),
  ),
  json: ApiCoreRequestsPermissionPatchRequestSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getAccountIpblacklistHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
})

export const postAccountIpblacklistHandler = defineHandler({
  form: ApiCoreDtoAccountingIpBlacklistEntrySchema,
  json: ApiCoreDtoAccountingIpBlacklistEntrySchema,
  response: ApiCoreDtoAccountingIpBlacklistEntrySchema,
})

export const deleteAccountIpblacklistBlacklistIdHandler = defineHandler({
  param: v.object({ blacklistId: v.string() }),
  response: ApiCoreDtoAccountingIpBlacklistEntrySchema,
})

export const getAccountPlanHandler = defineHandler({ response: ApiCoreDtoAccountingPlanSchema })

export const getAggregatedHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    hourly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onlyFavorites: v.optional(v.string()),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getAggregatedListHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    groupBy: v.optional(v.picklist(['week', 'month'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getAggregatedSummaryConversionsHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    status: v.optional(v.picklist(['deleted', 'active'])),
    sortBy: v.optional(v.string()),
    sortDirection: v.optional(v.picklist(['asc', 'desc'])),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    textSearch: v.optional(v.string()),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getAggregatedSummaryDatapointsHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    type: v.picklist(['tp', 'tl']),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(v.string()),
    sortDirection: v.optional(v.picklist(['asc', 'desc'])),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    groupId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    textSearch: v.optional(v.string()),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getAggregatedSummaryGroupsHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    status: v.optional(v.picklist(['deleted', 'active'])),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(v.string()),
    sortDirection: v.optional(v.picklist(['asc', 'desc'])),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    textSearch: v.optional(v.string()),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getClickstreamHandler = defineHandler({
  query: v.object({
    group: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    datapoint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    conversion: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    filter: v.optional(v.picklist(['', 'spiders', 'uniques', 'nonuniques', 'conversions'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
})

export const getConversionsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      status: v.picklist(['deleted', 'active']),
      textSearch: v.string(),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postConversionsHandler = defineHandler({
  form: v.partial(
    v.object({
      code: v.string(),
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      description: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      protocol: v.picklist(['Http', 'Https']),
      value: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  json: ApiCoreDtoConversionsConversionSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsAggregatedListHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    status: v.optional(v.picklist(['deleted', 'active'])),
    groupBy: v.optional(v.picklist(['week', 'month'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getConversionsCountHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.picklist(['deleted', 'active']),
      textSearch: v.string(),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getConversionsConversionIdHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreDtoConversionsConversionSchema,
})

export const postConversionsConversionIdHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      code: v.string(),
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      description: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      protocol: v.picklist(['Http', 'Https']),
      value: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  json: ApiCoreDtoConversionsConversionSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteConversionsConversionIdHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsConversionIdAggregatedHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hourly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getConversionsConversionIdAggregatedListHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    groupBy: v.optional(v.picklist(['week', 'month'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getConversionsConversionIdDatapointsHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      type: v.picklist(['tp', 'tl']),
      status: v.picklist(['deleted', 'active', 'paused', 'spam']),
      tags: v.string(),
      textSearch: v.string(),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const putConversionsConversionIdDatapointsBatchPatchHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      PatchRequests: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              Action: v.string(),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            }),
          ),
        ),
      ),
    }),
  ),
  json: ApiCoreRequestsPatchBodyBatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsConversionIdDatapointsCountHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      type: v.string(),
      status: v.string(),
      tags: v.string(),
      textSearch: v.string(),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putConversionsConversionIdDatapointsPatchHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ReplaceId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: ApiCoreRequestsConversionPatchBodySchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsConversionIdHitsHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeframe: v.picklist([
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'custom',
    ]),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    offset: v.optional(v.string()),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const putConversionsConversionIdNotesHandler = defineHandler({
  param: v.object({
    conversionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    type: v.optional(v.picklist(['tp', 'tl'])),
    status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
    tags: v.optional(v.string()),
    textSearch: v.optional(v.string()),
    onlyFavorites: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(v.string()),
    sortDirection: v.optional(v.picklist(['asc', 'desc'])),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postDatapointsHandler = defineHandler({
  form: v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      encodeIp: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      fifthConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fifthConversionName: v.string(),
      firstConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      firstConversionName: v.string(),
      fourthConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fourthConversionName: v.string(),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupName: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isPublic: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isSecured: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      lightTracking: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      notes: v.string(),
      preferred: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      redirectOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      secondConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      secondConversionName: v.string(),
      status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              datapoints: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              groups: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              name: v.string(),
            }),
          ),
        ),
      ),
      thirdConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      thirdConversionName: v.string(),
      title: v.string(),
      trackingCode: v.string(),
      type: v.picklist(['TrackingLink', 'TrackingPixel']),
      typeTL: v.partial(
        v.object({
          appendQuery: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          destinationMode: v.picklist([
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
          domainId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          encodeUrl: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expirationClicks: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          expirationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          firstUrl: v.string(),
          goDomainId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          hideUrl: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideUrlTitle: v.string(),
          isABTest: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          password: v.string(),
          pauseAfterClicksExpiration: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pauseAfterDateExpiration: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          randomDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
          referrerClean: v.picklist(['None', 'Clean', 'Myself']),
          scripts: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  name: v.string(),
                }),
              ),
            ),
          ),
          sequentialDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          spilloverDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          url: v.string(),
          urlAfterClicksExpiration: v.string(),
          urlAfterDateExpiration: v.string(),
          urlsByLanguage: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
          ),
          urlsByNation: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
          ),
          weightedDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  url: v.string(),
                  weight: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
        }),
      ),
      typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      writePermited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ApiCoreDtoDatapointsDatapointSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsAggregatedHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    type: v.optional(v.picklist(['tp', 'tl'])),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    hourly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getDatapointsAggregatedListHandler = defineHandler({
  query: v.object({
    type: v.picklist(['tp', 'tl']),
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    groupBy: v.optional(v.picklist(['week', 'month'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const putDatapointsBatchHandler = defineHandler({
  form: v.partial(
    v.object({
      List: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              creationDate: v.pipe(
                v.string(),
                v.description(' (A date in "YmdHis" format)'),
                v.metadata({ examples: ['20120203120530'] }),
              ),
              encodeIp: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              fifthConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              fifthConversionName: v.string(),
              firstConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              firstConversionName: v.string(),
              fourthConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              fourthConversionName: v.string(),
              groupId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              groupName: v.string(),
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              isPublic: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              isSecured: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              lightTracking: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              name: v.string(),
              notes: v.string(),
              preferred: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              redirectOnly: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              secondConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              secondConversionName: v.string(),
              status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
              tags: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      datapoints: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      groups: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      name: v.string(),
                    }),
                  ),
                ),
              ),
              thirdConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              thirdConversionName: v.string(),
              title: v.string(),
              trackingCode: v.string(),
              type: v.picklist(['TrackingLink', 'TrackingPixel']),
              typeTL: v.partial(
                v.object({
                  appendQuery: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
                  destinationMode: v.picklist([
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
                  domainId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  encodeUrl: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  expirationClicks: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  expirationDate: v.pipe(
                    v.string(),
                    v.description(' (A date in "YmdHis" format)'),
                    v.metadata({ examples: ['20120203120530'] }),
                  ),
                  firstUrl: v.string(),
                  goDomainId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  hideUrl: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  hideUrlTitle: v.string(),
                  isABTest: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  password: v.string(),
                  pauseAfterClicksExpiration: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  pauseAfterDateExpiration: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  randomDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  ),
                  redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
                  referrerClean: v.picklist(['None', 'Clean', 'Myself']),
                  scripts: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          name: v.string(),
                        }),
                      ),
                    ),
                  ),
                  sequentialDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  ),
                  spilloverDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  ),
                  uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
                  url: v.string(),
                  urlAfterClicksExpiration: v.string(),
                  urlAfterDateExpiration: v.string(),
                  urlsByLanguage: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
                  ),
                  urlsByNation: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
                  ),
                  weightedDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          url: v.string(),
                          weight: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
              typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
              writePermited: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
        ),
      ),
    }),
  ),
  json: ApiCoreRequestsDatapointsBatchSchema,
  response: ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
})

export const postDatapointsBatchHandler = defineHandler({
  form: v.partial(
    v.object({
      List: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              creationDate: v.pipe(
                v.string(),
                v.description(' (A date in "YmdHis" format)'),
                v.metadata({ examples: ['20120203120530'] }),
              ),
              encodeIp: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              fifthConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              fifthConversionName: v.string(),
              firstConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              firstConversionName: v.string(),
              fourthConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              fourthConversionName: v.string(),
              groupId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              groupName: v.string(),
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              isPublic: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              isSecured: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              lightTracking: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              name: v.string(),
              notes: v.string(),
              preferred: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              redirectOnly: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              secondConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              secondConversionName: v.string(),
              status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
              tags: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      datapoints: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      groups: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      name: v.string(),
                    }),
                  ),
                ),
              ),
              thirdConversionId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              thirdConversionName: v.string(),
              title: v.string(),
              trackingCode: v.string(),
              type: v.picklist(['TrackingLink', 'TrackingPixel']),
              typeTL: v.partial(
                v.object({
                  appendQuery: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
                  destinationMode: v.picklist([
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
                  domainId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  encodeUrl: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  expirationClicks: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  expirationDate: v.pipe(
                    v.string(),
                    v.description(' (A date in "YmdHis" format)'),
                    v.metadata({ examples: ['20120203120530'] }),
                  ),
                  firstUrl: v.string(),
                  goDomainId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  hideUrl: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  hideUrlTitle: v.string(),
                  isABTest: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  password: v.string(),
                  pauseAfterClicksExpiration: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  pauseAfterDateExpiration: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  randomDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  ),
                  redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
                  referrerClean: v.picklist(['None', 'Clean', 'Myself']),
                  scripts: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          name: v.string(),
                        }),
                      ),
                    ),
                  ),
                  sequentialDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  ),
                  spilloverDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  ),
                  uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
                  url: v.string(),
                  urlAfterClicksExpiration: v.string(),
                  urlAfterDateExpiration: v.string(),
                  urlsByLanguage: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
                  ),
                  urlsByNation: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
                  ),
                  weightedDestinationItems: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          url: v.string(),
                          weight: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
              typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
              writePermited: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
        ),
      ),
    }),
  ),
  json: ApiCoreRequestsDatapointsBatchSchema,
  response: ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
})

export const deleteDatapointsBatchHandler = defineHandler({
  form: v.partial(
    v.object({
      Entities: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              uri: v.string(),
            }),
          ),
        ),
      ),
    }),
  ),
  json: ApiCoreRequestsDeleteBatchSchema,
  response: ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
})

export const getDatapointsCountHandler = defineHandler({
  query: v.partial(
    v.object({
      type: v.picklist(['tp', 'tl']),
      status: v.picklist(['deleted', 'active', 'paused', 'spam']),
      tags: v.string(),
      textSearch: v.string(),
      onlyFavorites: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getDatapointsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreDtoDatapointsDatapointSchema,
})

export const postDatapointsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      encodeIp: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      fifthConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fifthConversionName: v.string(),
      firstConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      firstConversionName: v.string(),
      fourthConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fourthConversionName: v.string(),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupName: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isPublic: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isSecured: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      lightTracking: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      notes: v.string(),
      preferred: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      redirectOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      secondConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      secondConversionName: v.string(),
      status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              datapoints: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              groups: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              name: v.string(),
            }),
          ),
        ),
      ),
      thirdConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      thirdConversionName: v.string(),
      title: v.string(),
      trackingCode: v.string(),
      type: v.picklist(['TrackingLink', 'TrackingPixel']),
      typeTL: v.partial(
        v.object({
          appendQuery: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          destinationMode: v.picklist([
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
          domainId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          encodeUrl: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expirationClicks: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          expirationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          firstUrl: v.string(),
          goDomainId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          hideUrl: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideUrlTitle: v.string(),
          isABTest: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          password: v.string(),
          pauseAfterClicksExpiration: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pauseAfterDateExpiration: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          randomDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
          referrerClean: v.picklist(['None', 'Clean', 'Myself']),
          scripts: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  name: v.string(),
                }),
              ),
            ),
          ),
          sequentialDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          spilloverDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          url: v.string(),
          urlAfterClicksExpiration: v.string(),
          urlAfterDateExpiration: v.string(),
          urlsByLanguage: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
          ),
          urlsByNation: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
          ),
          weightedDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  url: v.string(),
                  weight: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
        }),
      ),
      typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      writePermited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ApiCoreDtoDatapointsDatapointSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteDatapointsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsIdAggregatedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    hourly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getDatapointsIdAggregatedListHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    groupBy: v.optional(v.picklist(['week', 'month'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const putDatapointsIdFavouriteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsIdHitsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeframe: v.picklist([
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'custom',
    ]),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    offset: v.optional(v.string()),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const putDatapointsIdNotesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDomainsHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    type: v.optional(v.picklist(['system', 'go', 'personal', 'dedicated']), 'system'),
    name: v.optional(v.string()),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postDomainsHandler = defineHandler({
  form: v.partial(
    v.object({
      custom404: v.string(),
      customHomepage: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      type: v.picklist(['System', 'Go', 'Dedicated', 'Personal']),
    }),
  ),
  json: ApiCoreDtoDomainsDomainSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDomainsCountHandler = defineHandler({
  query: v.object({
    type: v.optional(v.picklist(['system', 'go', 'personal', 'dedicated']), 'system'),
    name: v.optional(v.string()),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getDomainsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreDtoDomainsDomainSchema,
})

export const postDomainsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      custom404: v.string(),
      customHomepage: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      type: v.picklist(['System', 'Go', 'Dedicated', 'Personal']),
    }),
  ),
  json: ApiCoreDtoDomainsDomainSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteDomainsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    status: v.optional(v.picklist(['deleted', 'active'])),
    tags: v.optional(v.string()),
    textSearch: v.optional(v.string()),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
    write: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postGroupsHandler = defineHandler({
  form: v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isPublic: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      notes: v.string(),
      preferred: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      redirectOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              datapoints: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              groups: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              name: v.string(),
            }),
          ),
        ),
      ),
      writePermited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ApiCoreDtoGroupsGroupSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsAggregatedHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    hourly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    status: v.optional(v.picklist(['deleted', 'active'])),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsAggregatedListHandler = defineHandler({
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    status: v.optional(v.string()),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    groupBy: v.optional(v.picklist(['deleted', 'active'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsCountHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.picklist(['deleted', 'active']),
      tags: v.string(),
      textSearch: v.string(),
      createdAfter: v.string(),
      createdBefore: v.string(),
      write: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreDtoGroupsGroupSchema,
})

export const postGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isPublic: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      notes: v.string(),
      preferred: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      redirectOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              datapoints: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              groups: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              name: v.string(),
            }),
          ),
        ),
      ),
      writePermited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ApiCoreDtoGroupsGroupSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsIdAggregatedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    hourly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsIdAggregatedListHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    groupBy: v.optional(v.picklist(['week', 'month'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsIdAggregatedSummaryHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeFrame: v.picklist([
      'today',
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'last12months',
      'lastyear',
      'currentyear',
      'beginning',
      'custom',
    ]),
    type: v.optional(v.picklist(['tp', 'tl'])),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    status: v.optional(v.picklist(['deleted', 'active'])),
    tag: v.optional(v.string()),
    favourite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(v.string()),
    sortDirection: v.optional(v.picklist(['asc', 'desc'])),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    textSearch: v.optional(v.string()),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getGroupsIdDatapointsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    type: v.optional(v.picklist(['tp', 'tl'])),
    status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
    tags: v.optional(v.string()),
    textSearch: v.optional(v.string()),
    onlyFavorites: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(v.string()),
    sortDirection: v.optional(v.picklist(['asc', 'desc'])),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postGroupsIdDatapointsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      encodeIp: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      fifthConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fifthConversionName: v.string(),
      firstConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      firstConversionName: v.string(),
      fourthConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fourthConversionName: v.string(),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupName: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isPublic: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isSecured: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      lightTracking: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      notes: v.string(),
      preferred: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      redirectOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      secondConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      secondConversionName: v.string(),
      status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              datapoints: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              groups: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              name: v.string(),
            }),
          ),
        ),
      ),
      thirdConversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      thirdConversionName: v.string(),
      title: v.string(),
      trackingCode: v.string(),
      type: v.picklist(['TrackingLink', 'TrackingPixel']),
      typeTL: v.partial(
        v.object({
          appendQuery: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          destinationMode: v.picklist([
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
          domainId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          encodeUrl: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expirationClicks: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          expirationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          firstUrl: v.string(),
          goDomainId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          hideUrl: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hideUrlTitle: v.string(),
          isABTest: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          password: v.string(),
          pauseAfterClicksExpiration: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pauseAfterDateExpiration: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          randomDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
          referrerClean: v.picklist(['None', 'Clean', 'Myself']),
          scripts: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  name: v.string(),
                }),
              ),
            ),
          ),
          sequentialDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          spilloverDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          ),
          uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          url: v.string(),
          urlAfterClicksExpiration: v.string(),
          urlAfterDateExpiration: v.string(),
          urlsByLanguage: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
          ),
          urlsByNation: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
          ),
          weightedDestinationItems: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  url: v.string(),
                  weight: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
        }),
      ),
      typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      writePermited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ApiCoreDtoDatapointsDatapointSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsIdDatapointsCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      type: v.picklist(['tp', 'tl']),
      status: v.picklist(['deleted', 'active', 'paused', 'spam']),
      tags: v.string(),
      textSearch: v.string(),
      onlyFavorites: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putGroupsIdFavouriteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsIdHitsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    timeframe: v.picklist([
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'custom',
    ]),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    offset: v.optional(v.string()),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const putGroupsIdNotesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getHitsHandler = defineHandler({
  query: v.object({
    timeframe: v.picklist([
      'yesterday',
      'last7',
      'last30',
      'lastmonth',
      'currentmonth',
      'previousmonth',
      'last90',
      'last120',
      'last180',
      'custom',
    ]),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    offset: v.optional(v.string()),
    fromDay: v.optional(v.string()),
    toDay: v.optional(v.string()),
    filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const getMeHandler = defineHandler({ response: ApiCoreDtoAccountingUserSchema })

export const getMePlanHandler = defineHandler({ response: ApiCoreDtoAccountingPlanSchema })

export const getRetargetingHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postRetargetingHandler = defineHandler({
  form: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      script: v.string(),
    }),
  ),
  json: ApiCoreDtoRetargetingRetargetingScriptSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getRetargetingCountHandler = defineHandler({
  response: ApiCoreResponsesCountResponceSchema,
})

export const getRetargetingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreDtoRetargetingRetargetingScriptSchema,
})

export const postRetargetingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      script: v.string(),
    }),
  ),
  json: ApiCoreDtoRetargetingRetargetingScriptSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteRetargetingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getRetargetingIdDatapointsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
    tags: v.optional(v.string()),
    textSearch: v.optional(v.string()),
    onlyFavorites: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(v.string()),
    sortDirection: v.optional(v.picklist(['asc', 'desc'])),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getRetargetingIdDatapointsCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      status: v.picklist(['deleted', 'active', 'paused', 'spam']),
      tags: v.string(),
      textSearch: v.string(),
      onlyFavorites: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getTagsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    name: v.optional(v.string()),
    datapoints: v.optional(v.string()),
    groups: v.optional(v.string()),
    type: v.optional(v.picklist(['tp', 'tl', 'dp', 'gr'])),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postTagsHandler = defineHandler({
  form: v.partial(
    v.object({
      datapoints: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      groups: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  json: ApiCoreDtoTagsTagSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsCountHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      datapoints: v.string(),
      groups: v.string(),
      type: v.picklist(['tp', 'tl', 'dp', 'gr']),
    }),
  ),
  response: SystemObjectSchema,
})

export const getTagsTagIdHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreDtoTagsTagSchema,
})

export const deleteTagsTagIdHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: SystemObjectSchema,
})

export const getTagsTagIdDatapointsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    type: v.optional(v.picklist(['tp', 'tl'])),
    status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
    textSearch: v.optional(v.string()),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteTagsTagIdDatapointsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsTagIdDatapointsCountHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      type: v.picklist(['tp', 'tl']),
      status: v.picklist(['deleted', 'active', 'paused', 'spam']),
      textSearch: v.string(),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putTagsTagIdDatapointsPatchHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: ApiCoreRequestsPatchBodySchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsTagIdGroupsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    status: v.optional(v.picklist(['deleted', 'active'])),
    textSearch: v.optional(v.string()),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteTagsTagIdGroupsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsTagIdGroupsCountHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      status: v.picklist(['deleted', 'active']),
      textSearch: v.string(),
      createdAfter: v.string(),
      createdBefore: v.string(),
    }),
  ),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putTagsTagIdGroupsPatchHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: ApiCoreRequestsPatchBodySchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const putTagsTagIdNameHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})
