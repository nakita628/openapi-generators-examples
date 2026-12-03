import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdWordsLocationExtensionsSchema = v.pipe(
  v.partial(
    v.object({
      adPhone: v.pipe(
        v.string(),
        v.description(
          "Required. An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
        ),
      ),
    }),
  ),
  v.description('Additional information that is surfaced in AdWords.'),
)

export type AdWordsLocationExtensions = v.InferOutput<typeof AdWordsLocationExtensionsSchema>

export const AssociateLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      placeId: v.pipe(
        v.string(),
        v.description('The association to establish. If not set, it indicates no match.'),
      ),
    }),
  ),
  v.description('Request message for Locations.AssociateLocationRequest.'),
)

export type AssociateLocationRequest = v.InferOutput<typeof AssociateLocationRequestSchema>

export const RepeatedEnumAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      setValues: v.pipe(v.array(v.string()), v.description('Enum values that are set.')),
      unsetValues: v.pipe(v.array(v.string()), v.description('Enum values that are unset.')),
    }),
  ),
  v.description(
    'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
  ),
)

export type RepeatedEnumAttributeValue = v.InferOutput<typeof RepeatedEnumAttributeValueSchema>

export const UriAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description('Required. The proposed URI value for this attribute.'),
      ),
    }),
  ),
  v.description('Values for an attribute with a `value_type` of URL.'),
)

export type UriAttributeValue = v.InferOutput<typeof UriAttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. The resource name for this attribute.')),
      repeatedEnumValue: v.pipe(
        RepeatedEnumAttributeValueSchema,
        v.description(
          'When the attribute value type is REPEATED_ENUM, this contains the attribute value, and the other values fields must be empty.',
        ),
      ),
      uriValues: v.pipe(
        v.array(UriAttributeValueSchema),
        v.description(
          'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
        ),
      ),
      valueType: v.pipe(
        v.picklist(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM']),
        v.description(
          'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
        ),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(v.any()),
        v.description(
          'The values for this attribute. The type of the values supplied must match that expected for that attribute. This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
        ),
      ),
    }),
  ),
  v.description(
    'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
  ),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeValueMetadataSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
        ),
      ),
      value: v.pipe(v.any(), v.description('The attribute value.')),
    }),
  ),
  v.description('Metadata for supported attribute values.'),
)

export type AttributeValueMetadata = v.InferOutput<typeof AttributeValueMetadataSchema>

export const AttributeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      deprecated: v.pipe(
        v.boolean(),
        v.description(
          'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The localized display name for the attribute, if available; otherwise, the English display name.',
        ),
      ),
      groupDisplayName: v.pipe(
        v.string(),
        v.description(
          'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
        ),
      ),
      parent: v.pipe(v.string(), v.description('The unique identifier for the attribute.')),
      repeatable: v.pipe(
        v.boolean(),
        v.description(
          'If true, the attribute supports multiple values. If false, only a single value should be provided.',
        ),
      ),
      valueMetadata: v.pipe(
        v.array(AttributeValueMetadataSchema),
        v.description(
          'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
        ),
      ),
      valueType: v.pipe(
        v.picklist(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM']),
        v.description(
          'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
  ),
)

export type AttributeMetadata = v.InferOutput<typeof AttributeMetadataSchema>

export const AttributesSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.array(AttributeSchema),
        v.description('A collection of attributes that need to be updated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Google identifier for this location in the form of `locations/{location_id}/attributes`.',
        ),
      ),
    }),
  ),
  v.description('A container for all the attributes for a given location.'),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const MoreHoursTypeSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The human-readable English display name for the hours type.'),
        v.metadata({ readOnly: true }),
      ),
      hoursTypeId: v.pipe(
        v.string(),
        v.description('Output only. A stable ID provided by Google for this hours type.'),
        v.metadata({ readOnly: true }),
      ),
      localizedDisplayName: v.pipe(
        v.string(),
        v.description('Output only. The human-readable localized display name for the hours type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('More hours types that a business can offers, in addition to its regular hours.'),
)

export type MoreHoursType = v.InferOutput<typeof MoreHoursTypeSchema>

export const ServiceTypeSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The human-readable display name for the service type.'),
        v.metadata({ readOnly: true }),
      ),
      serviceTypeId: v.pipe(
        v.string(),
        v.description('Output only. A stable ID (provided by Google) for this service type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A message describing a service type that the business offers.'),
)

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
        ),
        v.metadata({ readOnly: true }),
      ),
      moreHoursTypes: v.pipe(
        v.array(MoreHoursTypeSchema),
        v.description(
          'Output only. More hours types that are available for this business category.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. A stable ID (provided by Google) for this category. The value must be specified when modifying the category (when creating or updating a location).',
        ),
      ),
      serviceTypes: v.pipe(
        v.array(ServiceTypeSchema),
        v.description(
          'Output only. A list of all the service types that are available for this business category.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see `categories.list`.',
  ),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const BatchGetCategoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.array(CategorySchema),
        v.description(
          'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
        ),
      ),
    }),
  ),
  v.description('Response message for BusinessCategories.BatchGetBusinessCategories.'),
)

