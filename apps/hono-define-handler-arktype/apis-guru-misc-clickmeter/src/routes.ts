import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ApiCoreDtoAccountingConversionOptionsSchema = type({
  'hideComCost?': 'boolean',
  'hideCost?': 'boolean',
  'hideCount?': 'boolean',
  'hideParams?': 'boolean',
  'hideValue?': 'boolean',
  'percentCommission?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'percentValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ApiCoreDtoAccountingConversionOptions =
  typeof ApiCoreDtoAccountingConversionOptionsSchema.infer

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = type({
  'id?': 'string',
  'name?': 'string',
})

export type ApiCoreDtoAccountingDomainWhitelistEntry =
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema.infer

export const ApiCoreDtoAccountingExtendedGrantsSchema = type({
  'allowAllGrants?': 'boolean',
  'allowGroupCreation?': 'boolean',
})

export type ApiCoreDtoAccountingExtendedGrants =
  typeof ApiCoreDtoAccountingExtendedGrantsSchema.infer

export const ApiCoreResponsesEntityUriSystemInt64Schema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uri?': 'string',
})

export type ApiCoreResponsesEntityUriSystemInt64 =
  typeof ApiCoreResponsesEntityUriSystemInt64Schema.infer

export const ApiCoreDtoGrantsGrantSchema = type({
  'DatapointType?': 'string',
  'Entity?': ApiCoreResponsesEntityUriSystemInt64Schema,
  'EntityName?': 'string',
  'EntityType?': 'string',
  'Type?': 'string',
})

export type ApiCoreDtoGrantsGrant = typeof ApiCoreDtoGrantsGrantSchema.infer

export const ApiCoreDtoAccountingHitOptionsSchema = type({ 'hideReferrer?': 'boolean' })

export type ApiCoreDtoAccountingHitOptions = typeof ApiCoreDtoAccountingHitOptionsSchema.infer

export const ApiCoreDtoAccountingGuestSchema = type({
  'apiKey?': 'string',
  'conversionOptions?': ApiCoreDtoAccountingConversionOptionsSchema,
  'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'currentGrant?': ApiCoreDtoGrantsGrantSchema,
  'dateFormat?': 'string',
  'decimalSeparator?': 'string',
  'email?': 'string',
  'extendedGrants?': ApiCoreDtoAccountingExtendedGrantsSchema,
  'groupGrants?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hitOptions?': ApiCoreDtoAccountingHitOptionsSchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'key?': 'string',
  'language?': 'string',
  'loginCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'notes?': 'string',
  'numberGroupSeparator?': 'string',
  'password?': 'string',
  'timeFormat?': "'AmPm' | 'H24'",
  'timeZone?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'timezonename?': 'string',
  'tlGrants?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tpGrants?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userName?': 'string',
})

export type ApiCoreDtoAccountingGuest = typeof ApiCoreDtoAccountingGuestSchema.infer

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = type({ 'id?': 'string', 'ip?': 'string' })

export type ApiCoreDtoAccountingIpBlacklistEntry =
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema.infer

