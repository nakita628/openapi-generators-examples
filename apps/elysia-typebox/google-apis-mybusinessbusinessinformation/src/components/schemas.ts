import { t } from 'elysia'

export const AdWordsLocationExtensionsSchema = t.Object(
  {
    adPhone: t.Optional(
      t.String({
        description:
          "Required. An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
      }),
    ),
  },
  { description: 'Additional information that is surfaced in AdWords.' },
)

export const AssociateLocationRequestSchema = t.Object(
  {
    placeId: t.Optional(
      t.String({ description: 'The association to establish. If not set, it indicates no match.' }),
    ),
  },
  { description: 'Request message for Locations.AssociateLocationRequest.' },
)

export const RepeatedEnumAttributeValueSchema = t.Object(
  {
    setValues: t.Optional(t.Array(t.String(), { description: 'Enum values that are set.' })),
    unsetValues: t.Optional(t.Array(t.String(), { description: 'Enum values that are unset.' })),
  },
  {
    description:
      'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
  },
)

export const UriAttributeValueSchema = t.Object(
  {
    uri: t.Optional(
      t.String({ description: 'Required. The proposed URI value for this attribute.' }),
    ),
  },
  { description: 'Values for an attribute with a `value_type` of URL.' },
)

export const AttributeSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. The resource name for this attribute.' })),
    repeatedEnumValue: t.Optional(RepeatedEnumAttributeValueSchema),
    uriValues: t.Optional(
      t.Array(UriAttributeValueSchema, {
        description:
          'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
      }),
    ),
    valueType: t.ReadonlyOptional(
      t.UnionEnum(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM'], {
        description:
          'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
        readOnly: true,
        default: undefined,
      }),
    ),
    values: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'The values for this attribute. The type of the values supplied must match that expected for that attribute. This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
      }),
    ),
  },
  {
    description:
      'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
  },
)

export const AttributeValueMetadataSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
      }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { description: 'Metadata for supported attribute values.' },
)

export const AttributeMetadataSchema = t.Object(
  {
    deprecated: t.Optional(
      t.Boolean({
        description:
          'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      }),
    ),
    groupDisplayName: t.Optional(
      t.String({
        description:
          'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
      }),
    ),
    parent: t.Optional(t.String({ description: 'The unique identifier for the attribute.' })),
    repeatable: t.Optional(
      t.Boolean({
        description:
          'If true, the attribute supports multiple values. If false, only a single value should be provided.',
      }),
    ),
    valueMetadata: t.Optional(
      t.Array(AttributeValueMetadataSchema, {
        description:
          'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
      }),
    ),
    valueType: t.Optional(
      t.UnionEnum(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM'], {
        description:
          'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
  },
)

export const AttributesSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(AttributeSchema, {
        description: 'A collection of attributes that need to be updated.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Google identifier for this location in the form of `locations/{location_id}/attributes`.',
      }),
    ),
  },
  { description: 'A container for all the attributes for a given location.' },
)

export const MoreHoursTypeSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The human-readable English display name for the hours type.',
        readOnly: true,
      }),
    ),
    hoursTypeId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A stable ID provided by Google for this hours type.',
        readOnly: true,
      }),
    ),
    localizedDisplayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The human-readable localized display name for the hours type.',
        readOnly: true,
      }),
    ),
  },
  { description: 'More hours types that a business can offers, in addition to its regular hours.' },
)

export const ServiceTypeSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The human-readable display name for the service type.',
        readOnly: true,
      }),
    ),
    serviceTypeId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A stable ID (provided by Google) for this service type.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A message describing a service type that the business offers.' },
)

export const CategorySchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
        readOnly: true,
      }),
    ),
    moreHoursTypes: t.ReadonlyOptional(
      t.Array(MoreHoursTypeSchema, {
        description: 'Output only. More hours types that are available for this business category.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. A stable ID (provided by Google) for this category. The value must be specified when modifying the category (when creating or updating a location).',
      }),
    ),
    serviceTypes: t.ReadonlyOptional(
      t.Array(ServiceTypeSchema, {
        description:
          'Output only. A list of all the service types that are available for this business category.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see `categories.list`.',
  },
)

export const BatchGetCategoriesResponseSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(CategorySchema, {
        description:
          'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
      }),
    ),
  },
  { description: 'Response message for BusinessCategories.BatchGetBusinessCategories.' },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const TimePeriodSchema = t.Object(
  {
    closeDay: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        {
          description: 'Required. Indicates the day of the week this period ends on.',
          default: undefined,
        },
      ),
    ),
    closeTime: t.Optional(TimeOfDaySchema),
    openDay: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        {
          description: 'Required. Indicates the day of the week this period starts on.',
          default: undefined,
        },
      ),
    ),
    openTime: t.Optional(TimeOfDaySchema),
  },
  {
    description:
      'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
  },
)