export type BatchGetCategoriesResponse = v.InferOutput<typeof BatchGetCategoriesResponseSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const TimePeriodSchema = v.pipe(
  v.partial(
    v.object({
      closeDay: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Required. Indicates the day of the week this period ends on.'),
      ),
      closeTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Required. Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
        ),
      ),
      openDay: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Required. Indicates the day of the week this period starts on.'),
      ),
      openTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Required. Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
  ),
)

export type TimePeriod = v.InferOutput<typeof TimePeriodSchema>

export const BusinessHoursSchema = v.pipe(
  v.partial(
    v.object({
      periods: v.pipe(
        v.array(TimePeriodSchema),
        v.description(
          'Required. A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
  ),
)

export type BusinessHours = v.InferOutput<typeof BusinessHoursSchema>

export const CategoriesSchema = v.pipe(
  v.partial(
    v.object({
      additionalCategories: v.pipe(
        v.array(CategorySchema),
        v.description(
          "Optional. Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
        ),
      ),
      primaryCategory: v.pipe(
        CategorySchema,
        v.description(
          'Required. Category that best describes the core business this location engages in.',
        ),
      ),
    }),
  ),
  v.description(
    'A collection of categories that describes the business. During updates, both fields must be set. Clients are prohibited from individually updating the primary or additional categories using the update mask.',
  ),
)

export type Categories = v.InferOutput<typeof CategoriesSchema>

export const ChainNameSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name for this chain.')),
      languageCode: v.pipe(v.string(), v.description('The BCP 47 code of language of the name.')),
    }),
  ),
  v.description('Name to be used when displaying the chain.'),
)

export type ChainName = v.InferOutput<typeof ChainNameSchema>

export const ChainUriSchema = v.pipe(
  v.partial(v.object({ uri: v.pipe(v.string(), v.description('The uri for this chain.')) })),
  v.description('Url to be used when displaying the chain.'),
)

export type ChainUri = v.InferOutput<typeof ChainUriSchema>

export const ChainSchema = v.pipe(
  v.partial(
    v.object({
      chainNames: v.pipe(v.array(ChainNameSchema), v.description('Names of the chain.')),
      locationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of locations that are part of this chain.'),
      ),
      name: v.pipe(
        v.string(),
        v.description("Required. The chain's resource name, in the format `chains/{chain_id}`."),
      ),
      websites: v.pipe(v.array(ChainUriSchema), v.description('Websites of the chain.')),
    }),
  ),
  v.description("A chain is a brand that your business's locations can be affiliated with."),
)

export type Chain = v.InferOutput<typeof ChainSchema>

export const ClearLocationAssociationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for Locations.ClearLocationAssociationRequest.'),
)

export type ClearLocationAssociationRequest = v.InferOutput<
  typeof ClearLocationAssociationRequestSchema
>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const LabelSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Optional. Description of the price list, section, or item.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Required. Display name for the price list, section, or item.'),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
        ),
      ),
    }),
  ),
  v.description('Label to be used when displaying the price list, section, or item.'),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const FreeFormServiceItemSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.string(),
        v.description(
          "Required. This field represents the category name (i.e. the category's stable ID). The `category` and `service_type_id` should match the possible combinations provided in the `Category` message.",
        ),
      ),
      label: v.pipe(
        LabelSchema,
        v.description(
          'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. This field should only be set if the input is a custom service item. Standardized service types should be updated via service_type_id.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
  ),
)

export type FreeFormServiceItem = v.InferOutput<typeof FreeFormServiceItemSchema>

export const LatLngSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(
        v.number(),
        v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
      ),
    }),
  ),
  v.description(
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  ),
)