export const ApiCoreDtoAccountingPlanSchema = type({
  'allowedPersonalDomains?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'allowedPersonalUrls?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billingPeriodEnd?': type('string').describe(' (A date in "YmdHis" format)'),
  'billingPeriodStart?': type('string').describe(' (A date in "YmdHis" format)'),
  'bonusMonthlyEvents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maximumDatapoints?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maximumGuests?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'monthlyEvents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'price?': 'number',
  'profileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recurring?': 'boolean',
  'recurringPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'usedDatapoints?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'usedMonthlyEvents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ApiCoreDtoAccountingPlan = typeof ApiCoreDtoAccountingPlanSchema.infer

export const ApiCoreDtoAccountingUserSchema = type({
  'boGoVal?': 'string',
  'bonusClicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'companyName?': 'string',
  'companyRole?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'phone?': 'string',
  'redirectOnly?': 'boolean',
  'registrationDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'timezone?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezonename?': 'string',
})

export type ApiCoreDtoAccountingUser = typeof ApiCoreDtoAccountingUserSchema.infer

export const SystemObjectSchema = type({})

export type SystemObject = typeof SystemObjectSchema.infer

export const ApiCoreDtoAggregatedAggregatedResultSchema = scope({
  SystemObjectSchema: SystemObjectSchema,
  ApiCoreDtoAggregatedAggregatedResultSchema: {
    'activityDay?': ['string', '@', ' (A date in "YmdHis" format)'],
    'commissionsCost?': 'number',
    'conversionsCost?': 'number',
    'conversionsValue?': 'number',
    'convertedClicks?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'entityData?': 'SystemObjectSchema',
    'entityId?': 'string',
    'fromDay?': ['string', '@', ' (A date in "YmdHis" format)'],
    'hourlyBreakDown?': { '[string]': 'ApiCoreDtoAggregatedAggregatedResultSchema' },
    'lastHitDate?': ['string', '@', ' (A date in "YmdHis" format)'],
    'spiderHitsCount?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'toDay?': ['string', '@', ' (A date in "YmdHis" format)'],
    'totalClicks?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'totalViews?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'uniqueClicks?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'uniqueConversions?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'uniqueViews?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  },
}).export().ApiCoreDtoAggregatedAggregatedResultSchema

export type ApiCoreDtoAggregatedAggregatedResult =
  typeof ApiCoreDtoAggregatedAggregatedResultSchema.infer

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'result?': type(ApiCoreDtoAggregatedAggregatedResultSchema).array(),
})

export type ApiCoreDtoAggregatedAggregatedSummaryResult =
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema.infer

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = type({
  'browserType?': 'string',
  'familyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'familyName?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type ApiCoreDtoClickStreamHitBrowserInfo =
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema.infer

export const ApiCoreDtoClickStreamHitConversionInfoSchema = type({
  'accessTime?': type('string').describe(' (A date in "YmdHis" format)'),
  'comcost?': 'number',
  'cost?': 'number',
  'date?': type('string').describe(' (A date in "YmdHis" format)'),
  'deleted?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'parameter?': 'string',
  'value?': 'number',
})

export type ApiCoreDtoClickStreamHitConversionInfo =
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema.infer

export const ApiCoreDtoTagsTagSchema = type({
  'datapoints?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'groups?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type ApiCoreDtoTagsTag = typeof ApiCoreDtoTagsTagSchema.infer

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = type({
  'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'datapointFavourite?': 'boolean',
  'datapointId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'datapointName?': 'string',
  'datapointTitle?': 'string',
  'datapointType?': 'string',
  'destinationUrl?': 'string',
  'groupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'groupName?': 'string',
  'isABTest?': 'boolean',
  'isPrivateShared?': 'boolean',
  'isPublic?': 'boolean',
  'notes?': 'string',
  'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
  'tags?': type(ApiCoreDtoTagsTagSchema).array(),
  'trackingCode?': 'string',
})

export type ApiCoreDtoClickStreamHitDatapointInfo =
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema.infer

export const ApiCoreDtoClickStreamHitLocationInfoSchema = type({
  'areacode?': 'string',
  'city?': 'string',
  'country?': 'string',
  'latitude?': 'number',
  'longitude?': 'number',
  'metrocode?': 'string',
  'organization?': 'string',
  'postalcode?': 'string',
  'region?': 'string',
  'regionName?': 'string',
})

export type ApiCoreDtoClickStreamHitLocationInfo =
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema.infer

export const ApiCoreDtoClickStreamHitOsInfoSchema = type({
  'familyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'familyName?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type ApiCoreDtoClickStreamHitOsInfo = typeof ApiCoreDtoClickStreamHitOsInfoSchema.infer

export const ApiCoreDtoClickStreamHitSourceSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'param?': 'string',
})

export type ApiCoreDtoClickStreamHitSource = typeof ApiCoreDtoClickStreamHitSourceSchema.infer

export const ApiCoreDtoClickStreamHitSchema = type({
  'accessTime?': type('string').describe(' (A date in "YmdHis" format)'),
  'browser?': ApiCoreDtoClickStreamHitBrowserInfoSchema,
  'clientLanguage?': 'string',
  'conversion1?': ApiCoreDtoClickStreamHitConversionInfoSchema,
  'conversion2?': ApiCoreDtoClickStreamHitConversionInfoSchema,
  'conversion3?': ApiCoreDtoClickStreamHitConversionInfoSchema,
  'conversion4?': ApiCoreDtoClickStreamHitConversionInfoSchema,
  'conversion5?': ApiCoreDtoClickStreamHitConversionInfoSchema,
  'conversions?': type(ApiCoreDtoClickStreamHitConversionInfoSchema).array(),
  'entity?': ApiCoreDtoClickStreamHitDatapointInfoSchema,
  'ip?': 'string',
  'isProxy?': 'string',
  'isSpider?': 'string',
  'isUnique?': 'string',
  'location?': ApiCoreDtoClickStreamHitLocationInfoSchema,
  'org?': 'string',
  'os?': ApiCoreDtoClickStreamHitOsInfoSchema,
  'queryParams?': 'string',
  'realDestinationUrl?': 'string',
  'referer?': 'string',
  'source?': ApiCoreDtoClickStreamHitSourceSchema,
  'type?': 'string',
})

export type ApiCoreDtoClickStreamHit = typeof ApiCoreDtoClickStreamHitSchema.infer

export const ApiCoreDtoClickStreamHitListPageSchema = type({
  'hits?': type(ApiCoreDtoClickStreamHitSchema).array(),
  'lastKey?': 'string',
})

export type ApiCoreDtoClickStreamHitListPage = typeof ApiCoreDtoClickStreamHitListPageSchema.infer

export const ApiCoreDtoConversionsConversionSchema = type({
  'code?': 'string',
  'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'deleted?': 'boolean',
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'protocol?': "'Http' | 'Https'",
  'value?': 'number',
})

export type ApiCoreDtoConversionsConversion = typeof ApiCoreDtoConversionsConversionSchema.infer

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = type({
  'emailDestinationUrl?': 'string',
  'mobileDestinationUrl?': 'string',
  'spidersDestinationUrl?': 'string',
})

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem =
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.infer

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = type({ 'url?': 'string' })

export type ApiCoreDtoDatapointsMultipleDestinationItem =
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema.infer

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type ApiCoreDtoDatapointsDatapointRetargetingInfo =
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema.infer

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = type({
  'firstDestinationUrl?': 'string',
})

export type ApiCoreDtoDatapointsUniqueDestinationItem =
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema.infer

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = type({
  'languageCode?': 'string',
  'url?': 'string',
})

export type ApiCoreDtoDatapointsUrlByLanguageItem =
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema.infer

export const ApiCoreDtoDatapointsUrlByNationItemSchema = type({
  'nation?': 'string',
  'url?': 'string',
})

export type ApiCoreDtoDatapointsUrlByNationItem =
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema.infer

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = type({
  'url?': 'string',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ApiCoreDtoDatapointsWeightedDestinationItem =
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema.infer

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = type({
  'appendQuery?': 'boolean',
  'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
  'destinationMode?':
    "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
  'domainId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'encodeUrl?': 'boolean',
  'expirationClicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'firstUrl?': 'string',
  'goDomainId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hideUrl?': 'boolean',
  'hideUrlTitle?': 'string',
  'isABTest?': 'boolean',
  'password?': 'string',
  'pauseAfterClicksExpiration?': 'boolean',
  'pauseAfterDateExpiration?': 'boolean',
  'randomDestinationItems?': type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
  'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
  'referrerClean?': "'None' | 'Clean' | 'Myself'",
  'scripts?': type(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema).array(),
  'sequentialDestinationItems?': type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
  'spilloverDestinationItems?': type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
  'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
  'url?': 'string',
  'urlAfterClicksExpiration?': 'string',
  'urlAfterDateExpiration?': 'string',
  'urlsByLanguage?': type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
  'urlsByNation?': type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
  'weightedDestinationItems?': type(ApiCoreDtoDatapointsWeightedDestinationItemSchema).array(),
})

export type ApiCoreDtoDatapointsTrackingLinkSpecifics =
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema.infer

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = type({ 'parameterNote?': 'string' })

export type ApiCoreDtoDatapointsTrackingPixelSpecifics =
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.infer

export const ApiCoreDtoDatapointsDatapointSchema = type({
  'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'encodeIp?': 'boolean',
  'fifthConversionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fifthConversionName?': 'string',
  'firstConversionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'firstConversionName?': 'string',
  'fourthConversionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fourthConversionName?': 'string',
  'groupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'groupName?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isPublic?': 'boolean',
  'isSecured?': 'boolean',
  'lightTracking?': 'boolean',
  'name?': 'string',
  'notes?': 'string',
  'preferred?': 'boolean',
  'redirectOnly?': 'boolean',
  'secondConversionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'secondConversionName?': 'string',
  'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
  'tags?': type(ApiCoreDtoTagsTagSchema).array(),
  'thirdConversionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'thirdConversionName?': 'string',
  'title?': 'string',
  'trackingCode?': 'string',
  'type?': "'TrackingLink' | 'TrackingPixel'",
  'typeTL?': ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  'writePermited?': 'boolean',
})

export type ApiCoreDtoDatapointsDatapoint = typeof ApiCoreDtoDatapointsDatapointSchema.infer

export const ApiCoreDtoDomainsDomainSchema = type({
  'custom404?': 'string',
  'customHomepage?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'type?': "'System' | 'Go' | 'Dedicated' | 'Personal'",
})

export type ApiCoreDtoDomainsDomain = typeof ApiCoreDtoDomainsDomainSchema.infer

export const ApiCoreDtoEntityUriLongSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uri?': 'string',
})

export type ApiCoreDtoEntityUriLong = typeof ApiCoreDtoEntityUriLongSchema.infer

export const ApiCoreDtoGroupsGroupSchema = type({
  'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'deleted?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isPublic?': 'boolean',
  'name?': 'string',
  'notes?': 'string',
  'preferred?': 'boolean',
  'redirectOnly?': 'boolean',
  'tags?': type(ApiCoreDtoTagsTagSchema).array(),
  'writePermited?': 'boolean',
})

export type ApiCoreDtoGroupsGroup = typeof ApiCoreDtoGroupsGroupSchema.infer

export const ApiCoreDtoRetargetingRetargetingScriptSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'script?': 'string',
})

export type ApiCoreDtoRetargetingRetargetingScript =
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema.infer

export const ApiCoreDtoTopsTopItemSchema = type({
  'entityData?': SystemObjectSchema,
  'id?': 'string',
  'lastHitDate?': type('string').describe(' (A date in "YmdHis" format)'),
  'spiderClicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'spiderHits?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'spiderViews?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalClicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalCommissionsCost?': 'number',
  'totalConversions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalConversionsCost?': 'number',
  'totalConversionsValue?': 'number',
  'totalHits?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalViews?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uniqueClicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uniqueHits?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uniqueViews?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ApiCoreDtoTopsTopItem = typeof ApiCoreDtoTopsTopItemSchema.infer

export const ApiCoreDtoTopsTopSchema = type({
  'createdAt?': type('string').describe(' (A date in "YmdHis" format)'),
  'data?': type(ApiCoreDtoTopsTopItemSchema).array(),
  'key?': 'string',
})

export type ApiCoreDtoTopsTop = typeof ApiCoreDtoTopsTopSchema.infer

export const ApiCoreRequestsConversionPatchBodySchema = type({
  'Action?': 'string',
  'Id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ReplaceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ApiCoreRequestsConversionPatchBody =
  typeof ApiCoreRequestsConversionPatchBodySchema.infer

export const ApiCoreRequestsDatapointsBatchSchema = type({
  'List?': type(ApiCoreDtoDatapointsDatapointSchema).array(),
})

export type ApiCoreRequestsDatapointsBatch = typeof ApiCoreRequestsDatapointsBatchSchema.infer

export const ApiCoreRequestsDeleteBatchSchema = type({
  'Entities?': type(ApiCoreDtoEntityUriLongSchema).array(),
})

export type ApiCoreRequestsDeleteBatch = typeof ApiCoreRequestsDeleteBatchSchema.infer

export const ApiCoreRequestsGenericTextPatchSchema = type({ 'Text?': 'string' })

export type ApiCoreRequestsGenericTextPatch = typeof ApiCoreRequestsGenericTextPatchSchema.infer

export const ApiCoreRequestsPatchBodySchema = type({
  'Action?': 'string',
  'Id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ApiCoreRequestsPatchBody = typeof ApiCoreRequestsPatchBodySchema.infer

export const ApiCoreRequestsPatchBodyBatchSchema = type({
  'PatchRequests?': type(ApiCoreRequestsPatchBodySchema).array(),
})

export type ApiCoreRequestsPatchBodyBatch = typeof ApiCoreRequestsPatchBodyBatchSchema.infer

export const ApiCoreRequestsPermissionPatchRequestSchema = type({
  'Action?': 'string',
  'Id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Verb?': 'string',
})

export type ApiCoreRequestsPermissionPatchRequest =
  typeof ApiCoreRequestsPermissionPatchRequestSchema.infer

export const ApiCoreResponsesCountResponceSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ApiCoreResponsesCountResponce = typeof ApiCoreResponsesCountResponceSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema = type({
  'entities?': type(ApiCoreDtoAccountingDomainWhitelistEntrySchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = type({
  'entities?': type(ApiCoreDtoAccountingIpBlacklistEntrySchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = type({
  'entities?': type(ApiCoreDtoAggregatedAggregatedResultSchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = type({
  'entities?': type(ApiCoreDtoClickStreamHitSchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = type({
  'entities?': type(ApiCoreDtoGrantsGrantSchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = type({
  'entities?': type(ApiCoreResponsesEntityUriSystemInt64Schema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 =
  typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema.infer

export const ClickMeterInfrastructureValidationValidationFailureSchema = type({
  'code?': SystemObjectSchema,
  'errorMessage?': 'string',
  'errorValue?': SystemObjectSchema,
  'property?': 'string',
})

export type ClickMeterInfrastructureValidationValidationFailure =
  typeof ClickMeterInfrastructureValidationValidationFailureSchema.infer

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  type({
    'entityData?': ApiCoreDtoDatapointsDatapointSchema,
    'errors?': type(ClickMeterInfrastructureValidationValidationFailureSchema).array(),
    'result?': ApiCoreResponsesEntityUriSystemInt64Schema,
    'status?': 'string',
  })

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64 =
  typeof ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema.infer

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

export const getAccountHandler = defineHandler({
  response: { '~standard': ApiCoreDtoAccountingUserSchema['~standard'] },
})

export const postAccountHandler = defineHandler({
  form: {
    '~standard': type({
      'boGoVal?': 'string',
      'bonusClicks?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'companyName?': 'string',
      'companyRole?': 'string',
      'email?': 'string',
      'firstName?': 'string',
      'lastName?': 'string',
      'phone?': 'string',
      'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'registrationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'timezone?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timezonename?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoAccountingUserSchema['~standard'] },
  response: { '~standard': ApiCoreDtoAccountingUserSchema['~standard'] },
})

export const getAccountDomainwhitelistHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema['~standard'],
  },
})

export const postAccountDomainwhitelistHandler = defineHandler({
  form: { '~standard': ApiCoreDtoAccountingDomainWhitelistEntrySchema['~standard'] },
  json: { '~standard': ApiCoreDtoAccountingDomainWhitelistEntrySchema['~standard'] },
  response: { '~standard': ApiCoreDtoAccountingDomainWhitelistEntrySchema['~standard'] },
})

export const deleteAccountDomainwhitelistWhitelistIdHandler = defineHandler({
  param: { '~standard': type({ whitelistId: 'string' })['~standard'] },
  response: { '~standard': ApiCoreDtoAccountingDomainWhitelistEntrySchema['~standard'] },
})

export const getAccountGuestsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'textSearch?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postAccountGuestsHandler = defineHandler({
  form: {
    '~standard': type({
      'apiKey?': 'string',
      'conversionOptions?': type({
        'hideComCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideParams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideValue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'percentCommission?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentValue?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'currentGrant?': type({
        'DatapointType?': 'string',
        'Entity?': type({
          'id?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'uri?': 'string',
        }),
        'EntityName?': 'string',
        'EntityType?': 'string',
        'Type?': 'string',
      }),
      'dateFormat?': 'string',
      'decimalSeparator?': 'string',
      'email?': 'string',
      'extendedGrants?': type({
        'allowAllGrants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowGroupCreation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
      'groupGrants?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'hitOptions?': type({
        'hideReferrer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'key?': 'string',
      'language?': 'string',
      'loginCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': 'string',
      'notes?': 'string',
      'numberGroupSeparator?': 'string',
      'password?': 'string',
      'timeFormat?': "'AmPm' | 'H24'",
      'timeZone?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'timezonename?': 'string',
      'tlGrants?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tpGrants?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'userName?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoAccountingGuestSchema['~standard'] },
  response: { '~standard': ApiCoreDtoAccountingGuestSchema['~standard'] },
})

export const getAccountGuestsCountHandler = defineHandler({
  query: { '~standard': type({ 'textSearch?': 'string' })['~standard'] },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const getAccountGuestsGuestIdHandler = defineHandler({
  param: {
    '~standard': type({
      guestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAccountingGuestSchema['~standard'] },
})

export const postAccountGuestsGuestIdHandler = defineHandler({
  param: {
    '~standard': type({
      guestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'apiKey?': 'string',
      'conversionOptions?': type({
        'hideComCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideParams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideValue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'percentCommission?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentValue?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'currentGrant?': type({
        'DatapointType?': 'string',
        'Entity?': type({
          'id?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'uri?': 'string',
        }),
        'EntityName?': 'string',
        'EntityType?': 'string',
        'Type?': 'string',
      }),
      'dateFormat?': 'string',
      'decimalSeparator?': 'string',
      'email?': 'string',
      'extendedGrants?': type({
        'allowAllGrants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowGroupCreation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
      'groupGrants?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'hitOptions?': type({
        'hideReferrer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'key?': 'string',
      'language?': 'string',
      'loginCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': 'string',
      'notes?': 'string',
      'numberGroupSeparator?': 'string',
      'password?': 'string',
      'timeFormat?': "'AmPm' | 'H24'",
      'timeZone?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'timezonename?': 'string',
      'tlGrants?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tpGrants?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'userName?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoAccountingGuestSchema['~standard'] },
  response: { '~standard': ApiCoreDtoAccountingGuestSchema['~standard'] },
})

export const deleteAccountGuestsGuestIdHandler = defineHandler({
  param: {
    '~standard': type({
      guestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getAccountGuestsGuestIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      guestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'entityType?': "'datapoint' | 'group'",
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'r' | 'w'",
      'entityId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema['~standard'],
  },
})

export const getAccountGuestsGuestIdPermissionsCountHandler = defineHandler({
  param: {
    '~standard': type({
      guestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'entityType?': "'datapoint' | 'group'",
      'type?': "'r' | 'w'",
      'entityId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const putAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: {
    '~standard': type({
      guestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      type: "'datapoint' | 'group'",
    })['~standard'],
  },
  form: {
    '~standard': type({
      'Action?': 'string',
      'Id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Verb?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsPermissionPatchRequestSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const postAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: {
    '~standard': type({
      guestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      type: "'datapoint' | 'group'",
    })['~standard'],
  },
  form: {
    '~standard': type({
      'Action?': 'string',
      'Id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Verb?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsPermissionPatchRequestSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getAccountIpblacklistHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema['~standard'],
  },
})

export const postAccountIpblacklistHandler = defineHandler({
  form: { '~standard': ApiCoreDtoAccountingIpBlacklistEntrySchema['~standard'] },
  json: { '~standard': ApiCoreDtoAccountingIpBlacklistEntrySchema['~standard'] },
  response: { '~standard': ApiCoreDtoAccountingIpBlacklistEntrySchema['~standard'] },
})

export const deleteAccountIpblacklistBlacklistIdHandler = defineHandler({
  param: { '~standard': type({ blacklistId: 'string' })['~standard'] },
  response: { '~standard': ApiCoreDtoAccountingIpBlacklistEntrySchema['~standard'] },
})

export const getAccountPlanHandler = defineHandler({
  response: { '~standard': ApiCoreDtoAccountingPlanSchema['~standard'] },
})

export const getAggregatedHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyFavorites?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedResultSchema['~standard'] },
})

export const getAggregatedListHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'groupBy?': "'week' | 'month'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema['~standard'],
  },
})

export const getAggregatedSummaryConversionsHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'status?': "'deleted' | 'active'",
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'textSearch?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedSummaryResultSchema['~standard'] },
})

export const getAggregatedSummaryDatapointsHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      type: "'tp' | 'tl'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'groupId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'textSearch?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedSummaryResultSchema['~standard'] },
})

export const getAggregatedSummaryGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'status?': "'deleted' | 'active'",
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'textSearch?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedSummaryResultSchema['~standard'] },
})

export const getClickstreamHandler = defineHandler({
  query: {
    '~standard': type({
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'datapoint?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'conversion?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': "'' | 'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    })['~standard'],
  },
  response: {
    '~standard': ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema['~standard'],
  },
})

export const getConversionsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': "'deleted' | 'active'",
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postConversionsHandler = defineHandler({
  form: {
    '~standard': type({
      'code?': 'string',
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'description?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'protocol?': "'Http' | 'Https'",
      'value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoConversionsConversionSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getConversionsAggregatedListHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'status?': "'deleted' | 'active'",
      'groupBy?': "'week' | 'month'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema['~standard'],
  },
})

export const getConversionsCountHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'deleted' | 'active'",
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const getConversionsConversionIdHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoConversionsConversionSchema['~standard'] },
})

export const postConversionsConversionIdHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'code?': 'string',
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'description?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'protocol?': "'Http' | 'Https'",
      'value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoConversionsConversionSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const deleteConversionsConversionIdHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getConversionsConversionIdAggregatedHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedResultSchema['~standard'] },
})

export const getConversionsConversionIdAggregatedListHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'groupBy?': "'week' | 'month'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema['~standard'],
  },
})

export const getConversionsConversionIdDatapointsHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'tp' | 'tl'",
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tags?': 'string',
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const putConversionsConversionIdDatapointsBatchPatchHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'PatchRequests?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Action?': 'string',
            'Id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsPatchBodyBatchSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getConversionsConversionIdDatapointsCountHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'type?': 'string',
      'status?': 'string',
      'tags?': 'string',
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const putConversionsConversionIdDatapointsPatchHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'Action?': 'string',
      'Id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ReplaceId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsConversionPatchBodySchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getConversionsConversionIdHitsHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeframe:
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': 'string',
      'fromDay?': 'string',
      'toDay?': 'string',
      'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoClickStreamHitListPageSchema['~standard'] },
})

export const putConversionsConversionIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  json: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getDatapointsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'tp' | 'tl'",
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tags?': 'string',
      'textSearch?': 'string',
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postDatapointsHandler = defineHandler({
  form: {
    '~standard': type({
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fifthConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fifthConversionName?': 'string',
      'firstConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'firstConversionName?': 'string',
      'fourthConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fourthConversionName?': 'string',
      'groupId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'groupName?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lightTracking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'notes?': 'string',
      'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'secondConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'secondConversionName?': 'string',
      'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'datapoints?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'groups?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'name?': 'string',
          }),
        ).array(),
      ),
      'thirdConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'thirdConversionName?': 'string',
      'title?': 'string',
      'trackingCode?': 'string',
      'type?': "'TrackingLink' | 'TrackingPixel'",
      'typeTL?': type({
        'appendQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
        'destinationMode?':
          "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
        'domainId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expirationClicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'firstUrl?': 'string',
        'goDomainId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideUrlTitle?': 'string',
        'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'password?': 'string',
        'pauseAfterClicksExpiration?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pauseAfterDateExpiration?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'randomDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
        'referrerClean?': "'None' | 'Clean' | 'Myself'",
        'scripts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'name?': 'string',
            }),
          ).array(),
        ),
        'sequentialDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'spilloverDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
        'url?': 'string',
        'urlAfterClicksExpiration?': 'string',
        'urlAfterDateExpiration?': 'string',
        'urlsByLanguage?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
        ),
        'urlsByNation?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
        ),
        'weightedDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'url?': 'string',
              'weight?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            }),
          ).array(),
        ),
      }),
      'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoDatapointsDatapointSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getDatapointsAggregatedHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'type?': "'tp' | 'tl'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedResultSchema['~standard'] },
})

export const getDatapointsAggregatedListHandler = defineHandler({
  query: {
    '~standard': type({
      type: "'tp' | 'tl'",
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'groupBy?': "'week' | 'month'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema['~standard'],
  },
})

export const putDatapointsBatchHandler = defineHandler({
  form: {
    '~standard': type({
      'List?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
            'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'fifthConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'fifthConversionName?': 'string',
            'firstConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'firstConversionName?': 'string',
            'fourthConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'fourthConversionName?': 'string',
            'groupId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'groupName?': 'string',
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'lightTracking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'name?': 'string',
            'notes?': 'string',
            'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'secondConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'secondConversionName?': 'string',
            'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
            'tags?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'datapoints?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    ).array(),
                  ),
                  'groups?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    ).array(),
                  ),
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'name?': 'string',
                }),
              ).array(),
            ),
            'thirdConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'thirdConversionName?': 'string',
            'title?': 'string',
            'trackingCode?': 'string',
            'type?': "'TrackingLink' | 'TrackingPixel'",
            'typeTL?': type({
              'appendQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
              'destinationMode?':
                "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
              'domainId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'expirationClicks?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
              'firstUrl?': 'string',
              'goDomainId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'hideUrlTitle?': 'string',
              'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'password?': 'string',
              'pauseAfterClicksExpiration?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'pauseAfterDateExpiration?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'randomDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
              ),
              'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
              'referrerClean?': "'None' | 'Clean' | 'Myself'",
              'scripts?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'name?': 'string',
                  }),
                ).array(),
              ),
              'sequentialDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
              ),
              'spilloverDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
              ),
              'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
              'url?': 'string',
              'urlAfterClicksExpiration?': 'string',
              'urlAfterDateExpiration?': 'string',
              'urlsByLanguage?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
              ),
              'urlsByNation?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
              ),
              'weightedDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'url?': 'string',
                    'weight?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                  }),
                ).array(),
              ),
            }),
            'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
            'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsDatapointsBatchSchema['~standard'] },
  response: {
    '~standard':
      ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema[
        '~standard'
      ],
  },
})

export const postDatapointsBatchHandler = defineHandler({
  form: {
    '~standard': type({
      'List?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
            'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'fifthConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'fifthConversionName?': 'string',
            'firstConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'firstConversionName?': 'string',
            'fourthConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'fourthConversionName?': 'string',
            'groupId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'groupName?': 'string',
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'lightTracking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'name?': 'string',
            'notes?': 'string',
            'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'secondConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'secondConversionName?': 'string',
            'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
            'tags?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'datapoints?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    ).array(),
                  ),
                  'groups?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    ).array(),
                  ),
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'name?': 'string',
                }),
              ).array(),
            ),
            'thirdConversionId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'thirdConversionName?': 'string',
            'title?': 'string',
            'trackingCode?': 'string',
            'type?': "'TrackingLink' | 'TrackingPixel'",
            'typeTL?': type({
              'appendQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
              'destinationMode?':
                "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
              'domainId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'expirationClicks?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
              'firstUrl?': 'string',
              'goDomainId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'hideUrlTitle?': 'string',
              'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'password?': 'string',
              'pauseAfterClicksExpiration?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'pauseAfterDateExpiration?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'randomDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
              ),
              'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
              'referrerClean?': "'None' | 'Clean' | 'Myself'",
              'scripts?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'name?': 'string',
                  }),
                ).array(),
              ),
              'sequentialDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
              ),
              'spilloverDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
              ),
              'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
              'url?': 'string',
              'urlAfterClicksExpiration?': 'string',
              'urlAfterDateExpiration?': 'string',
              'urlsByLanguage?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
              ),
              'urlsByNation?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
              ),
              'weightedDestinationItems?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'url?': 'string',
                    'weight?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                  }),
                ).array(),
              ),
            }),
            'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
            'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsDatapointsBatchSchema['~standard'] },
  response: {
    '~standard':
      ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema[
        '~standard'
      ],
  },
})

