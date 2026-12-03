import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AdWordsLocationExtensionsSchema = Schema.Struct({
  adPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
    }),
  ),
}).annotate({ description: 'Additional information that is surfaced in AdWords.' })

export type AdWordsLocationExtensions = Schema.Schema.Type<typeof AdWordsLocationExtensionsSchema>

export const AssociateLocationRequestSchema = Schema.Struct({
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The association to establish. If not set, it indicates no match.',
    }),
  ),
}).annotate({ description: 'Request message for Locations.AssociateLocationRequest.' })

export type AssociateLocationRequest = Schema.Schema.Type<typeof AssociateLocationRequestSchema>

export const RepeatedEnumAttributeValueSchema = Schema.Struct({
  setValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Enum values that are set.' }),
  ),
  unsetValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Enum values that are unset.' }),
  ),
}).annotate({
  description:
    'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
})

export type RepeatedEnumAttributeValue = Schema.Schema.Type<typeof RepeatedEnumAttributeValueSchema>

export const UriAttributeValueSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The proposed URI value for this attribute.' }),
  ),
}).annotate({ description: 'Values for an attribute with a `value_type` of URL.' })

export type UriAttributeValue = Schema.Schema.Type<typeof UriAttributeValueSchema>

export const AttributeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The resource name for this attribute.' }),
  ),
  repeatedEnumValue: Schema.optionalKey(
    RepeatedEnumAttributeValueSchema.annotate({
      description:
        'When the attribute value type is REPEATED_ENUM, this contains the attribute value, and the other values fields must be empty.',
    }),
  ),
  uriValues: Schema.optionalKey(
    Schema.Array(UriAttributeValueSchema).annotate({
      description:
        'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
      'ATTRIBUTE_VALUE_TYPE_UNSPECIFIED',
      'BOOL',
      'ENUM',
      'URL',
      'REPEATED_ENUM',
    ]).annotate({
      description:
        'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
      readOnly: true,
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'The values for this attribute. The type of the values supplied must match that expected for that attribute. This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
    }),
  ),
}).annotate({
  description:
    'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
})

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const AttributeValueMetadataSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
    }),
  ),
  value: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The attribute value.' })),
}).annotate({ description: 'Metadata for supported attribute values.' })

export type AttributeValueMetadata = Schema.Schema.Type<typeof AttributeValueMetadataSchema>

export const AttributeMetadataSchema = Schema.Struct({
  deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized display name for the attribute, if available; otherwise, the English display name.',
    }),
  ),
  groupDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the attribute.' }),
  ),
  repeatable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the attribute supports multiple values. If false, only a single value should be provided.',
    }),
  ),
  valueMetadata: Schema.optionalKey(
    Schema.Array(AttributeValueMetadataSchema).annotate({
      description:
        'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
      'ATTRIBUTE_VALUE_TYPE_UNSPECIFIED',
      'BOOL',
      'ENUM',
      'URL',
      'REPEATED_ENUM',
    ]).annotate({
      description:
        'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
    }),
  ),
}).annotate({
  description:
    'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
})

export type AttributeMetadata = Schema.Schema.Type<typeof AttributeMetadataSchema>

export const AttributesSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(AttributeSchema).annotate({
      description: 'A collection of attributes that need to be updated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google identifier for this location in the form of `locations/{location_id}/attributes`.',
    }),
  ),
}).annotate({ description: 'A container for all the attributes for a given location.' })

export type Attributes = Schema.Schema.Type<typeof AttributesSchema>

export const MoreHoursTypeSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The human-readable English display name for the hours type.',
      readOnly: true,
    }),
  ),
  hoursTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A stable ID provided by Google for this hours type.',
      readOnly: true,
    }),
  ),
  localizedDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The human-readable localized display name for the hours type.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'More hours types that a business can offers, in addition to its regular hours.',
})

export type MoreHoursType = Schema.Schema.Type<typeof MoreHoursTypeSchema>

export const ServiceTypeSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The human-readable display name for the service type.',
      readOnly: true,
    }),
  ),
  serviceTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A stable ID (provided by Google) for this service type.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A message describing a service type that the business offers.' })

