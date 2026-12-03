import { t } from 'elysia'

export const ApiCoreDtoAccountingConversionOptionsSchema = t.Object({
  hideComCost: t.Optional(t.Boolean()),
  hideCost: t.Optional(t.Boolean()),
  hideCount: t.Optional(t.Boolean()),
  hideParams: t.Optional(t.Boolean()),
  hideValue: t.Optional(t.Boolean()),
  percentCommission: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  percentValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const ApiCoreDtoAccountingExtendedGrantsSchema = t.Object({
  allowAllGrants: t.Optional(t.Boolean()),
  allowGroupCreation: t.Optional(t.Boolean()),
})

export const ApiCoreResponsesEntityUriSystemInt64Schema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uri: t.Optional(t.String()),
})

export const ApiCoreDtoGrantsGrantSchema = t.Object({
  DatapointType: t.Optional(t.String()),
  Entity: t.Optional(ApiCoreResponsesEntityUriSystemInt64Schema),
  EntityName: t.Optional(t.String()),
  EntityType: t.Optional(t.String()),
  Type: t.Optional(t.String()),
})

export const ApiCoreDtoAccountingHitOptionsSchema = t.Object({
  hideReferrer: t.Optional(t.Boolean()),
})

export const ApiCoreDtoAccountingGuestSchema = t.Object({
  apiKey: t.Optional(t.String()),
  conversionOptions: t.Optional(ApiCoreDtoAccountingConversionOptionsSchema),
  creationDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  currentGrant: t.Optional(ApiCoreDtoGrantsGrantSchema),
  dateFormat: t.Optional(t.String()),
  decimalSeparator: t.Optional(t.String()),
  email: t.Optional(t.String()),
  extendedGrants: t.Optional(ApiCoreDtoAccountingExtendedGrantsSchema),
  groupGrants: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hitOptions: t.Optional(ApiCoreDtoAccountingHitOptionsSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  key: t.Optional(t.String()),
  language: t.Optional(t.String()),
  loginCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.String()),
  notes: t.Optional(t.String()),
  numberGroupSeparator: t.Optional(t.String()),
  password: t.Optional(t.String()),
  timeFormat: t.Optional(t.UnionEnum(['AmPm', 'H24'], { default: undefined })),
  timeZone: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  timeframeMinDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  timezonename: t.Optional(t.String()),
  tlGrants: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  tpGrants: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  userName: t.Optional(t.String()),
})

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = t.Object({
  id: t.Optional(t.String()),
  ip: t.Optional(t.String()),
})