export type LatLng = v.InferOutput<typeof LatLngSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      canDelete: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location can be deleted using the API.'),
        v.metadata({ readOnly: true }),
      ),
      canHaveBusinessCalls: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the listing is eligible for business calls.'),
        v.metadata({ readOnly: true }),
      ),
      canHaveFoodMenus: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the listing is eligible for food menu.'),
        v.metadata({ readOnly: true }),
      ),
      canModifyServiceList: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the listing can modify the service list.'),
        v.metadata({ readOnly: true }),
      ),
      canOperateHealthData: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location can operate on Health data.'),
        v.metadata({ readOnly: true }),
      ),
      canOperateLocalPost: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the listing can manage local posts.'),
        v.metadata({ readOnly: true }),
      ),
      canOperateLodgingData: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location can operate on Lodging data.'),
        v.metadata({ readOnly: true }),
      ),
      duplicateLocation: v.pipe(
        v.string(),
        v.description('Output only. The location resource that this location duplicates.'),
        v.metadata({ readOnly: true }),
      ),
      hasGoogleUpdated: v.pipe(
        v.boolean(),
        v.description(
          "Output only. Indicates whether the place ID associated with this location has updates that need to be updated or rejected by the client. If this boolean is set, you should call the `getGoogleUpdated` method to lookup information that's needs to be verified.",
        ),
        v.metadata({ readOnly: true }),
      ),
      hasPendingEdits: v.pipe(
        v.boolean(),
        v.description(
          "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
        ),
        v.metadata({ readOnly: true }),
      ),
      hasVoiceOfMerchant: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates if the listing has Voice of Merchant. If this boolean is false, you should call the locations.getVoiceOfMerchantState API to get details as to why they do not have Voice of Merchant.',
        ),
        v.metadata({ readOnly: true }),
      ),
      mapsUri: v.pipe(
        v.string(),
        v.description('Output only. A link to the location on Maps.'),
        v.metadata({ readOnly: true }),
      ),
      newReviewUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A link to the page on Google Search where a customer can leave a review for the location.',
        ),
        v.metadata({ readOnly: true }),
      ),
      placeId: v.pipe(
        v.string(),
        v.description(
          'Output only. If this locationappears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. This field can be set during Create calls, but not for Update.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Additional non-user-editable information about the location.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MoreHoursSchema = v.pipe(
  v.partial(
    v.object({
      hoursTypeId: v.pipe(
        v.string(),
        v.description(
          'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
        ),
      ),
      periods: v.pipe(
        v.array(TimePeriodSchema),
        v.description(
          'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
        ),
      ),
    }),
  ),
  v.description('The time periods during which a location is open for certain types of business.'),
)

export type MoreHours = v.InferOutput<typeof MoreHoursSchema>

export const OpenInfoSchema = v.pipe(
  v.partial(
    v.object({
      canReopen: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether this business is eligible for re-open.'),
        v.metadata({ readOnly: true }),
      ),
      openingDate: v.pipe(
        DateSchema,
        v.description(
          'Optional. The date on which the location first opened. If the exact day is not known, month and year only can be provided. The date must be in the past or be no more than one year in the future.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'OPEN_FOR_BUSINESS_UNSPECIFIED',
          'OPEN',
          'CLOSED_PERMANENTLY',
          'CLOSED_TEMPORARILY',
        ]),
        v.description(
          'Required. Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
        ),
      ),
    }),
  ),
  v.description('Information related to the opening state of the business.'),
)

export type OpenInfo = v.InferOutput<typeof OpenInfoSchema>

export const PhoneNumbersSchema = v.pipe(
  v.partial(
    v.object({
      additionalPhones: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
        ),
      ),
      primaryPhone: v.pipe(
        v.string(),
        v.description(
          'Required. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
        ),
      ),
    }),
  ),
  v.description(
    'A collection of phone numbers for the business. During updates, both fields must be set. Clients may not update just the primary or additional phone numbers using the update mask. International phone format is preferred, such as "+1 415 555 0132", see more in (https://developers.google.com/style/phone-numbers#international-phone-numbers).',
  ),
)

export type PhoneNumbers = v.InferOutput<typeof PhoneNumbersSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Required. Description of the location in your own voice, not editable by anyone else.',
        ),
      ),
    }),
  ),
  v.description("All information pertaining to the location's profile."),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const RelevantLocationSchema = v.pipe(
  v.partial(
    v.object({
      placeId: v.pipe(
        v.string(),
        v.description(
          'Required. Specify the location that is on the other side of the relation by its placeID.',
        ),
      ),
      relationType: v.pipe(
        v.picklist(['RELATION_TYPE_UNSPECIFIED', 'DEPARTMENT_OF', 'INDEPENDENT_ESTABLISHMENT_IN']),
        v.description('Required. The type of the relationship.'),
      ),
    }),
  ),
  v.description(
    'Information about another location that is related to current one. The relation can be any one of DEPARTMENT_OF or INDEPENDENT_ESTABLISHMENT_OF, and the location specified here can be on either side (parent/child) of the location.',
  ),
)