export type ServiceType = Schema.Schema.Type<typeof ServiceTypeSchema>

export const CategorySchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
      readOnly: true,
    }),
  ),
  moreHoursTypes: Schema.optionalKey(
    Schema.Array(MoreHoursTypeSchema).annotate({
      description: 'Output only. More hours types that are available for this business category.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A stable ID (provided by Google) for this category. The value must be specified when modifying the category (when creating or updating a location).',
    }),
  ),
  serviceTypes: Schema.optionalKey(
    Schema.Array(ServiceTypeSchema).annotate({
      description:
        'Output only. A list of all the service types that are available for this business category.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see `categories.list`.',
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const BatchGetCategoriesResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description:
        'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
    }),
  ),
}).annotate({ description: 'Response message for BusinessCategories.BatchGetBusinessCategories.' })

export type BatchGetCategoriesResponse = Schema.Schema.Type<typeof BatchGetCategoriesResponseSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const TimePeriodSchema = Schema.Struct({
  closeDay: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Required. Indicates the day of the week this period ends on.' }),
  ),
  closeTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Required. Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
    }),
  ),
  openDay: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Required. Indicates the day of the week this period starts on.' }),
  ),
  openTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Required. Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
    }),
  ),
}).annotate({
  description:
    'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
})

export type TimePeriod = Schema.Schema.Type<typeof TimePeriodSchema>

export const BusinessHoursSchema = Schema.Struct({
  periods: Schema.optionalKey(
    Schema.Array(TimePeriodSchema).annotate({
      description:
        'Required. A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
    }),
  ),
}).annotate({
  description:
    'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
})

export type BusinessHours = Schema.Schema.Type<typeof BusinessHoursSchema>

export const CategoriesSchema = Schema.Struct({
  additionalCategories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description:
        "Optional. Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
    }),
  ),
  primaryCategory: Schema.optionalKey(
    CategorySchema.annotate({
      description:
        'Required. Category that best describes the core business this location engages in.',
    }),
  ),
}).annotate({
  description:
    'A collection of categories that describes the business. During updates, both fields must be set. Clients are prohibited from individually updating the primary or additional categories using the update mask.',
})

export type Categories = Schema.Schema.Type<typeof CategoriesSchema>

export const ChainNameSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name for this chain.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BCP 47 code of language of the name.' }),
  ),
}).annotate({ description: 'Name to be used when displaying the chain.' })

export type ChainName = Schema.Schema.Type<typeof ChainNameSchema>

export const ChainUriSchema = Schema.Struct({
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The uri for this chain.' })),
}).annotate({ description: 'Url to be used when displaying the chain.' })

export type ChainUri = Schema.Schema.Type<typeof ChainUriSchema>

export const ChainSchema = Schema.Struct({
  chainNames: Schema.optionalKey(
    Schema.Array(ChainNameSchema).annotate({ description: 'Names of the chain.' }),
  ),
  locationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of locations that are part of this chain.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required. The chain's resource name, in the format `chains/{chain_id}`.",
    }),
  ),
  websites: Schema.optionalKey(
    Schema.Array(ChainUriSchema).annotate({ description: 'Websites of the chain.' }),
  ),
}).annotate({
  description: "A chain is a brand that your business's locations can be affiliated with.",
})

export type Chain = Schema.Schema.Type<typeof ChainSchema>

export const ClearLocationAssociationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for Locations.ClearLocationAssociationRequest.',
})

export type ClearLocationAssociationRequest = Schema.Schema.Type<
  typeof ClearLocationAssociationRequestSchema
>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const LabelSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description of the price list, section, or item.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Display name for the price list, section, or item.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
    }),
  ),
}).annotate({ description: 'Label to be used when displaying the price list, section, or item.' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const FreeFormServiceItemSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. This field represents the category name (i.e. the category's stable ID). The `category` and `service_type_id` should match the possible combinations provided in the `Category` message.",
    }),
  ),
  label: Schema.optionalKey(
    LabelSchema.annotate({
      description:
        'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. This field should only be set if the input is a custom service item. Standardized service types should be updated via service_type_id.',
    }),
  ),
}).annotate({
  description:
    'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
})