export const deleteDatapointsBatchHandler = defineHandler({
  form: {
    '~standard': type({
      'Entities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'uri?': 'string',
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsDeleteBatchSchema['~standard'] },
  response: {
    '~standard':
      ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema[
        '~standard'
      ],
  },
})

export const getDatapointsCountHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': "'tp' | 'tl'",
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tags?': 'string',
      'textSearch?': 'string',
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const getDatapointsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoDatapointsDatapointSchema['~standard'] },
})

export const postDatapointsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fifthConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fifthConversionName?': 'string',
      'firstConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'firstConversionName?': 'string',
      'fourthConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fourthConversionName?': 'string',
      'groupId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'groupName?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lightTracking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'notes?': 'string',
      'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'secondConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'secondConversionName?': 'string',
      'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'datapoints?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'groups?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'name?': 'string',
          }),
        ).array(),
      ),
      'thirdConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'thirdConversionName?': 'string',
      'title?': 'string',
      'trackingCode?': 'string',
      'type?': "'TrackingLink' | 'TrackingPixel'",
      'typeTL?': type({
        'appendQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
        'destinationMode?':
          "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
        'domainId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expirationClicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'firstUrl?': 'string',
        'goDomainId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideUrlTitle?': 'string',
        'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'password?': 'string',
        'pauseAfterClicksExpiration?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pauseAfterDateExpiration?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'randomDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
        'referrerClean?': "'None' | 'Clean' | 'Myself'",
        'scripts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'name?': 'string',
            }),
          ).array(),
        ),
        'sequentialDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'spilloverDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
        'url?': 'string',
        'urlAfterClicksExpiration?': 'string',
        'urlAfterDateExpiration?': 'string',
        'urlsByLanguage?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
        ),
        'urlsByNation?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
        ),
        'weightedDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'url?': 'string',
              'weight?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            }),
          ).array(),
        ),
      }),
      'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoDatapointsDatapointSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const deleteDatapointsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getDatapointsIdAggregatedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedResultSchema['~standard'] },
})

export const getDatapointsIdAggregatedListHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'groupBy?': "'week' | 'month'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema['~standard'],
  },
})

export const putDatapointsIdFavouriteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getDatapointsIdHitsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeframe:
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': 'string',
      'fromDay?': 'string',
      'toDay?': 'string',
      'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoClickStreamHitListPageSchema['~standard'] },
})

export const putDatapointsIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  json: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'system' | 'go' | 'personal' | 'dedicated'",
      'name?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postDomainsHandler = defineHandler({
  form: {
    '~standard': type({
      'custom404?': 'string',
      'customHomepage?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'type?': "'System' | 'Go' | 'Dedicated' | 'Personal'",
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoDomainsDomainSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getDomainsCountHandler = defineHandler({
  query: {
    '~standard': type({ 'type?': "'system' | 'go' | 'personal' | 'dedicated'", 'name?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const getDomainsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoDomainsDomainSchema['~standard'] },
})

export const postDomainsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'custom404?': 'string',
      'customHomepage?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'type?': "'System' | 'Go' | 'Dedicated' | 'Personal'",
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoDomainsDomainSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const deleteDomainsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': "'deleted' | 'active'",
      'tags?': 'string',
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
      'write?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postGroupsHandler = defineHandler({
  form: {
    '~standard': type({
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'notes?': 'string',
      'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'datapoints?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'groups?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'name?': 'string',
          }),
        ).array(),
      ),
      'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoGroupsGroupSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getGroupsAggregatedHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': "'deleted' | 'active'",
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedResultSchema['~standard'] },
})

export const getGroupsAggregatedListHandler = defineHandler({
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'status?': 'string',
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'groupBy?': "'deleted' | 'active'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema['~standard'],
  },
})

export const getGroupsCountHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'deleted' | 'active'",
      'tags?': 'string',
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
      'write?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const getGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoGroupsGroupSchema['~standard'] },
})

