import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AdWordsLocationExtensionsSchema = Type.Object(
  {
    adPhone: Type.Optional(
      Type.String({
        description:
          "Required. An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
      }),
    ),
  },
  {
    ref: 'AdWordsLocationExtensions',
    description: 'Additional information that is surfaced in AdWords.',
  },
)

export type AdWordsLocationExtensions = Static<typeof AdWordsLocationExtensionsSchema>

export const AssociateLocationRequestSchema = Type.Object(
  {
    placeId: Type.Optional(
      Type.String({
        description: 'The association to establish. If not set, it indicates no match.',
      }),
    ),
  },
  {
    ref: 'AssociateLocationRequest',
    description: 'Request message for Locations.AssociateLocationRequest.',
  },
)

export type AssociateLocationRequest = Static<typeof AssociateLocationRequestSchema>

export const RepeatedEnumAttributeValueSchema = Type.Object(
  {
    setValues: Type.Optional(
      Type.Array(Type.String(), { description: 'Enum values that are set.' }),
    ),
    unsetValues: Type.Optional(
      Type.Array(Type.String(), { description: 'Enum values that are unset.' }),
    ),
  },
  {
    ref: 'RepeatedEnumAttributeValue',
    description:
      'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
  },
)

export type RepeatedEnumAttributeValue = Static<typeof RepeatedEnumAttributeValueSchema>

export const UriAttributeValueSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({ description: 'Required. The proposed URI value for this attribute.' }),
    ),
  },
  { ref: 'UriAttributeValue', description: 'Values for an attribute with a `value_type` of URL.' },
)

export type UriAttributeValue = Static<typeof UriAttributeValueSchema>

export const AttributeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Required. The resource name for this attribute.' }),
    ),
    repeatedEnumValue: Type.Optional(RepeatedEnumAttributeValueSchema),
    uriValues: Type.Optional(
      Type.Array(UriAttributeValueSchema, {
        description:
          'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
      }),
    ),
    valueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTRIBUTE_VALUE_TYPE_UNSPECIFIED'),
          Type.Literal('BOOL'),
          Type.Literal('ENUM'),
          Type.Literal('URL'),
          Type.Literal('REPEATED_ENUM'),
        ],
        {
          description:
            'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
          readOnly: true,
        },
      ),
    ),
    values: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'The values for this attribute. The type of the values supplied must match that expected for that attribute. This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
      }),
    ),
  },
  {
    ref: 'Attribute',
    description:
      'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributeValueMetadataSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
      }),
    ),
    value: Type.Optional(Type.Any({ description: 'The attribute value.' })),
  },
  { ref: 'AttributeValueMetadata', description: 'Metadata for supported attribute values.' },
)

export type AttributeValueMetadata = Static<typeof AttributeValueMetadataSchema>

export const AttributeMetadataSchema = Type.Object(
  {
    deprecated: Type.Optional(
      Type.Boolean({
        description:
          'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      }),
    ),
    groupDisplayName: Type.Optional(
      Type.String({
        description:
          'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
      }),
    ),
    parent: Type.Optional(Type.String({ description: 'The unique identifier for the attribute.' })),
    repeatable: Type.Optional(
      Type.Boolean({
        description:
          'If true, the attribute supports multiple values. If false, only a single value should be provided.',
      }),
    ),
    valueMetadata: Type.Optional(
      Type.Array(AttributeValueMetadataSchema, {
        description:
          'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
      }),
    ),
    valueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTRIBUTE_VALUE_TYPE_UNSPECIFIED'),
          Type.Literal('BOOL'),
          Type.Literal('ENUM'),
          Type.Literal('URL'),
          Type.Literal('REPEATED_ENUM'),
        ],
        {
          description:
            'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
        },
      ),
    ),
  },
  {
    ref: 'AttributeMetadata',
    description:
      'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
  },
)

export type AttributeMetadata = Static<typeof AttributeMetadataSchema>

export const AttributesSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(AttributeSchema, {
        description: 'A collection of attributes that need to be updated.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Google identifier for this location in the form of `locations/{location_id}/attributes`.',
      }),
    ),
  },
  { ref: 'Attributes', description: 'A container for all the attributes for a given location.' },
)