export type FreeFormServiceItem = Schema.Schema.Type<typeof FreeFormServiceItemSchema>

export const LatLngSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
    }),
  ),
}).annotate({
  description:
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
})

export type LatLng = Schema.Schema.Type<typeof LatLngSchema>

export const MetadataSchema = Schema.Struct({
  canDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location can be deleted using the API.',
      readOnly: true,
    }),
  ),
  canHaveBusinessCalls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the listing is eligible for business calls.',
      readOnly: true,
    }),
  ),
  canHaveFoodMenus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the listing is eligible for food menu.',
      readOnly: true,
    }),
  ),
  canModifyServiceList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the listing can modify the service list.',
      readOnly: true,
    }),
  ),
  canOperateHealthData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location can operate on Health data.',
      readOnly: true,
    }),
  ),
  canOperateLocalPost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the listing can manage local posts.',
      readOnly: true,
    }),
  ),
  canOperateLodgingData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location can operate on Lodging data.',
      readOnly: true,
    }),
  ),
  duplicateLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The location resource that this location duplicates.',
      readOnly: true,
    }),
  ),
  hasGoogleUpdated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates whether the place ID associated with this location has updates that need to be updated or rejected by the client. If this boolean is set, you should call the `getGoogleUpdated` method to lookup information that's needs to be verified.",
      readOnly: true,
    }),
  ),
  hasPendingEdits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
      readOnly: true,
    }),
  ),
  hasVoiceOfMerchant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates if the listing has Voice of Merchant. If this boolean is false, you should call the locations.getVoiceOfMerchantState API to get details as to why they do not have Voice of Merchant.',
      readOnly: true,
    }),
  ),
  mapsUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A link to the location on Maps.',
      readOnly: true,
    }),
  ),
  newReviewUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A link to the page on Google Search where a customer can leave a review for the location.',
      readOnly: true,
    }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If this locationappears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. This field can be set during Create calls, but not for Update.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Additional non-user-editable information about the location.' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const MoreHoursSchema = Schema.Struct({
  hoursTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
    }),
  ),
  periods: Schema.optionalKey(
    Schema.Array(TimePeriodSchema).annotate({
      description:
        'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
    }),
  ),
}).annotate({
  description: 'The time periods during which a location is open for certain types of business.',
})

export type MoreHours = Schema.Schema.Type<typeof MoreHoursSchema>

export const OpenInfoSchema = Schema.Struct({
  canReopen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether this business is eligible for re-open.',
      readOnly: true,
    }),
  ),
  openingDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Optional. The date on which the location first opened. If the exact day is not known, month and year only can be provided. The date must be in the past or be no more than one year in the future.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'OPEN_FOR_BUSINESS_UNSPECIFIED',
      'OPEN',
      'CLOSED_PERMANENTLY',
      'CLOSED_TEMPORARILY',
    ]).annotate({
      description:
        'Required. Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
    }),
  ),
}).annotate({ description: 'Information related to the opening state of the business.' })

export type OpenInfo = Schema.Schema.Type<typeof OpenInfoSchema>

export const PhoneNumbersSchema = Schema.Struct({
  additionalPhones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
    }),
  ),
  primaryPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
    }),
  ),
}).annotate({
  description:
    'A collection of phone numbers for the business. During updates, both fields must be set. Clients may not update just the primary or additional phone numbers using the update mask. International phone format is preferred, such as "+1 415 555 0132", see more in (https://developers.google.com/style/phone-numbers#international-phone-numbers).',
})

export type PhoneNumbers = Schema.Schema.Type<typeof PhoneNumbersSchema>

export const ProfileSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Description of the location in your own voice, not editable by anyone else.',
    }),
  ),
}).annotate({ description: "All information pertaining to the location's profile." })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const RelevantLocationSchema = Schema.Struct({
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Specify the location that is on the other side of the relation by its placeID.',
    }),
  ),
  relationType: Schema.optionalKey(
    Schema.Literals([
      'RELATION_TYPE_UNSPECIFIED',
      'DEPARTMENT_OF',
      'INDEPENDENT_ESTABLISHMENT_IN',
    ]).annotate({ description: 'Required. The type of the relationship.' }),
  ),
}).annotate({
  description:
    'Information about another location that is related to current one. The relation can be any one of DEPARTMENT_OF or INDEPENDENT_ESTABLISHMENT_OF, and the location specified here can be on either side (parent/child) of the location.',
})