export type RelevantLocation = v.InferOutput<typeof RelevantLocationSchema>

export const RelationshipDataSchema = v.pipe(
  v.partial(
    v.object({
      childrenLocations: v.pipe(
        v.array(RelevantLocationSchema),
        v.description('The list of children locations that this location has relations with.'),
      ),
      parentChain: v.pipe(
        v.string(),
        v.description(
          'The resource name of the Chain that this location is member of. How to find Chain ID',
        ),
      ),
      parentLocation: v.pipe(
        RelevantLocationSchema,
        v.description('The parent location that this location has relations with.'),
      ),
    }),
  ),
  v.description('Information of all parent and children locations related to this one.'),
)

export type RelationshipData = v.InferOutput<typeof RelationshipDataSchema>

export const PlaceInfoSchema = v.pipe(
  v.partial(
    v.object({
      placeId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the place. Must correspond to a region. (https://developers.google.com/places/web-service/supported_types#table3)',
        ),
      ),
      placeName: v.pipe(
        v.string(),
        v.description('Required. The localized name of the place. For example, `Scottsdale, AZ`.'),
      ),
    }),
  ),
  v.description("Defines an area that's represented by a place ID."),
)

export type PlaceInfo = v.InferOutput<typeof PlaceInfoSchema>

export const PlacesSchema = v.pipe(
  v.partial(
    v.object({
      placeInfos: v.pipe(
        v.array(PlaceInfoSchema),
        v.description('The areas represented by place IDs. Limited to a maximum of 20 places.'),
      ),
    }),
  ),
  v.description('Defines the union of areas represented by a set of places.'),
)

export type Places = v.InferOutput<typeof PlacesSchema>

export const ServiceAreaBusinessSchema = v.pipe(
  v.partial(
    v.object({
      businessType: v.pipe(
        v.picklist([
          'BUSINESS_TYPE_UNSPECIFIED',
          'CUSTOMER_LOCATION_ONLY',
          'CUSTOMER_AND_BUSINESS_LOCATION',
        ]),
        v.description('Required. Indicates the type of the service area business.'),
      ),
      places: v.pipe(
        PlacesSchema,
        v.description('The area that this business serves defined through a set of places.'),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Immutable. CLDR region code of the country/region that this service area business is based in. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland. This field is required for CUSTOMER_LOCATION_ONLY businesses, and is ignored otherwise. The region specified here can be different from regions for the areas that this business serves (e.g. service area businesses that provide services in regions other than the one that they are based in). If this location requires verification after creation, the address provided for verification purposes *must* be located within this region, and the business owner or their authorized representative *must* be able to receive postal mail at the provided verification address.',
        ),
      ),
    }),
  ),
  v.description(
    "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
  ),
)

export type ServiceAreaBusiness = v.InferOutput<typeof ServiceAreaBusinessSchema>

export const MoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const StructuredServiceItemSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of structured service item. The character limit is 300.',
        ),
      ),
      serviceTypeId: v.pipe(
        v.string(),
        v.description(
          'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceType`. This information is provided by `BatchGetCategories` rpc service.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a structured service offered by the merchant. For eg: toilet_installation.',
  ),
)

export type StructuredServiceItem = v.InferOutput<typeof StructuredServiceItemSchema>

export const ServiceItemSchema = v.pipe(
  v.partial(
    v.object({
      freeFormServiceItem: v.pipe(
        FreeFormServiceItemSchema,
        v.description('Optional. This field will be set case of free-form services data.'),
      ),
      price: v.pipe(
        MoneySchema,
        v.description(
          'Optional. Represents the monetary price of the service item. We recommend that currency_code and units should be set when including a price. This will be treated as a fixed price for the service item.',
        ),
      ),
      structuredServiceItem: v.pipe(
        StructuredServiceItemSchema,
        v.description('Optional. This field will be set case of structured services data.'),
      ),
    }),
  ),
  v.description(
    'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
  ),
)

export type ServiceItem = v.InferOutput<typeof ServiceItemSchema>