export type Attributes = Static<typeof AttributesSchema>

export const MoreHoursTypeSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The human-readable English display name for the hours type.',
        readOnly: true,
      }),
    ),
    hoursTypeId: Type.Optional(
      Type.String({
        description: 'Output only. A stable ID provided by Google for this hours type.',
        readOnly: true,
      }),
    ),
    localizedDisplayName: Type.Optional(
      Type.String({
        description: 'Output only. The human-readable localized display name for the hours type.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MoreHoursType',
    description: 'More hours types that a business can offers, in addition to its regular hours.',
  },
)

export type MoreHoursType = Static<typeof MoreHoursTypeSchema>

export const ServiceTypeSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The human-readable display name for the service type.',
        readOnly: true,
      }),
    ),
    serviceTypeId: Type.Optional(
      Type.String({
        description: 'Output only. A stable ID (provided by Google) for this service type.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ServiceType',
    description: 'A message describing a service type that the business offers.',
  },
)

export type ServiceType = Static<typeof ServiceTypeSchema>

export const CategorySchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
        readOnly: true,
      }),
    ),
    moreHoursTypes: Type.Optional(
      Type.Array(MoreHoursTypeSchema, {
        description: 'Output only. More hours types that are available for this business category.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. A stable ID (provided by Google) for this category. The value must be specified when modifying the category (when creating or updating a location).',
      }),
    ),
    serviceTypes: Type.Optional(
      Type.Array(ServiceTypeSchema, {
        description:
          'Output only. A list of all the service types that are available for this business category.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Category',
    description:
      'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see `categories.list`.',
  },
)

export type Category = Static<typeof CategorySchema>

export const BatchGetCategoriesResponseSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(CategorySchema, {
        description:
          'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
      }),
    ),
  },
  {
    ref: 'BatchGetCategoriesResponse',
    description: 'Response message for BusinessCategories.BatchGetBusinessCategories.',
  },
)

export type BatchGetCategoriesResponse = Static<typeof BatchGetCategoriesResponseSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const TimePeriodSchema = Type.Object(
  {
    closeDay: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Required. Indicates the day of the week this period ends on.' },
      ),
    ),
    closeTime: Type.Optional(TimeOfDaySchema),
    openDay: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Required. Indicates the day of the week this period starts on.' },
      ),
    ),
    openTime: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'TimePeriod',
    description:
      'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
  },
)

export type TimePeriod = Static<typeof TimePeriodSchema>

export const BusinessHoursSchema = Type.Object(
  {
    periods: Type.Optional(
      Type.Array(TimePeriodSchema, {
        description:
          'Required. A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    ref: 'BusinessHours',
    description:
      'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
  },
)

export type BusinessHours = Static<typeof BusinessHoursSchema>

export const CategoriesSchema = Type.Object(
  {
    additionalCategories: Type.Optional(
      Type.Array(CategorySchema, {
        description:
          "Optional. Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
      }),
    ),
    primaryCategory: Type.Optional(CategorySchema),
  },
  {
    ref: 'Categories',
    description:
      'A collection of categories that describes the business. During updates, both fields must be set. Clients are prohibited from individually updating the primary or additional categories using the update mask.',
  },
)

export type Categories = Static<typeof CategoriesSchema>

export const ChainNameSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name for this chain.' })),
    languageCode: Type.Optional(
      Type.String({ description: 'The BCP 47 code of language of the name.' }),
    ),
  },
  { ref: 'ChainName', description: 'Name to be used when displaying the chain.' },
)

export type ChainName = Static<typeof ChainNameSchema>

export const ChainUriSchema = Type.Object(
  { uri: Type.Optional(Type.String({ description: 'The uri for this chain.' })) },
  { ref: 'ChainUri', description: 'Url to be used when displaying the chain.' },
)

export type ChainUri = Static<typeof ChainUriSchema>

export const ChainSchema = Type.Object(
  {
    chainNames: Type.Optional(Type.Array(ChainNameSchema, { description: 'Names of the chain.' })),
    locationCount: Type.Optional(
      Type.Integer({ description: 'Number of locations that are part of this chain.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: "Required. The chain's resource name, in the format `chains/{chain_id}`.",
      }),
    ),
    websites: Type.Optional(Type.Array(ChainUriSchema, { description: 'Websites of the chain.' })),
  },
  {
    ref: 'Chain',
    description: "A chain is a brand that your business's locations can be affiliated with.",
  },
)

export type Chain = Static<typeof ChainSchema>

export const ClearLocationAssociationRequestSchema = Type.Object(
  {},
  {
    ref: 'ClearLocationAssociationRequest',
    description: 'Request message for Locations.ClearLocationAssociationRequest.',
  },
)

export type ClearLocationAssociationRequest = Static<typeof ClearLocationAssociationRequestSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const LabelSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the price list, section, or item.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. Display name for the price list, section, or item.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
      }),
    ),
  },
  {
    ref: 'Label',
    description: 'Label to be used when displaying the price list, section, or item.',
  },
)