export type RelevantLocation = Schema.Schema.Type<typeof RelevantLocationSchema>

export const RelationshipDataSchema = Schema.Struct({
  childrenLocations: Schema.optionalKey(
    Schema.Array(RelevantLocationSchema).annotate({
      description: 'The list of children locations that this location has relations with.',
    }),
  ),
  parentChain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the Chain that this location is member of. How to find Chain ID',
    }),
  ),
  parentLocation: Schema.optionalKey(
    RelevantLocationSchema.annotate({
      description: 'The parent location that this location has relations with.',
    }),
  ),
}).annotate({
  description: 'Information of all parent and children locations related to this one.',
})

export type RelationshipData = Schema.Schema.Type<typeof RelationshipDataSchema>

export const PlaceInfoSchema = Schema.Struct({
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the place. Must correspond to a region. (https://developers.google.com/places/web-service/supported_types#table3)',
    }),
  ),
  placeName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The localized name of the place. For example, `Scottsdale, AZ`.',
    }),
  ),
}).annotate({ description: "Defines an area that's represented by a place ID." })

export type PlaceInfo = Schema.Schema.Type<typeof PlaceInfoSchema>

export const PlacesSchema = Schema.Struct({
  placeInfos: Schema.optionalKey(
    Schema.Array(PlaceInfoSchema).annotate({
      description: 'The areas represented by place IDs. Limited to a maximum of 20 places.',
    }),
  ),
}).annotate({ description: 'Defines the union of areas represented by a set of places.' })

export type Places = Schema.Schema.Type<typeof PlacesSchema>

export const ServiceAreaBusinessSchema = Schema.Struct({
  businessType: Schema.optionalKey(
    Schema.Literals([
      'BUSINESS_TYPE_UNSPECIFIED',
      'CUSTOMER_LOCATION_ONLY',
      'CUSTOMER_AND_BUSINESS_LOCATION',
    ]).annotate({ description: 'Required. Indicates the type of the service area business.' }),
  ),
  places: Schema.optionalKey(
    PlacesSchema.annotate({
      description: 'The area that this business serves defined through a set of places.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. CLDR region code of the country/region that this service area business is based in. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland. This field is required for CUSTOMER_LOCATION_ONLY businesses, and is ignored otherwise. The region specified here can be different from regions for the areas that this business serves (e.g. service area businesses that provide services in regions other than the one that they are based in). If this location requires verification after creation, the address provided for verification purposes *must* be located within this region, and the business owner or their authorized representative *must* be able to receive postal mail at the provided verification address.',
    }),
  ),
}).annotate({
  description:
    "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
})

export type ServiceAreaBusiness = Schema.Schema.Type<typeof ServiceAreaBusinessSchema>