export const SpecialHourPeriodSchema = v.pipe(
  v.partial(
    v.object({
      closeTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Optional. Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `closed` is false.',
        ),
      ),
      closed: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
        ),
      ),
      endDate: v.pipe(
        DateSchema,
        v.description(
          'Optional. The calendar date this special hour period ends on. If `end_date` field is not set, default to the date specified in `start_date`. If set, this field must be equal to or at most 1 day after `start_date`.',
        ),
      ),
      openTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Optional. Valid values are 00:00-24:00 where 24:00 represents midnight at the end of the specified day field. Must be specified if `closed` is false.',
        ),
      ),
      startDate: v.pipe(
        DateSchema,
        v.description('Required. The calendar date this special hour period starts on.'),
      ),
    }),
  ),
  v.description(
    "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
  ),
)

export type SpecialHourPeriod = v.InferOutput<typeof SpecialHourPeriodSchema>

export const SpecialHoursSchema = v.pipe(
  v.partial(
    v.object({
      specialHourPeriods: v.pipe(
        v.array(SpecialHourPeriodSchema),
        v.description("Required. A list of exceptions to the business's regular hours."),
      ),
    }),
  ),
  v.description(
    "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
  ),
)

export type SpecialHours = v.InferOutput<typeof SpecialHoursSchema>

export const PostalAddressSchema = v.pipe(
  v.partial(
    v.object({
      addressLines: v.pipe(
        v.array(v.string()),
        v.description(
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
        ),
      ),
      administrativeArea: v.pipe(
        v.string(),
        v.description(
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
        ),
      ),
      locality: v.pipe(
        v.string(),
        v.description(
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
        ),
      ),
      organization: v.pipe(
        v.string(),
        v.description('Optional. The name of the organization at the address.'),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
        ),
      ),
      recipients: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
        ),
      ),
      revision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
        ),
      ),
      sortingCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
        ),
      ),
      sublocality: v.pipe(
        v.string(),
        v.description(
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  ),
)

export type PostalAddress = v.InferOutput<typeof PostalAddressSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      adWordsLocationExtensions: v.pipe(
        AdWordsLocationExtensionsSchema,
        v.description('Optional. Additional information that is surfaced in AdWords.'),
      ),
      categories: v.pipe(
        CategoriesSchema,
        v.description('Optional. The different categories that describe the business.'),
      ),
      labels: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Must be between 1-255 characters per label.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Immutable. The language of the location. Set during creation and not updateable.',
        ),
      ),
      latlng: v.pipe(
        LatLngSchema,
        v.description(
          'Optional. User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Google Business Profile website. This field can only be updated by approved clients.',
        ),
      ),
      metadata: v.pipe(
        MetadataSchema,
        v.description('Output only. Additional non-user-editable information.'),
        v.metadata({ readOnly: true }),
      ),
      moreHours: v.pipe(
        v.array(MoreHoursSchema),
        v.description(
          "Optional. More hours for a business's different departments or specific customers.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Google identifier for this location in the form: `locations/{location_id}`.',
        ),
      ),
      openInfo: v.pipe(
        OpenInfoSchema,
        v.description(
          'Optional. A flag that indicates whether the location is currently open for business.',
        ),
      ),
      phoneNumbers: v.pipe(
        PhoneNumbersSchema,
        v.description(
          'Optional. The different phone numbers that customers can use to get in touch with the business.',
        ),
      ),
      profile: v.pipe(
        ProfileSchema,
        v.description(
          'Optional. Describes your business in your own voice and shares with users the unique story of your business and offerings. This field is required for all categories except lodging categories (e.g. hotels, motels, inns).',
        ),
      ),
      regularHours: v.pipe(
        BusinessHoursSchema,
        v.description('Optional. Operating hours for the business.'),
      ),
      relationshipData: v.pipe(
        RelationshipDataSchema,
        v.description('Optional. All locations and chain related to this one.'),
      ),
      serviceArea: v.pipe(
        ServiceAreaBusinessSchema,
        v.description(
          "Optional. Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
        ),
      ),
      serviceItems: v.pipe(
        v.array(ServiceItemSchema),
        v.description(
          'Optional. List of services supported by merchants. A service can be haircut, install water heater, etc. Duplicated service items will be removed automatically.',
        ),
      ),
      specialHours: v.pipe(
        SpecialHoursSchema,
        v.description(
          'Optional. Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours. This field cannot be set without regular hours.',
        ),
      ),
      storeCode: v.pipe(
        v.string(),
        v.description(
          'Optional. External identifier for this location, which must be unique within a given account. This is a means of associating the location with your own records.',
        ),
      ),
      storefrontAddress: v.pipe(
        PostalAddressSchema,
        v.description(
          'Optional. A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address. This field should only be set for businesses that have a storefront. This field should not be set for locations of type `CUSTOMER_LOCATION_ONLY`.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
        ),
      ),
      websiteUri: v.pipe(
        v.string(),
        v.description(
          'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
        ),
      ),
    }),
  ),
  v.description(
    'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  ),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const GoogleLocationSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        LocationSchema,
        v.description(
          'The sparsely populated Location information. This field can be re-used in CreateLocation if it is not currently claimed by a user.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
        ),
      ),
      requestAdminRightsUri: v.pipe(
        v.string(),
        v.description(
          'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
  ),
)