export type Label = Static<typeof LabelSchema>

export const FreeFormServiceItemSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        description:
          "Required. This field represents the category name (i.e. the category's stable ID). The `category` and `service_type_id` should match the possible combinations provided in the `Category` message.",
      }),
    ),
    label: Type.Optional(LabelSchema),
  },
  {
    ref: 'FreeFormServiceItem',
    description:
      'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
  },
)

export type FreeFormServiceItem = Static<typeof FreeFormServiceItemSchema>

export const LatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'LatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type LatLng = Static<typeof LatLngSchema>

export const MetadataSchema = Type.Object(
  {
    canDelete: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the location can be deleted using the API.',
        readOnly: true,
      }),
    ),
    canHaveBusinessCalls: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the listing is eligible for business calls.',
        readOnly: true,
      }),
    ),
    canHaveFoodMenus: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the listing is eligible for food menu.',
        readOnly: true,
      }),
    ),
    canModifyServiceList: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the listing can modify the service list.',
        readOnly: true,
      }),
    ),
    canOperateHealthData: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the location can operate on Health data.',
        readOnly: true,
      }),
    ),
    canOperateLocalPost: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the listing can manage local posts.',
        readOnly: true,
      }),
    ),
    canOperateLodgingData: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the location can operate on Lodging data.',
        readOnly: true,
      }),
    ),
    duplicateLocation: Type.Optional(
      Type.String({
        description: 'Output only. The location resource that this location duplicates.',
        readOnly: true,
      }),
    ),
    hasGoogleUpdated: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates whether the place ID associated with this location has updates that need to be updated or rejected by the client. If this boolean is set, you should call the `getGoogleUpdated` method to lookup information that's needs to be verified.",
        readOnly: true,
      }),
    ),
    hasPendingEdits: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
        readOnly: true,
      }),
    ),
    hasVoiceOfMerchant: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates if the listing has Voice of Merchant. If this boolean is false, you should call the locations.getVoiceOfMerchantState API to get details as to why they do not have Voice of Merchant.',
        readOnly: true,
      }),
    ),
    mapsUri: Type.Optional(
      Type.String({ description: 'Output only. A link to the location on Maps.', readOnly: true }),
    ),
    newReviewUri: Type.Optional(
      Type.String({
        description:
          'Output only. A link to the page on Google Search where a customer can leave a review for the location.',
        readOnly: true,
      }),
    ),
    placeId: Type.Optional(
      Type.String({
        description:
          'Output only. If this locationappears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. This field can be set during Create calls, but not for Update.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Metadata', description: 'Additional non-user-editable information about the location.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const MoreHoursSchema = Type.Object(
  {
    hoursTypeId: Type.Optional(
      Type.String({
        description:
          'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
      }),
    ),
    periods: Type.Optional(
      Type.Array(TimePeriodSchema, {
        description:
          'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    ref: 'MoreHours',
    description: 'The time periods during which a location is open for certain types of business.',
  },
)

export type MoreHours = Static<typeof MoreHoursSchema>

export const OpenInfoSchema = Type.Object(
  {
    canReopen: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether this business is eligible for re-open.',
        readOnly: true,
      }),
    ),
    openingDate: Type.Optional(DateSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPEN_FOR_BUSINESS_UNSPECIFIED'),
          Type.Literal('OPEN'),
          Type.Literal('CLOSED_PERMANENTLY'),
          Type.Literal('CLOSED_TEMPORARILY'),
        ],
        {
          description:
            'Required. Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
        },
      ),
    ),
  },
  { ref: 'OpenInfo', description: 'Information related to the opening state of the business.' },
)

