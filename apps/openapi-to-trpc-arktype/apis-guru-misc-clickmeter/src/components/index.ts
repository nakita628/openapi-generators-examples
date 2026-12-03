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

export type ApiCoreDtoAccountingConversionOptionsSchema =
  typeof ApiCoreDtoAccountingConversionOptionsSchema.infer

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = type({
  'id?': 'string',
  'name?': 'string',
})

export type ApiCoreDtoAccountingDomainWhitelistEntrySchema =
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema.infer

export const ApiCoreDtoAccountingExtendedGrantsSchema = type({
  'allowAllGrants?': 'boolean',
  'allowGroupCreation?': 'boolean',
})

export type ApiCoreDtoAccountingExtendedGrantsSchema =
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

export type ApiCoreResponsesEntityUriSystemInt64Schema =
  typeof ApiCoreResponsesEntityUriSystemInt64Schema.infer

export const ApiCoreDtoGrantsGrantSchema = type({
  'DatapointType?': 'string',
  'Entity?': ApiCoreResponsesEntityUriSystemInt64Schema,
  'EntityName?': 'string',
  'EntityType?': 'string',
  'Type?': 'string',
})

export type ApiCoreDtoGrantsGrantSchema = typeof ApiCoreDtoGrantsGrantSchema.infer

export const ApiCoreDtoAccountingHitOptionsSchema = type({ 'hideReferrer?': 'boolean' })

export type ApiCoreDtoAccountingHitOptionsSchema = typeof ApiCoreDtoAccountingHitOptionsSchema.infer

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

export type ApiCoreDtoAccountingGuestSchema = typeof ApiCoreDtoAccountingGuestSchema.infer

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = type({ 'id?': 'string', 'ip?': 'string' })

export type ApiCoreDtoAccountingIpBlacklistEntrySchema =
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

export type ApiCoreDtoAccountingPlanSchema = typeof ApiCoreDtoAccountingPlanSchema.infer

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

export type ApiCoreDtoAccountingUserSchema = typeof ApiCoreDtoAccountingUserSchema.infer

export const SystemObjectSchema = type({})

export type SystemObjectSchema = typeof SystemObjectSchema.infer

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

export type ApiCoreDtoAggregatedAggregatedResultSchema =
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

export type ApiCoreDtoAggregatedAggregatedSummaryResultSchema =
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

export type ApiCoreDtoClickStreamHitBrowserInfoSchema =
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

export type ApiCoreDtoClickStreamHitConversionInfoSchema =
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

export type ApiCoreDtoTagsTagSchema = typeof ApiCoreDtoTagsTagSchema.infer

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

export type ApiCoreDtoClickStreamHitDatapointInfoSchema =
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

export type ApiCoreDtoClickStreamHitLocationInfoSchema =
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

export type ApiCoreDtoClickStreamHitOsInfoSchema = typeof ApiCoreDtoClickStreamHitOsInfoSchema.infer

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

export type ApiCoreDtoClickStreamHitSourceSchema = typeof ApiCoreDtoClickStreamHitSourceSchema.infer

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

export type ApiCoreDtoClickStreamHitSchema = typeof ApiCoreDtoClickStreamHitSchema.infer

export const ApiCoreDtoClickStreamHitListPageSchema = type({
  'hits?': type(ApiCoreDtoClickStreamHitSchema).array(),
  'lastKey?': 'string',
})

export type ApiCoreDtoClickStreamHitListPageSchema =
  typeof ApiCoreDtoClickStreamHitListPageSchema.infer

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

export type ApiCoreDtoConversionsConversionSchema =
  typeof ApiCoreDtoConversionsConversionSchema.infer

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = type({
  'emailDestinationUrl?': 'string',
  'mobileDestinationUrl?': 'string',
  'spidersDestinationUrl?': 'string',
})

export type ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema =
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.infer

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = type({ 'url?': 'string' })

export type ApiCoreDtoDatapointsMultipleDestinationItemSchema =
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

export type ApiCoreDtoDatapointsDatapointRetargetingInfoSchema =
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema.infer

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = type({
  'firstDestinationUrl?': 'string',
})

export type ApiCoreDtoDatapointsUniqueDestinationItemSchema =
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema.infer

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = type({
  'languageCode?': 'string',
  'url?': 'string',
})

export type ApiCoreDtoDatapointsUrlByLanguageItemSchema =
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema.infer