export const postGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'notes?': 'string',
      'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'datapoints?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'groups?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'name?': 'string',
          }),
        ).array(),
      ),
      'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoGroupsGroupSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const deleteGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getGroupsIdAggregatedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedResultSchema['~standard'] },
})

export const getGroupsIdAggregatedListHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'groupBy?': "'week' | 'month'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema['~standard'],
  },
})

export const getGroupsIdAggregatedSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeFrame:
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      'type?': "'tp' | 'tl'",
      'fromDay?': 'string',
      'toDay?': 'string',
      'status?': "'deleted' | 'active'",
      'tag?': 'string',
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'textSearch?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoAggregatedAggregatedSummaryResultSchema['~standard'] },
})

export const getGroupsIdDatapointsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'tp' | 'tl'",
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tags?': 'string',
      'textSearch?': 'string',
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postGroupsIdDatapointsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fifthConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fifthConversionName?': 'string',
      'firstConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'firstConversionName?': 'string',
      'fourthConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fourthConversionName?': 'string',
      'groupId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'groupName?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lightTracking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'notes?': 'string',
      'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'secondConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'secondConversionName?': 'string',
      'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'datapoints?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'groups?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).array(),
            ),
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'name?': 'string',
          }),
        ).array(),
      ),
      'thirdConversionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'thirdConversionName?': 'string',
      'title?': 'string',
      'trackingCode?': 'string',
      'type?': "'TrackingLink' | 'TrackingPixel'",
      'typeTL?': type({
        'appendQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
        'destinationMode?':
          "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
        'domainId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expirationClicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'firstUrl?': 'string',
        'goDomainId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hideUrlTitle?': 'string',
        'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'password?': 'string',
        'pauseAfterClicksExpiration?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pauseAfterDateExpiration?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'randomDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
        'referrerClean?': "'None' | 'Clean' | 'Myself'",
        'scripts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'name?': 'string',
            }),
          ).array(),
        ),
        'sequentialDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'spilloverDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
        ),
        'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
        'url?': 'string',
        'urlAfterClicksExpiration?': 'string',
        'urlAfterDateExpiration?': 'string',
        'urlsByLanguage?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
        ),
        'urlsByNation?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
        ),
        'weightedDestinationItems?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'url?': 'string',
              'weight?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            }),
          ).array(),
        ),
      }),
      'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoDatapointsDatapointSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getGroupsIdDatapointsCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'type?': "'tp' | 'tl'",
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tags?': 'string',
      'textSearch?': 'string',
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const putGroupsIdFavouriteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getGroupsIdHitsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      timeframe:
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': 'string',
      'fromDay?': 'string',
      'toDay?': 'string',
      'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoClickStreamHitListPageSchema['~standard'] },
})