export const ApiCoreDtoAccountingPlanSchema = t.Object({
  allowedPersonalDomains: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  allowedPersonalUrls: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  billingPeriodEnd: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  billingPeriodStart: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  bonusMonthlyEvents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  maximumDatapoints: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  maximumGuests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  monthlyEvents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  price: t.Optional(t.Number({ format: 'double' })),
  profileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recurring: t.Optional(t.Boolean()),
  recurringPeriod: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  usedDatapoints: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  usedMonthlyEvents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ApiCoreDtoAccountingUserSchema = t.Object({
  boGoVal: t.Optional(t.String()),
  bonusClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  companyName: t.Optional(t.String()),
  companyRole: t.Optional(t.String()),
  email: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  redirectOnly: t.Optional(t.Boolean()),
  registrationDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  timeframeMinDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  timezone: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  timezonename: t.Optional(t.String()),
})

export const SystemObjectSchema = t.Object({})

export const ApiCoreDtoAggregatedAggregatedResultSchema = t.Recursive((Self) =>
  t.Object({
    activityDay: t.Optional(
      t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
    ),
    commissionsCost: t.Optional(t.Number({ format: 'double' })),
    conversionsCost: t.Optional(t.Number({ format: 'double' })),
    conversionsValue: t.Optional(t.Number({ format: 'double' })),
    convertedClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    entityData: t.Optional(SystemObjectSchema),
    entityId: t.Optional(t.String()),
    fromDay: t.Optional(
      t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
    ),
    hourlyBreakDown: t.Optional(t.Record(t.String(), Self)),
    lastHitDate: t.Optional(
      t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
    ),
    spiderHitsCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDay: t.Optional(
      t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
    ),
    totalClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalViews: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    uniqueClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    uniqueConversions: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    uniqueViews: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
)

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  result: t.Optional(t.Array(ApiCoreDtoAggregatedAggregatedResultSchema)),
})

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = t.Object({
  browserType: t.Optional(t.String()),
  familyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  familyName: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const ApiCoreDtoClickStreamHitConversionInfoSchema = t.Object({
  accessTime: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  comcost: t.Optional(t.Number({ format: 'double' })),
  cost: t.Optional(t.Number({ format: 'double' })),
  date: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  deleted: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  parameter: t.Optional(t.String()),
  value: t.Optional(t.Number({ format: 'double' })),
})

export const ApiCoreDtoTagsTagSchema = t.Object({
  datapoints: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  groups: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = t.Object({
  creationDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  datapointFavourite: t.Optional(t.Boolean()),
  datapointId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  datapointName: t.Optional(t.String()),
  datapointTitle: t.Optional(t.String()),
  datapointType: t.Optional(t.String()),
  destinationUrl: t.Optional(t.String()),
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groupName: t.Optional(t.String()),
  isABTest: t.Optional(t.Boolean()),
  isPrivateShared: t.Optional(t.Boolean()),
  isPublic: t.Optional(t.Boolean()),
  notes: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['Active', 'Paused', 'Abuse', 'Deleted'], { default: undefined })),
  tags: t.Optional(t.Array(ApiCoreDtoTagsTagSchema)),
  trackingCode: t.Optional(t.String()),
})

export const ApiCoreDtoClickStreamHitLocationInfoSchema = t.Object({
  areacode: t.Optional(t.String()),
  city: t.Optional(t.String()),
  country: t.Optional(t.String()),
  latitude: t.Optional(t.Number({ format: 'double' })),
  longitude: t.Optional(t.Number({ format: 'double' })),
  metrocode: t.Optional(t.String()),
  organization: t.Optional(t.String()),
  postalcode: t.Optional(t.String()),
  region: t.Optional(t.String()),
  regionName: t.Optional(t.String()),
})

export const ApiCoreDtoClickStreamHitOsInfoSchema = t.Object({
  familyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  familyName: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const ApiCoreDtoClickStreamHitSourceSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  param: t.Optional(t.String()),
})

export const ApiCoreDtoClickStreamHitSchema = t.Object({
  accessTime: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  browser: t.Optional(ApiCoreDtoClickStreamHitBrowserInfoSchema),
  clientLanguage: t.Optional(t.String()),
  conversion1: t.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion2: t.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion3: t.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion4: t.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion5: t.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversions: t.Optional(t.Array(ApiCoreDtoClickStreamHitConversionInfoSchema)),
  entity: t.Optional(ApiCoreDtoClickStreamHitDatapointInfoSchema),
  ip: t.Optional(t.String()),
  isProxy: t.Optional(t.String()),
  isSpider: t.Optional(t.String()),
  isUnique: t.Optional(t.String()),
  location: t.Optional(ApiCoreDtoClickStreamHitLocationInfoSchema),
  org: t.Optional(t.String()),
  os: t.Optional(ApiCoreDtoClickStreamHitOsInfoSchema),
  queryParams: t.Optional(t.String()),
  realDestinationUrl: t.Optional(t.String()),
  referer: t.Optional(t.String()),
  source: t.Optional(ApiCoreDtoClickStreamHitSourceSchema),
  type: t.Optional(t.String()),
})

export const ApiCoreDtoClickStreamHitListPageSchema = t.Object({
  hits: t.Optional(t.Array(ApiCoreDtoClickStreamHitSchema)),
  lastKey: t.Optional(t.String()),
})

export const ApiCoreDtoConversionsConversionSchema = t.Object({
  code: t.Optional(t.String()),
  creationDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  deleted: t.Optional(t.Boolean()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  protocol: t.Optional(t.UnionEnum(['Http', 'Https'], { default: undefined })),
  value: t.Optional(t.Number({ format: 'double' })),
})

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = t.Object({
  emailDestinationUrl: t.Optional(t.String()),
  mobileDestinationUrl: t.Optional(t.String()),
  spidersDestinationUrl: t.Optional(t.String()),
})

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = t.Object({
  url: t.Optional(t.String()),
})

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = t.Object({
  firstDestinationUrl: t.Optional(t.String()),
})

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = t.Object({
  languageCode: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const ApiCoreDtoDatapointsUrlByNationItemSchema = t.Object({
  nation: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = t.Object({
  url: t.Optional(t.String()),
  weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = t.Object({
  appendQuery: t.Optional(t.Boolean()),
  browserDestinationItem: t.Optional(ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema),
  destinationMode: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  domainId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  encodeUrl: t.Optional(t.Boolean()),
  expirationClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  expirationDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  firstUrl: t.Optional(t.String()),
  goDomainId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  hideUrl: t.Optional(t.Boolean()),
  hideUrlTitle: t.Optional(t.String()),
  isABTest: t.Optional(t.Boolean()),
  password: t.Optional(t.String()),
  pauseAfterClicksExpiration: t.Optional(t.Boolean()),
  pauseAfterDateExpiration: t.Optional(t.Boolean()),
  randomDestinationItems: t.Optional(t.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
  redirectType: t.Optional(
    t.UnionEnum(['PermanentRedirect', 'TemporaryRedirect'], { default: undefined }),
  ),
  referrerClean: t.Optional(t.UnionEnum(['None', 'Clean', 'Myself'], { default: undefined })),
  scripts: t.Optional(t.Array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema)),
  sequentialDestinationItems: t.Optional(
    t.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
  ),
  spilloverDestinationItems: t.Optional(t.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
  uniqueDestinationItem: t.Optional(ApiCoreDtoDatapointsUniqueDestinationItemSchema),
  url: t.Optional(t.String()),
  urlAfterClicksExpiration: t.Optional(t.String()),
  urlAfterDateExpiration: t.Optional(t.String()),
  urlsByLanguage: t.Optional(t.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
  urlsByNation: t.Optional(t.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
  weightedDestinationItems: t.Optional(t.Array(ApiCoreDtoDatapointsWeightedDestinationItemSchema)),
})

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = t.Object({
  parameterNote: t.Optional(t.String()),
})

export const ApiCoreDtoDatapointsDatapointSchema = t.Object({
  creationDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  encodeIp: t.Optional(t.Boolean()),
  fifthConversionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  fifthConversionName: t.Optional(t.String()),
  firstConversionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  firstConversionName: t.Optional(t.String()),
  fourthConversionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  fourthConversionName: t.Optional(t.String()),
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groupName: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isPublic: t.Optional(t.Boolean()),
  isSecured: t.Optional(t.Boolean()),
  lightTracking: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  notes: t.Optional(t.String()),
  preferred: t.Optional(t.Boolean()),
  redirectOnly: t.Optional(t.Boolean()),
  secondConversionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  secondConversionName: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['Active', 'Paused', 'Abuse', 'Deleted'], { default: undefined })),
  tags: t.Optional(t.Array(ApiCoreDtoTagsTagSchema)),
  thirdConversionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  thirdConversionName: t.Optional(t.String()),
  title: t.Optional(t.String()),
  trackingCode: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['TrackingLink', 'TrackingPixel'], { default: undefined })),
  typeTL: t.Optional(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
  typeTP: t.Optional(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
  writePermited: t.Optional(t.Boolean()),
})

export const ApiCoreDtoDomainsDomainSchema = t.Object({
  custom404: t.Optional(t.String()),
  customHomepage: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['System', 'Go', 'Dedicated', 'Personal'], { default: undefined })),
})

export const ApiCoreDtoEntityUriLongSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uri: t.Optional(t.String()),
})

export const ApiCoreDtoGroupsGroupSchema = t.Object({
  creationDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  deleted: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isPublic: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  notes: t.Optional(t.String()),
  preferred: t.Optional(t.Boolean()),
  redirectOnly: t.Optional(t.Boolean()),
  tags: t.Optional(t.Array(ApiCoreDtoTagsTagSchema)),
  writePermited: t.Optional(t.Boolean()),
})

export const ApiCoreDtoRetargetingRetargetingScriptSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  script: t.Optional(t.String()),
})

export const ApiCoreDtoTopsTopItemSchema = t.Object({
  entityData: t.Optional(SystemObjectSchema),
  id: t.Optional(t.String()),
  lastHitDate: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  spiderClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  spiderHits: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  spiderViews: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalCommissionsCost: t.Optional(t.Number({ format: 'double' })),
  totalConversions: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalConversionsCost: t.Optional(t.Number({ format: 'double' })),
  totalConversionsValue: t.Optional(t.Number({ format: 'double' })),
  totalHits: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalViews: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uniqueClicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uniqueHits: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uniqueViews: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ApiCoreDtoTopsTopSchema = t.Object({
  createdAt: t.Optional(
    t.String({ example: '20120203120530', description: ' (A date in "YmdHis" format)' }),
  ),
  data: t.Optional(t.Array(ApiCoreDtoTopsTopItemSchema)),
  key: t.Optional(t.String()),
})

export const ApiCoreRequestsConversionPatchBodySchema = t.Object({
  Action: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ReplaceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ApiCoreRequestsDatapointsBatchSchema = t.Object({
  List: t.Optional(t.Array(ApiCoreDtoDatapointsDatapointSchema)),
})

export const ApiCoreRequestsDeleteBatchSchema = t.Object({
  Entities: t.Optional(t.Array(ApiCoreDtoEntityUriLongSchema)),
})

export const ApiCoreRequestsGenericTextPatchSchema = t.Object({ Text: t.Optional(t.String()) })

export const ApiCoreRequestsPatchBodySchema = t.Object({
  Action: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ApiCoreRequestsPatchBodyBatchSchema = t.Object({
  PatchRequests: t.Optional(t.Array(ApiCoreRequestsPatchBodySchema)),
})

export const ApiCoreRequestsPermissionPatchRequestSchema = t.Object({
  Action: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Verb: t.Optional(t.String()),
})

export const ApiCoreResponsesCountResponceSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  t.Object({ entities: t.Optional(t.Array(ApiCoreDtoAccountingDomainWhitelistEntrySchema)) })

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = t.Object({
  entities: t.Optional(t.Array(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
})

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = t.Object({
  entities: t.Optional(t.Array(ApiCoreDtoAggregatedAggregatedResultSchema)),
})

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = t.Object({
  entities: t.Optional(t.Array(ApiCoreDtoClickStreamHitSchema)),
})

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = t.Object({
  entities: t.Optional(t.Array(ApiCoreDtoGrantsGrantSchema)),
})

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = t.Object({
  entities: t.Optional(t.Array(ApiCoreResponsesEntityUriSystemInt64Schema)),
})

export const ClickMeterInfrastructureValidationValidationFailureSchema = t.Object({
  code: t.Optional(SystemObjectSchema),
  errorMessage: t.Optional(t.String()),
  errorValue: t.Optional(SystemObjectSchema),
  property: t.Optional(t.String()),
})

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  t.Object({
    entityData: t.Optional(ApiCoreDtoDatapointsDatapointSchema),
    errors: t.Optional(t.Array(ClickMeterInfrastructureValidationValidationFailureSchema)),
    result: t.Optional(ApiCoreResponsesEntityUriSystemInt64Schema),
    status: t.Optional(t.String()),
  })