export const MoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const StructuredServiceItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description of structured service item. The character limit is 300.',
    }),
  ),
  serviceTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceType`. This information is provided by `BatchGetCategories` rpc service.',
    }),
  ),
}).annotate({
  description:
    'Represents a structured service offered by the merchant. For eg: toilet_installation.',
})

export type StructuredServiceItem = Schema.Schema.Type<typeof StructuredServiceItemSchema>

export const ServiceItemSchema = Schema.Struct({
  freeFormServiceItem: Schema.optionalKey(
    FreeFormServiceItemSchema.annotate({
      description: 'Optional. This field will be set case of free-form services data.',
    }),
  ),
  price: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'Optional. Represents the monetary price of the service item. We recommend that currency_code and units should be set when including a price. This will be treated as a fixed price for the service item.',
    }),
  ),
  structuredServiceItem: Schema.optionalKey(
    StructuredServiceItemSchema.annotate({
      description: 'Optional. This field will be set case of structured services data.',
    }),
  ),
}).annotate({
  description:
    'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
})

export type ServiceItem = Schema.Schema.Type<typeof ServiceItemSchema>

export const SpecialHourPeriodSchema = Schema.Struct({
  closeTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Optional. Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `closed` is false.',
    }),
  ),
  closed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
    }),
  ),
  endDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Optional. The calendar date this special hour period ends on. If `end_date` field is not set, default to the date specified in `start_date`. If set, this field must be equal to or at most 1 day after `start_date`.',
    }),
  ),
  openTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Optional. Valid values are 00:00-24:00 where 24:00 represents midnight at the end of the specified day field. Must be specified if `closed` is false.',
    }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({
      description: 'Required. The calendar date this special hour period starts on.',
    }),
  ),
}).annotate({
  description:
    "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
})

export type SpecialHourPeriod = Schema.Schema.Type<typeof SpecialHourPeriodSchema>

export const SpecialHoursSchema = Schema.Struct({
  specialHourPeriods: Schema.optionalKey(
    Schema.Array(SpecialHourPeriodSchema).annotate({
      description: "Required. A list of exceptions to the business's regular hours.",
    }),
  ),
}).annotate({
  description:
    "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
})

export type SpecialHours = Schema.Schema.Type<typeof SpecialHoursSchema>

export const PostalAddressSchema = Schema.Struct({
  addressLines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
    }),
  ),
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The name of the organization at the address.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
    }),
  ),
  sortingCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
    }),
  ),
  sublocality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
    }),
  ),
}).annotate({
  description:
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
})

export type PostalAddress = Schema.Schema.Type<typeof PostalAddressSchema>

export const LocationSchema = Schema.Struct({
  adWordsLocationExtensions: Schema.optionalKey(
    AdWordsLocationExtensionsSchema.annotate({
      description: 'Optional. Additional information that is surfaced in AdWords.',
    }),
  ),
  categories: Schema.optionalKey(
    CategoriesSchema.annotate({
      description: 'Optional. The different categories that describe the business.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Must be between 1-255 characters per label.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The language of the location. Set during creation and not updateable.',
    }),
  ),
  latlng: Schema.optionalKey(
    LatLngSchema.annotate({
      description:
        'Optional. User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Google Business Profile website. This field can only be updated by approved clients.',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'Output only. Additional non-user-editable information.',
      readOnly: true,
    }),
  ),
  moreHours: Schema.optionalKey(
    Schema.Array(MoreHoursSchema).annotate({
      description:
        "Optional. More hours for a business's different departments or specific customers.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google identifier for this location in the form: `locations/{location_id}`.',
    }),
  ),
  openInfo: Schema.optionalKey(
    OpenInfoSchema.annotate({
      description:
        'Optional. A flag that indicates whether the location is currently open for business.',
    }),
  ),
  phoneNumbers: Schema.optionalKey(
    PhoneNumbersSchema.annotate({
      description:
        'Optional. The different phone numbers that customers can use to get in touch with the business.',
    }),
  ),
  profile: Schema.optionalKey(
    ProfileSchema.annotate({
      description:
        'Optional. Describes your business in your own voice and shares with users the unique story of your business and offerings. This field is required for all categories except lodging categories (e.g. hotels, motels, inns).',
    }),
  ),
  regularHours: Schema.optionalKey(
    BusinessHoursSchema.annotate({ description: 'Optional. Operating hours for the business.' }),
  ),
  relationshipData: Schema.optionalKey(
    RelationshipDataSchema.annotate({
      description: 'Optional. All locations and chain related to this one.',
    }),
  ),
  serviceArea: Schema.optionalKey(
    ServiceAreaBusinessSchema.annotate({
      description:
        "Optional. Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
    }),
  ),
  serviceItems: Schema.optionalKey(
    Schema.Array(ServiceItemSchema).annotate({
      description:
        'Optional. List of services supported by merchants. A service can be haircut, install water heater, etc. Duplicated service items will be removed automatically.',
    }),
  ),
  specialHours: Schema.optionalKey(
    SpecialHoursSchema.annotate({
      description:
        'Optional. Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours. This field cannot be set without regular hours.',
    }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. External identifier for this location, which must be unique within a given account. This is a means of associating the location with your own records.',
    }),
  ),
  storefrontAddress: Schema.optionalKey(
    PostalAddressSchema.annotate({
      description:
        'Optional. A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address. This field should only be set for businesses that have a storefront. This field should not be set for locations of type `CUSTOMER_LOCATION_ONLY`.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
    }),
  ),
  websiteUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
    }),
  ),
}).annotate({
  description:
    'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const GoogleLocationSchema = Schema.Struct({
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        'The sparsely populated Location information. This field can be re-used in CreateLocation if it is not currently claimed by a user.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
    }),
  ),
  requestAdminRightsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
    }),
  ),
}).annotate({
  description:
    'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
})

export type GoogleLocation = Schema.Schema.Type<typeof GoogleLocationSchema>

export const GoogleUpdatedLocationSchema = Schema.Struct({
  diffMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'The fields that Google updated.' }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({ description: 'The Google-updated version of this location.' }),
  ),
  pendingMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fields that have pending edits that haven't yet been pushed to Maps and Search.",
    }),
  ),
}).annotate({ description: 'Represents a location that was modified by Google.' })

export type GoogleUpdatedLocation = Schema.Schema.Type<typeof GoogleUpdatedLocationSchema>

export const ListAttributeMetadataResponseSchema = Schema.Struct({
  attributeMetadata: Schema.optionalKey(
    Schema.Array(AttributeMetadataSchema).annotate({
      description: 'A collection of attribute metadata for the available attributes.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
    }),
  ),
}).annotate({ description: 'Response for AttributesService.ListAttributeMetadata.' })

export type ListAttributeMetadataResponse = Schema.Schema.Type<
  typeof ListAttributeMetadataResponseSchema
>

export const ListCategoriesResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description: 'The matching categories based on the requested parameters.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListCategories`.',
    }),
  ),
}).annotate({ description: 'Response message for BusinessCategories.ListCategories.' })