export type OpenInfo = Static<typeof OpenInfoSchema>

export const PhoneNumbersSchema = Type.Object(
  {
    additionalPhones: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
      }),
    ),
    primaryPhone: Type.Optional(
      Type.String({
        description:
          'Required. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      }),
    ),
  },
  {
    ref: 'PhoneNumbers',
    description:
      'A collection of phone numbers for the business. During updates, both fields must be set. Clients may not update just the primary or additional phone numbers using the update mask. International phone format is preferred, such as "+1 415 555 0132", see more in (https://developers.google.com/style/phone-numbers#international-phone-numbers).',
  },
)

export type PhoneNumbers = Static<typeof PhoneNumbersSchema>

export const ProfileSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Required. Description of the location in your own voice, not editable by anyone else.',
      }),
    ),
  },
  { ref: 'Profile', description: "All information pertaining to the location's profile." },
)

export type Profile = Static<typeof ProfileSchema>

export const RelevantLocationSchema = Type.Object(
  {
    placeId: Type.Optional(
      Type.String({
        description:
          'Required. Specify the location that is on the other side of the relation by its placeID.',
      }),
    ),
    relationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATION_TYPE_UNSPECIFIED'),
          Type.Literal('DEPARTMENT_OF'),
          Type.Literal('INDEPENDENT_ESTABLISHMENT_IN'),
        ],
        { description: 'Required. The type of the relationship.' },
      ),
    ),
  },
  {
    ref: 'RelevantLocation',
    description:
      'Information about another location that is related to current one. The relation can be any one of DEPARTMENT_OF or INDEPENDENT_ESTABLISHMENT_OF, and the location specified here can be on either side (parent/child) of the location.',
  },
)

export type RelevantLocation = Static<typeof RelevantLocationSchema>

export const RelationshipDataSchema = Type.Object(
  {
    childrenLocations: Type.Optional(
      Type.Array(RelevantLocationSchema, {
        description: 'The list of children locations that this location has relations with.',
      }),
    ),
    parentChain: Type.Optional(
      Type.String({
        description:
          'The resource name of the Chain that this location is member of. How to find Chain ID',
      }),
    ),
    parentLocation: Type.Optional(RelevantLocationSchema),
  },
  {
    ref: 'RelationshipData',
    description: 'Information of all parent and children locations related to this one.',
  },
)

export type RelationshipData = Static<typeof RelationshipDataSchema>

export const PlaceInfoSchema = Type.Object(
  {
    placeId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the place. Must correspond to a region. (https://developers.google.com/places/web-service/supported_types#table3)',
      }),
    ),
    placeName: Type.Optional(
      Type.String({
        description: 'Required. The localized name of the place. For example, `Scottsdale, AZ`.',
      }),
    ),
  },
  { ref: 'PlaceInfo', description: "Defines an area that's represented by a place ID." },
)

export type PlaceInfo = Static<typeof PlaceInfoSchema>

export const PlacesSchema = Type.Object(
  {
    placeInfos: Type.Optional(
      Type.Array(PlaceInfoSchema, {
        description: 'The areas represented by place IDs. Limited to a maximum of 20 places.',
      }),
    ),
  },
  { ref: 'Places', description: 'Defines the union of areas represented by a set of places.' },
)

export type Places = Static<typeof PlacesSchema>