export const BusinessHoursSchema = t.Object(
  {
    periods: t.Optional(
      t.Array(TimePeriodSchema, {
        description:
          'Required. A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    description:
      'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
  },
)

export const CategoriesSchema = t.Object(
  {
    additionalCategories: t.Optional(
      t.Array(CategorySchema, {
        description:
          "Optional. Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
      }),
    ),
    primaryCategory: t.Optional(CategorySchema),
  },
  {
    description:
      'A collection of categories that describes the business. During updates, both fields must be set. Clients are prohibited from individually updating the primary or additional categories using the update mask.',
  },
)

export const ChainNameSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name for this chain.' })),
    languageCode: t.Optional(t.String({ description: 'The BCP 47 code of language of the name.' })),
  },
  { description: 'Name to be used when displaying the chain.' },
)

export const ChainUriSchema = t.Object(
  { uri: t.Optional(t.String({ description: 'The uri for this chain.' })) },
  { description: 'Url to be used when displaying the chain.' },
)

export const ChainSchema = t.Object(
  {
    chainNames: t.Optional(t.Array(ChainNameSchema, { description: 'Names of the chain.' })),
    locationCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of locations that are part of this chain.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: "Required. The chain's resource name, in the format `chains/{chain_id}`.",
      }),
    ),
    websites: t.Optional(t.Array(ChainUriSchema, { description: 'Websites of the chain.' })),
  },
  { description: "A chain is a brand that your business's locations can be affiliated with." },
)

export const ClearLocationAssociationRequestSchema = t.Object(
  {},
  { description: 'Request message for Locations.ClearLocationAssociationRequest.' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const LabelSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional. Description of the price list, section, or item.' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. Display name for the price list, section, or item.' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
      }),
    ),
  },
  { description: 'Label to be used when displaying the price list, section, or item.' },
)

export const FreeFormServiceItemSchema = t.Object(
  {
    category: t.Optional(
      t.String({
        description:
          "Required. This field represents the category name (i.e. the category's stable ID). The `category` and `service_type_id` should match the possible combinations provided in the `Category` message.",
      }),
    ),
    label: t.Optional(LabelSchema),
  },
  {
    description:
      'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
  },
)

export const LatLngSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export const MetadataSchema = t.Object(
  {
    canDelete: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the location can be deleted using the API.',
        readOnly: true,
      }),
    ),
    canHaveBusinessCalls: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if the listing is eligible for business calls.',
        readOnly: true,
      }),
    ),
    canHaveFoodMenus: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if the listing is eligible for food menu.',
        readOnly: true,
      }),
    ),
    canModifyServiceList: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if the listing can modify the service list.',
        readOnly: true,
      }),
    ),
    canOperateHealthData: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the location can operate on Health data.',
        readOnly: true,
      }),
    ),
    canOperateLocalPost: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if the listing can manage local posts.',
        readOnly: true,
      }),
    ),
    canOperateLodgingData: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the location can operate on Lodging data.',
        readOnly: true,
      }),
    ),
    duplicateLocation: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The location resource that this location duplicates.',
        readOnly: true,
      }),
    ),
    hasGoogleUpdated: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates whether the place ID associated with this location has updates that need to be updated or rejected by the client. If this boolean is set, you should call the `getGoogleUpdated` method to lookup information that's needs to be verified.",
        readOnly: true,
      }),
    ),
    hasPendingEdits: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
        readOnly: true,
      }),
    ),
    hasVoiceOfMerchant: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates if the listing has Voice of Merchant. If this boolean is false, you should call the locations.getVoiceOfMerchantState API to get details as to why they do not have Voice of Merchant.',
        readOnly: true,
      }),
    ),
    mapsUri: t.ReadonlyOptional(
      t.String({ description: 'Output only. A link to the location on Maps.', readOnly: true }),
    ),
    newReviewUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A link to the page on Google Search where a customer can leave a review for the location.',
        readOnly: true,
      }),
    ),
    placeId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If this locationappears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. This field can be set during Create calls, but not for Update.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Additional non-user-editable information about the location.' },
)