export type ListCategoriesResponse = Schema.Schema.Type<typeof ListCategoriesResponseSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({ description: 'The locations.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The approximate number of Locations in the list irrespective of pagination.',
    }),
  ),
}).annotate({ description: 'Response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const SearchChainsResponseSchema = Schema.Struct({
  chains: Schema.optionalKey(
    Schema.Array(ChainSchema).annotate({
      description:
        'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
    }),
  ),
}).annotate({ description: 'Response message for Locations.SearchChains.' })

export type SearchChainsResponse = Schema.Schema.Type<typeof SearchChainsResponseSchema>

export const SearchGoogleLocationsRequestSchema = Schema.Struct({
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        'Location to search for. If provided, will find locations which match the provided location details.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
    }),
  ),
}).annotate({ description: 'Request message for GoogleLocations.SearchGoogleLocations.' })

export type SearchGoogleLocationsRequest = Schema.Schema.Type<
  typeof SearchGoogleLocationsRequestSchema
>

export const SearchGoogleLocationsResponseSchema = Schema.Struct({
  googleLocations: Schema.optionalKey(
    Schema.Array(GoogleLocationSchema).annotate({
      description:
        'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
    }),
  ),
}).annotate({ description: 'Response message for GoogleLocations.SearchGoogleLocations.' })

export type SearchGoogleLocationsResponse = Schema.Schema.Type<
  typeof SearchGoogleLocationsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1AttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      categoryName: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
      showAll: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAttributeMetadataResponseSchema),
})

export const getV1CategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCategoriesResponseSchema),
})

export const getV1CategoriesBatchGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      regionCode: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchGetCategoriesResponseSchema),
})

export const getV1ChainsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      chainName: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchChainsResponseSchema),
})

export const postV1GoogleLocationsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchGoogleLocationsRequestSchema),
  response: Schema.toStandardSchemaV1(SearchGoogleLocationsResponseSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributesSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      attributeMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AttributesSchema),
  response: Schema.toStandardSchemaV1(AttributesSchema),
})

export const postV1NameAssociateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AssociateLocationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameClearLocationAssociationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClearLocationAssociationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1NameGetGoogleUpdatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributesSchema),
})

export const getV1ParentLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const postV1ParentLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocationSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})