export const ServiceAreaBusinessSchema = Type.Object(
  {
    businessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUSINESS_TYPE_UNSPECIFIED'),
          Type.Literal('CUSTOMER_LOCATION_ONLY'),
          Type.Literal('CUSTOMER_AND_BUSINESS_LOCATION'),
        ],
        { description: 'Required. Indicates the type of the service area business.' },
      ),
    ),
    places: Type.Optional(PlacesSchema),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Immutable. CLDR region code of the country/region that this service area business is based in. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland. This field is required for CUSTOMER_LOCATION_ONLY businesses, and is ignored otherwise. The region specified here can be different from regions for the areas that this business serves (e.g. service area businesses that provide services in regions other than the one that they are based in). If this location requires verification after creation, the address provided for verification purposes *must* be located within this region, and the business owner or their authorized representative *must* be able to receive postal mail at the provided verification address.',
      }),
    ),
  },
  {
    ref: 'ServiceAreaBusiness',
    description:
      "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
  },
)

export type ServiceAreaBusiness = Static<typeof ServiceAreaBusinessSchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const StructuredServiceItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of structured service item. The character limit is 300.',
      }),
    ),
    serviceTypeId: Type.Optional(
      Type.String({
        description:
          'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceType`. This information is provided by `BatchGetCategories` rpc service.',
      }),
    ),
  },
  {
    ref: 'StructuredServiceItem',
    description:
      'Represents a structured service offered by the merchant. For eg: toilet_installation.',
  },
)

export type StructuredServiceItem = Static<typeof StructuredServiceItemSchema>

export const ServiceItemSchema = Type.Object(
  {
    freeFormServiceItem: Type.Optional(FreeFormServiceItemSchema),
    price: Type.Optional(MoneySchema),
    structuredServiceItem: Type.Optional(StructuredServiceItemSchema),
  },
  {
    ref: 'ServiceItem',
    description:
      'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
  },
)

export type ServiceItem = Static<typeof ServiceItemSchema>

export const SpecialHourPeriodSchema = Type.Object(
  {
    closeTime: Type.Optional(TimeOfDaySchema),
    closed: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
      }),
    ),
    endDate: Type.Optional(DateSchema),
    openTime: Type.Optional(TimeOfDaySchema),
    startDate: Type.Optional(DateSchema),
  },
  {
    ref: 'SpecialHourPeriod',
    description:
      "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
  },
)

export type SpecialHourPeriod = Static<typeof SpecialHourPeriodSchema>

export const SpecialHoursSchema = Type.Object(
  {
    specialHourPeriods: Type.Optional(
      Type.Array(SpecialHourPeriodSchema, {
        description: "Required. A list of exceptions to the business's regular hours.",
      }),
    ),
  },
  {
    ref: 'SpecialHours',
    description:
      "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
  },
)

export type SpecialHours = Static<typeof SpecialHoursSchema>