export const MoreHoursSchema = t.Object(
  {
    hoursTypeId: t.Optional(
      t.String({
        description:
          'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
      }),
    ),
    periods: t.Optional(
      t.Array(TimePeriodSchema, {
        description:
          'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    description: 'The time periods during which a location is open for certain types of business.',
  },
)

export const OpenInfoSchema = t.Object(
  {
    canReopen: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether this business is eligible for re-open.',
        readOnly: true,
      }),
    ),
    openingDate: t.Optional(DateSchema),
    status: t.Optional(
      t.UnionEnum(
        ['OPEN_FOR_BUSINESS_UNSPECIFIED', 'OPEN', 'CLOSED_PERMANENTLY', 'CLOSED_TEMPORARILY'],
        {
          description:
            'Required. Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Information related to the opening state of the business.' },
)

export const PhoneNumbersSchema = t.Object(
  {
    additionalPhones: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
      }),
    ),
    primaryPhone: t.Optional(
      t.String({
        description:
          'Required. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      }),
    ),
  },
  {
    description:
      'A collection of phone numbers for the business. During updates, both fields must be set. Clients may not update just the primary or additional phone numbers using the update mask. International phone format is preferred, such as "+1 415 555 0132", see more in (https://developers.google.com/style/phone-numbers#international-phone-numbers).',
  },
)

export const ProfileSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Required. Description of the location in your own voice, not editable by anyone else.',
      }),
    ),
  },
  { description: "All information pertaining to the location's profile." },
)

export const RelevantLocationSchema = t.Object(
  {
    placeId: t.Optional(
      t.String({
        description:
          'Required. Specify the location that is on the other side of the relation by its placeID.',
      }),
    ),
    relationType: t.Optional(
      t.UnionEnum(['RELATION_TYPE_UNSPECIFIED', 'DEPARTMENT_OF', 'INDEPENDENT_ESTABLISHMENT_IN'], {
        description: 'Required. The type of the relationship.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Information about another location that is related to current one. The relation can be any one of DEPARTMENT_OF or INDEPENDENT_ESTABLISHMENT_OF, and the location specified here can be on either side (parent/child) of the location.',
  },
)

export const RelationshipDataSchema = t.Object(
  {
    childrenLocations: t.Optional(
      t.Array(RelevantLocationSchema, {
        description: 'The list of children locations that this location has relations with.',
      }),
    ),
    parentChain: t.Optional(
      t.String({
        description:
          'The resource name of the Chain that this location is member of. How to find Chain ID',
      }),
    ),
    parentLocation: t.Optional(RelevantLocationSchema),
  },
  { description: 'Information of all parent and children locations related to this one.' },
)

export const PlaceInfoSchema = t.Object(
  {
    placeId: t.Optional(
      t.String({
        description:
          'Required. The ID of the place. Must correspond to a region. (https://developers.google.com/places/web-service/supported_types#table3)',
      }),
    ),
    placeName: t.Optional(
      t.String({
        description: 'Required. The localized name of the place. For example, `Scottsdale, AZ`.',
      }),
    ),
  },
  { description: "Defines an area that's represented by a place ID." },
)

export const PlacesSchema = t.Object(
  {
    placeInfos: t.Optional(
      t.Array(PlaceInfoSchema, {
        description: 'The areas represented by place IDs. Limited to a maximum of 20 places.',
      }),
    ),
  },
  { description: 'Defines the union of areas represented by a set of places.' },
)

export const ServiceAreaBusinessSchema = t.Object(
  {
    businessType: t.Optional(
      t.UnionEnum(
        ['BUSINESS_TYPE_UNSPECIFIED', 'CUSTOMER_LOCATION_ONLY', 'CUSTOMER_AND_BUSINESS_LOCATION'],
        {
          description: 'Required. Indicates the type of the service area business.',
          default: undefined,
        },
      ),
    ),
    places: t.Optional(PlacesSchema),
    regionCode: t.Optional(
      t.String({
        description:
          'Immutable. CLDR region code of the country/region that this service area business is based in. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland. This field is required for CUSTOMER_LOCATION_ONLY businesses, and is ignored otherwise. The region specified here can be different from regions for the areas that this business serves (e.g. service area businesses that provide services in regions other than the one that they are based in). If this location requires verification after creation, the address provided for verification purposes *must* be located within this region, and the business owner or their authorized representative *must* be able to receive postal mail at the provided verification address.',
      }),
    ),
  },
  {
    description:
      "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
  },
)

export const MoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const StructuredServiceItemSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of structured service item. The character limit is 300.',
      }),
    ),
    serviceTypeId: t.Optional(
      t.String({
        description:
          'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceType`. This information is provided by `BatchGetCategories` rpc service.',
      }),
    ),
  },
  {
    description:
      'Represents a structured service offered by the merchant. For eg: toilet_installation.',
  },
)

export const ServiceItemSchema = t.Object(
  {
    freeFormServiceItem: t.Optional(FreeFormServiceItemSchema),
    price: t.Optional(MoneySchema),
    structuredServiceItem: t.Optional(StructuredServiceItemSchema),
  },
  {
    description:
      'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
  },
)