export const ApiCoreDtoDatapointsUrlByNationItemSchema = type({
  'nation?': 'string',
  'url?': 'string',
})

export type ApiCoreDtoDatapointsUrlByNationItemSchema =
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema.infer

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = type({
  'url?': 'string',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ApiCoreDtoDatapointsWeightedDestinationItemSchema =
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

export type ApiCoreDtoDatapointsTrackingLinkSpecificsSchema =
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema.infer

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = type({ 'parameterNote?': 'string' })

export type ApiCoreDtoDatapointsTrackingPixelSpecificsSchema =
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

export type ApiCoreDtoDatapointsDatapointSchema = typeof ApiCoreDtoDatapointsDatapointSchema.infer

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

export type ApiCoreDtoDomainsDomainSchema = typeof ApiCoreDtoDomainsDomainSchema.infer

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

export type ApiCoreDtoEntityUriLongSchema = typeof ApiCoreDtoEntityUriLongSchema.infer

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

export type ApiCoreDtoGroupsGroupSchema = typeof ApiCoreDtoGroupsGroupSchema.infer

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

export type ApiCoreDtoRetargetingRetargetingScriptSchema =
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

export type ApiCoreDtoTopsTopItemSchema = typeof ApiCoreDtoTopsTopItemSchema.infer

export const ApiCoreDtoTopsTopSchema = type({
  'createdAt?': type('string').describe(' (A date in "YmdHis" format)'),
  'data?': type(ApiCoreDtoTopsTopItemSchema).array(),
  'key?': 'string',
})

export type ApiCoreDtoTopsTopSchema = typeof ApiCoreDtoTopsTopSchema.infer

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

export type ApiCoreRequestsConversionPatchBodySchema =
  typeof ApiCoreRequestsConversionPatchBodySchema.infer

export const ApiCoreRequestsDatapointsBatchSchema = type({
  'List?': type(ApiCoreDtoDatapointsDatapointSchema).array(),
})

export type ApiCoreRequestsDatapointsBatchSchema = typeof ApiCoreRequestsDatapointsBatchSchema.infer

export const ApiCoreRequestsDeleteBatchSchema = type({
  'Entities?': type(ApiCoreDtoEntityUriLongSchema).array(),
})

export type ApiCoreRequestsDeleteBatchSchema = typeof ApiCoreRequestsDeleteBatchSchema.infer

export const ApiCoreRequestsGenericTextPatchSchema = type({ 'Text?': 'string' })

export type ApiCoreRequestsGenericTextPatchSchema =
  typeof ApiCoreRequestsGenericTextPatchSchema.infer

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

export type ApiCoreRequestsPatchBodySchema = typeof ApiCoreRequestsPatchBodySchema.infer

export const ApiCoreRequestsPatchBodyBatchSchema = type({
  'PatchRequests?': type(ApiCoreRequestsPatchBodySchema).array(),
})

export type ApiCoreRequestsPatchBodyBatchSchema = typeof ApiCoreRequestsPatchBodyBatchSchema.infer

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

export type ApiCoreRequestsPermissionPatchRequestSchema =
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

export type ApiCoreResponsesCountResponceSchema = typeof ApiCoreResponsesCountResponceSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema = type({
  'entities?': type(ApiCoreDtoAccountingDomainWhitelistEntrySchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = type({
  'entities?': type(ApiCoreDtoAccountingIpBlacklistEntrySchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = type({
  'entities?': type(ApiCoreDtoAggregatedAggregatedResultSchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = type({
  'entities?': type(ApiCoreDtoClickStreamHitSchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = type({
  'entities?': type(ApiCoreDtoGrantsGrantSchema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema =
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema.infer

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = type({
  'entities?': type(ApiCoreResponsesEntityUriSystemInt64Schema).array(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema =
  typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema.infer

export const ClickMeterInfrastructureValidationValidationFailureSchema = type({
  'code?': SystemObjectSchema,
  'errorMessage?': 'string',
  'errorValue?': SystemObjectSchema,
  'property?': 'string',
})

export type ClickMeterInfrastructureValidationValidationFailureSchema =
  typeof ClickMeterInfrastructureValidationValidationFailureSchema.infer

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  type({
    'entityData?': ApiCoreDtoDatapointsDatapointSchema,
    'errors?': type(ClickMeterInfrastructureValidationValidationFailureSchema).array(),
    'result?': ApiCoreResponsesEntityUriSystemInt64Schema,
    'status?': 'string',
  })

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  typeof ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema.infer