export const PostalAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: Type.Optional(
      Type.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: Type.Optional(
      Type.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    ref: 'PostalAddress',
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export type PostalAddress = Static<typeof PostalAddressSchema>

export const LocationSchema = Type.Object(
  {
    adWordsLocationExtensions: Type.Optional(AdWordsLocationExtensionsSchema),
    categories: Type.Optional(CategoriesSchema),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Must be between 1-255 characters per label.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Immutable. The language of the location. Set during creation and not updateable.',
      }),
    ),
    latlng: Type.Optional(LatLngSchema),
    metadata: Type.Optional(MetadataSchema),
    moreHours: Type.Optional(
      Type.Array(MoreHoursSchema, {
        description:
          "Optional. More hours for a business's different departments or specific customers.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Google identifier for this location in the form: `locations/{location_id}`.',
      }),
    ),
    openInfo: Type.Optional(OpenInfoSchema),
    phoneNumbers: Type.Optional(PhoneNumbersSchema),
    profile: Type.Optional(ProfileSchema),
    regularHours: Type.Optional(BusinessHoursSchema),
    relationshipData: Type.Optional(RelationshipDataSchema),
    serviceArea: Type.Optional(ServiceAreaBusinessSchema),
    serviceItems: Type.Optional(
      Type.Array(ServiceItemSchema, {
        description:
          'Optional. List of services supported by merchants. A service can be haircut, install water heater, etc. Duplicated service items will be removed automatically.',
      }),
    ),
    specialHours: Type.Optional(SpecialHoursSchema),
    storeCode: Type.Optional(
      Type.String({
        description:
          'Optional. External identifier for this location, which must be unique within a given account. This is a means of associating the location with your own records.',
      }),
    ),
    storefrontAddress: Type.Optional(PostalAddressSchema),
    title: Type.Optional(
      Type.String({
        description:
          'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      }),
    ),
    websiteUri: Type.Optional(
      Type.String({
        description:
          'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      }),
    ),
  },
  {
    ref: 'Location',
    description:
      'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  },
)

export type Location = Static<typeof LocationSchema>

export const GoogleLocationSchema = Type.Object(
  {
    location: Type.Optional(LocationSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
      }),
    ),
    requestAdminRightsUri: Type.Optional(
      Type.String({
        description:
          'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
      }),
    ),
  },
  {
    ref: 'GoogleLocation',
    description:
      'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
  },
)

export type GoogleLocation = Static<typeof GoogleLocationSchema>

export const GoogleUpdatedLocationSchema = Type.Object(
  {
    diffMask: Type.Optional(Type.String({ description: 'The fields that Google updated.' })),
    location: Type.Optional(LocationSchema),
    pendingMask: Type.Optional(
      Type.String({
        description:
          "The fields that have pending edits that haven't yet been pushed to Maps and Search.",
      }),
    ),
  },
  {
    ref: 'GoogleUpdatedLocation',
    description: 'Represents a location that was modified by Google.',
  },
)

export type GoogleUpdatedLocation = Static<typeof GoogleUpdatedLocationSchema>

export const ListAttributeMetadataResponseSchema = Type.Object(
  {
    attributeMetadata: Type.Optional(
      Type.Array(AttributeMetadataSchema, {
        description: 'A collection of attribute metadata for the available attributes.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
  },
  {
    ref: 'ListAttributeMetadataResponse',
    description: 'Response for AttributesService.ListAttributeMetadata.',
  },
)

export type ListAttributeMetadataResponse = Static<typeof ListAttributeMetadataResponseSchema>

export const ListCategoriesResponseSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(CategorySchema, {
        description: 'The matching categories based on the requested parameters.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListCategories`.',
      }),
    ),
  },
  {
    ref: 'ListCategoriesResponse',
    description: 'Response message for BusinessCategories.ListCategories.',
  },
)

export type ListCategoriesResponse = Static<typeof ListCategoriesResponseSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(Type.Array(LocationSchema, { description: 'The locations.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The approximate number of Locations in the list irrespective of pagination.',
      }),
    ),
  },
  { ref: 'ListLocationsResponse', description: 'Response message for Locations.ListLocations.' },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const SearchChainsResponseSchema = Type.Object(
  {
    chains: Type.Optional(
      Type.Array(ChainSchema, {
        description:
          'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
      }),
    ),
  },
  { ref: 'SearchChainsResponse', description: 'Response message for Locations.SearchChains.' },
)

export type SearchChainsResponse = Static<typeof SearchChainsResponseSchema>

export const SearchGoogleLocationsRequestSchema = Type.Object(
  {
    location: Type.Optional(LocationSchema),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
      }),
    ),
  },
  {
    ref: 'SearchGoogleLocationsRequest',
    description: 'Request message for GoogleLocations.SearchGoogleLocations.',
  },
)

export type SearchGoogleLocationsRequest = Static<typeof SearchGoogleLocationsRequestSchema>

export const SearchGoogleLocationsResponseSchema = Type.Object(
  {
    googleLocations: Type.Optional(
      Type.Array(GoogleLocationSchema, {
        description:
          'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
      }),
    ),
  },
  {
    ref: 'SearchGoogleLocationsResponse',
    description: 'Response message for GoogleLocations.SearchGoogleLocations.',
  },
)

export type SearchGoogleLocationsResponse = Static<typeof SearchGoogleLocationsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