export const SpecialHourPeriodSchema = t.Object(
  {
    closeTime: t.Optional(TimeOfDaySchema),
    closed: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
      }),
    ),
    endDate: t.Optional(DateSchema),
    openTime: t.Optional(TimeOfDaySchema),
    startDate: t.Optional(DateSchema),
  },
  {
    description:
      "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
  },
)

export const SpecialHoursSchema = t.Object(
  {
    specialHourPeriods: t.Optional(
      t.Array(SpecialHourPeriodSchema, {
        description: "Required. A list of exceptions to the business's regular hours.",
      }),
    ),
  },
  {
    description:
      "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
  },
)

export const PostalAddressSchema = t.Object(
  {
    addressLines: t.Optional(
      t.Array(t.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: t.Optional(
      t.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: t.Optional(
      t.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: t.Optional(
      t.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: t.Optional(
      t.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: t.Optional(
      t.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export const LocationSchema = t.Object(
  {
    adWordsLocationExtensions: t.Optional(AdWordsLocationExtensionsSchema),
    categories: t.Optional(CategoriesSchema),
    labels: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Must be between 1-255 characters per label.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Immutable. The language of the location. Set during creation and not updateable.',
      }),
    ),
    latlng: t.Optional(LatLngSchema),
    metadata: t.ReadonlyOptional(MetadataSchema),
    moreHours: t.Optional(
      t.Array(MoreHoursSchema, {
        description:
          "Optional. More hours for a business's different departments or specific customers.",
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Google identifier for this location in the form: `locations/{location_id}`.',
      }),
    ),
    openInfo: t.Optional(OpenInfoSchema),
    phoneNumbers: t.Optional(PhoneNumbersSchema),
    profile: t.Optional(ProfileSchema),
    regularHours: t.Optional(BusinessHoursSchema),
    relationshipData: t.Optional(RelationshipDataSchema),
    serviceArea: t.Optional(ServiceAreaBusinessSchema),
    serviceItems: t.Optional(
      t.Array(ServiceItemSchema, {
        description:
          'Optional. List of services supported by merchants. A service can be haircut, install water heater, etc. Duplicated service items will be removed automatically.',
      }),
    ),
    specialHours: t.Optional(SpecialHoursSchema),
    storeCode: t.Optional(
      t.String({
        description:
          'Optional. External identifier for this location, which must be unique within a given account. This is a means of associating the location with your own records.',
      }),
    ),
    storefrontAddress: t.Optional(PostalAddressSchema),
    title: t.Optional(
      t.String({
        description:
          'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      }),
    ),
    websiteUri: t.Optional(
      t.String({
        description:
          'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      }),
    ),
  },
  {
    description:
      'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  },
)

export const GoogleLocationSchema = t.Object(
  {
    location: t.Optional(LocationSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
      }),
    ),
    requestAdminRightsUri: t.Optional(
      t.String({
        description:
          'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
      }),
    ),
  },
  {
    description:
      'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
  },
)

export const GoogleUpdatedLocationSchema = t.Object(
  {
    diffMask: t.Optional(t.String({ description: 'The fields that Google updated.' })),
    location: t.Optional(LocationSchema),
    pendingMask: t.Optional(
      t.String({
        description:
          "The fields that have pending edits that haven't yet been pushed to Maps and Search.",
      }),
    ),
  },
  { description: 'Represents a location that was modified by Google.' },
)

export const ListAttributeMetadataResponseSchema = t.Object(
  {
    attributeMetadata: t.Optional(
      t.Array(AttributeMetadataSchema, {
        description: 'A collection of attribute metadata for the available attributes.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
  },
  { description: 'Response for AttributesService.ListAttributeMetadata.' },
)

export const ListCategoriesResponseSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(CategorySchema, {
        description: 'The matching categories based on the requested parameters.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListCategories`.',
      }),
    ),
  },
  { description: 'Response message for BusinessCategories.ListCategories.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(t.Array(LocationSchema, { description: 'The locations.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The approximate number of Locations in the list irrespective of pagination.',
      }),
    ),
  },
  { description: 'Response message for Locations.ListLocations.' },
)

export const SearchChainsResponseSchema = t.Object(
  {
    chains: t.Optional(
      t.Array(ChainSchema, {
        description:
          'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
      }),
    ),
  },
  { description: 'Response message for Locations.SearchChains.' },
)

export const SearchGoogleLocationsRequestSchema = t.Object(
  {
    location: t.Optional(LocationSchema),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
      }),
    ),
  },
  { description: 'Request message for GoogleLocations.SearchGoogleLocations.' },
)

export const SearchGoogleLocationsResponseSchema = t.Object(
  {
    googleLocations: t.Optional(
      t.Array(GoogleLocationSchema, {
        description:
          'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
      }),
    ),
  },
  { description: 'Response message for GoogleLocations.SearchGoogleLocations.' },
)