export const putGroupsIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  json: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getHitsHandler = defineHandler({
  query: {
    '~standard': type({
      timeframe:
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': 'string',
      'fromDay?': 'string',
      'toDay?': 'string',
      'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoClickStreamHitListPageSchema['~standard'] },
})

export const getMeHandler = defineHandler({
  response: { '~standard': ApiCoreDtoAccountingUserSchema['~standard'] },
})

export const getMePlanHandler = defineHandler({
  response: { '~standard': ApiCoreDtoAccountingPlanSchema['~standard'] },
})

export const getRetargetingHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postRetargetingHandler = defineHandler({
  form: {
    '~standard': type({
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'script?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoRetargetingRetargetingScriptSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getRetargetingCountHandler = defineHandler({
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const getRetargetingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoRetargetingRetargetingScriptSchema['~standard'] },
})

export const postRetargetingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'script?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoRetargetingRetargetingScriptSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const deleteRetargetingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getRetargetingIdDatapointsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tags?': 'string',
      'textSearch?': 'string',
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': 'string',
      'sortDirection?': "'asc' | 'desc'",
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const getRetargetingIdDatapointsCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'tags?': 'string',
      'textSearch?': 'string',
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': 'string',
      'datapoints?': 'string',
      'groups?': 'string',
      'type?': "'tp' | 'tl' | 'dp' | 'gr'",
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const postTagsHandler = defineHandler({
  form: {
    '~standard': type({
      'datapoints?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
      'groups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApiCoreDtoTagsTagSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getTagsCountHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'datapoints?': 'string',
      'groups?': 'string',
      'type?': "'tp' | 'tl' | 'dp' | 'gr'",
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreDtoTagsTagSchema['~standard'] },
})

export const deleteTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getTagsTagIdDatapointsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'tp' | 'tl'",
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const deleteTagsTagIdDatapointsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getTagsTagIdDatapointsCountHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'type?': "'tp' | 'tl'",
      'status?': "'deleted' | 'active' | 'paused' | 'spam'",
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const putTagsTagIdDatapointsPatchHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'Action?': 'string',
      'Id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsPatchBodySchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getTagsTagIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': "'deleted' | 'active'",
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema['~standard'],
  },
})

export const deleteTagsTagIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const getTagsTagIdGroupsCountHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'status?': "'deleted' | 'active'",
      'textSearch?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiCoreResponsesCountResponceSchema['~standard'] },
})

export const putTagsTagIdGroupsPatchHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'Action?': 'string',
      'Id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ApiCoreRequestsPatchBodySchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})

export const putTagsTagIdNameHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  json: { '~standard': ApiCoreRequestsGenericTextPatchSchema['~standard'] },
  response: { '~standard': ApiCoreResponsesEntityUriSystemInt64Schema['~standard'] },
})