export type GoogleLocation = v.InferOutput<typeof GoogleLocationSchema>

export const GoogleUpdatedLocationSchema = v.pipe(
  v.partial(
    v.object({
      diffMask: v.pipe(v.string(), v.description('The fields that Google updated.')),
      location: v.pipe(
        LocationSchema,
        v.description('The Google-updated version of this location.'),
      ),
      pendingMask: v.pipe(
        v.string(),
        v.description(
          "The fields that have pending edits that haven't yet been pushed to Maps and Search.",
        ),
      ),
    }),
  ),
  v.description('Represents a location that was modified by Google.'),
)

export type GoogleUpdatedLocation = v.InferOutput<typeof GoogleUpdatedLocationSchema>

export const ListAttributeMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeMetadata: v.pipe(
        v.array(AttributeMetadataSchema),
        v.description('A collection of attribute metadata for the available attributes.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
        ),
      ),
    }),
  ),
  v.description('Response for AttributesService.ListAttributeMetadata.'),
)

export type ListAttributeMetadataResponse = v.InferOutput<
  typeof ListAttributeMetadataResponseSchema
>

export const ListCategoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.array(CategorySchema),
        v.description('The matching categories based on the requested parameters.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListCategories`.',
        ),
      ),
    }),
  ),
  v.description('Response message for BusinessCategories.ListCategories.'),
)

export type ListCategoriesResponse = v.InferOutput<typeof ListCategoriesResponseSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(v.array(LocationSchema), v.description('The locations.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The approximate number of Locations in the list irrespective of pagination.',
        ),
      ),
    }),
  ),
  v.description('Response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const SearchChainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      chains: v.pipe(
        v.array(ChainSchema),
        v.description(
          'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
        ),
      ),
    }),
  ),
  v.description('Response message for Locations.SearchChains.'),
)

export type SearchChainsResponse = v.InferOutput<typeof SearchChainsResponseSchema>

export const SearchGoogleLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        LocationSchema,
        v.description(
          'Location to search for. If provided, will find locations which match the provided location details.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
        ),
      ),
    }),
  ),
  v.description('Request message for GoogleLocations.SearchGoogleLocations.'),
)

export type SearchGoogleLocationsRequest = v.InferOutput<typeof SearchGoogleLocationsRequestSchema>

export const SearchGoogleLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      googleLocations: v.pipe(
        v.array(GoogleLocationSchema),
        v.description(
          'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
        ),
      ),
    }),
  ),
  v.description('Response message for GoogleLocations.SearchGoogleLocations.'),
)

export type SearchGoogleLocationsResponse = v.InferOutput<
  typeof SearchGoogleLocationsResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getV1AttributesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      categoryName: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
      regionCode: v.string(),
      showAll: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListAttributeMetadataResponseSchema,
})

export const getV1CategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      regionCode: v.string(),
      view: v.picklist(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ListCategoriesResponseSchema,
})

export const getV1CategoriesBatchGetHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      regionCode: v.string(),
      view: v.picklist(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: BatchGetCategoriesResponseSchema,
})

export const getV1ChainsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      chainName: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SearchChainsResponseSchema,
})

export const postV1GoogleLocationsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SearchGoogleLocationsRequestSchema,
  response: SearchGoogleLocationsResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AttributesSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      attributeMask: v.string(),
    }),
  ),
  json: AttributesSchema,
  response: AttributesSchema,
})

export const postV1NameAssociateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AssociateLocationRequestSchema,
  response: EmptySchema,
})

export const postV1NameClearLocationAssociationHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ClearLocationAssociationRequestSchema,
  response: EmptySchema,
})

export const getV1NameGetGoogleUpdatedHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      readMask: v.string(),
    }),
  ),
  response: AttributesSchema,
})

export const getV1ParentLocationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      readMask: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const postV1ParentLocationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: LocationSchema,
  response: LocationSchema,
})
