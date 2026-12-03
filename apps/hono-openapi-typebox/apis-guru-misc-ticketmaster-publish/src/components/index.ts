import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AccessDatesSchema = Type.Object(
  {
    endApproximate: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag to indicate whether or not the access end date is approximated',
        examples: ['yyyy-MM-ddThh-mm-ssZ'],
        default: false,
      }),
    ),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Event's end access time",
        examples: ['yyyy-MM-ddThh-mm-ssZ'],
      }),
    ),
    startApproximate: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag to indicate whether or not the access start date is approximated',
        default: false,
      }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Event's start access time",
        examples: ['yyyy-MM-ddThh-mm-ssZ'],
      }),
    ),
  },
  { ref: 'AccessDates', description: "Event's Access Date" },
)

export type AccessDates = Static<typeof AccessDatesSchema>

export const AddressSchema = Type.Object(
  {
    line1s: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Aaddress first line - multi-lingual fields',
        examples: ['en-us: line1'],
      }),
    ),
    line2s: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Address second line - multi-lingual fields',
        examples: ['en-us:line2'],
      }),
    ),
    line3s: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Address third line - multi-lingual fields',
        examples: ['en-us:line3'],
      }),
    ),
  },
  { ref: 'Address', description: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const AreaSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
  },
  { ref: 'Area', description: 'Area' },
)

export type Area = Static<typeof AreaSchema>

export const LevelSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The ID of the classification's level" })),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: "The Name of the classification's level - multi-lingual fields",
      }),
    ),
  },
  { ref: 'Level' },
)

export type Level = Static<typeof LevelSchema>

export const SegmentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The ID of the classification's level" })),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: "The Name of the classification's level - multi-lingual fields",
      }),
    ),
  },
  { ref: 'Segment', description: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const ClassificationSchema = Type.Object(
  {
    genre: Type.Optional(LevelSchema),
    primary: Type.Optional(Type.Boolean({ default: false })),
    segment: Type.Optional(SegmentSchema),
    subGenre: Type.Optional(LevelSchema),
    subType: Type.Optional(LevelSchema),
    type: Type.Optional(LevelSchema),
  },
  { ref: 'Classification', description: 'Classification' },
)

export type Classification = Static<typeof ClassificationSchema>

export const ImageSchema = Type.Object(
  {
    attribution: Type.Optional(Type.String({ description: 'Attribution of the image' })),
    domains: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description: 'Domains on which this image should be displayed',
      }),
    ),
    fallback: Type.Optional(
      Type.Boolean({
        description: "true if the image is not the event's image but a fallbak image",
        default: false,
      }),
    ),
    height: Type.Optional(Type.Integer({ description: 'Height of the image' })),
    ratio: Type.Optional(
      Type.Union([Type.Literal('16_9'), Type.Literal('3_2'), Type.Literal('4_3')], {
        description: 'Aspect ratio of the image',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'Public URL of the image' })),
    width: Type.Optional(Type.Integer({ description: 'Width of the image' })),
  },
  { ref: 'Image', description: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const RelationshipSchema = Type.Object(
  {},
  { ref: 'Relationship', description: 'Relationship' },
)

export type Relationship = Static<typeof RelationshipSchema>

export const SourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_-]*$',
        description: "ID of the entity in the source's system",
      }),
    ),
    name: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9_-]*$', description: "Source's name" })),
  },
  { ref: 'Source', description: 'Source' },
)

export type Source = Static<typeof SourceSchema>

export const AttractionSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        default: false,
      }),
    ),
    additionalInfos: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional informations of the entity - multi-lingual fields',
        examples: ['en-us: additionalInfo'],
      }),
    ),
    classifications: Type.Optional(
      Type.Array(ClassificationSchema, { description: "Attraction's classifications" }),
    ),
    descriptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Descriptions of the entity - multi-lingual fields',
        examples: ['en-us: description'],
      }),
    ),
    discoverable: Type.Optional(
      Type.Boolean({
        description: 'True if the entity is dicoverable in discovery API',
        default: false,
      }),
    ),
    images: Type.Optional(
      Type.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
    references: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'References of this entity in an other system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      }),
    ),
    relationships: Type.Optional(
      Type.Array(RelationshipSchema, {
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      }),
    ),
    source: Type.Optional(SourceSchema),
    test: Type.Optional(
      Type.Boolean({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
        default: false,
      }),
    ),
    type: Type.Union([Type.Literal('event'), Type.Literal('venue'), Type.Literal('attraction')], {
      description: 'Type of the entity',
    }),
    url: Type.Optional(Type.String({ description: 'URL of a web site detail page of the entity' })),
    version: Type.Optional(
      Type.Integer({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
    ),
  },
  { ref: 'Attraction', description: 'Attraction' },
)

export type Attraction = Static<typeof AttractionSchema>

export const AttractionExtensionsSchema = Type.Object(
  {},
  { ref: 'AttractionExtensions', description: "All Attraction's extensions" },
)

export type AttractionExtensions = Static<typeof AttractionExtensionsSchema>

export const ChangeSchema = Type.Object(
  {
    from: Type.Optional(
      Type.String({ description: 'Json path of the source entity when using the move operation.' }),
    ),
    op: Type.Union(
      [
        Type.Literal('add'),
        Type.Literal('remove'),
        Type.Literal('replace'),
        Type.Literal('move'),
        Type.Literal('copy'),
        Type.Literal('test'),
      ],
      { description: 'Operation to apply on the entity.' },
    ),
    path: Type.String({
      description:
        'Json path from the root of the document to the place where the change should be applied.',
    }),
    value: Type.Optional(
      Type.Object({}, { description: 'Data to change. MUST be a valid json object.' }),
    ),
  },
  { ref: 'Change', description: 'This class defines the Changes on the Publish API' },
)

export type Change = Static<typeof ChangeSchema>

export const AugmentationDataSchema = Type.Object(
  {
    changes: Type.Array(ChangeSchema, {
      description: 'List of changes to apply to the related entity',
    }),
    relatedEntityId: Type.String({
      description: 'Id of the entity to apply the augmentation data.',
    }),
    relatedEntityType: Type.Union(
      [Type.Literal('event'), Type.Literal('attraction'), Type.Literal('venue')],
      { description: 'The type of the entity to apply the augmentation data.' },
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
      }),
    ),
    source: Type.String({ description: 'The source where the augementation data came from' }),
    versionNumber: Type.Integer({
      description:
        'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
    }),
  },
  {
    ref: 'AugmentationData',
    description: 'This class defines the Augmentation Data on the Publish API',
  },
)

export type AugmentationData = Static<typeof AugmentationDataSchema>

export const DateTimeZoneSchema = Type.Object(
  { fixed: Type.Optional(Type.Boolean({ default: false })), id: Type.Optional(Type.String()) },
  { ref: 'DateTimeZone' },
)

export type DateTimeZone = Static<typeof DateTimeZoneSchema>

export const ChronologySchema = Type.Object(
  { zone: Type.Optional(DateTimeZoneSchema) },
  { ref: 'Chronology' },
)

export type Chronology = Static<typeof ChronologySchema>

export const CitySchema = Type.Object(
  {
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
  },
  { ref: 'City', description: 'City' },
)

export type City = Static<typeof CitySchema>

export const CountrySchema = Type.Object(
  {
    countryCode: Type.Optional(Type.String({ description: 'Country code (ISO 3166)' })),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
  },
  { ref: 'Country', description: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const DurationFieldTypeSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'DurationFieldType' },
)

export type DurationFieldType = Static<typeof DurationFieldTypeSchema>

export const DurationFieldSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    precise: Type.Optional(Type.Boolean({ default: false })),
    supported: Type.Optional(Type.Boolean({ default: false })),
    type: Type.Optional(DurationFieldTypeSchema),
    unitMillis: Type.Optional(Type.Integer()),
  },
  { ref: 'DurationField' },
)

export type DurationField = Static<typeof DurationFieldSchema>

export const DateTimeFieldTypeSchema = Type.Object(
  {
    durationType: Type.Optional(DurationFieldTypeSchema),
    name: Type.Optional(Type.String()),
    rangeDurationType: Type.Optional(DurationFieldTypeSchema),
  },
  { ref: 'DateTimeFieldType' },
)

export type DateTimeFieldType = Static<typeof DateTimeFieldTypeSchema>

export const DateTimeFieldSchema = Type.Object(
  {
    durationField: Type.Optional(DurationFieldSchema),
    leapDurationField: Type.Optional(DurationFieldSchema),
    lenient: Type.Optional(Type.Boolean({ default: false })),
    maximumValue: Type.Optional(Type.Integer()),
    minimumValue: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    rangeDurationField: Type.Optional(DurationFieldSchema),
    supported: Type.Optional(Type.Boolean({ default: false })),
    type: Type.Optional(DateTimeFieldTypeSchema),
  },
  { ref: 'DateTimeField' },
)

export type DateTimeField = Static<typeof DateTimeFieldSchema>

export const DisplaySettingExtensionSchema = Type.Object(
  {},
  { ref: 'DisplaySettingExtension', description: "Event's display settings extension" },
)

export type DisplaySettingExtension = Static<typeof DisplaySettingExtensionSchema>

export const DmaSchema = Type.Object(
  { id: Type.Optional(Type.Integer({ description: "DMS's id" })) },
  { ref: 'Dma', description: 'DMA (Designated Market Area)' },
)

export type Dma = Static<typeof DmaSchema>

export const LocalTimeSchema = Type.Object(
  {
    chronology: Type.Optional(ChronologySchema),
    fieldTypes: Type.Optional(Type.Array(DateTimeFieldTypeSchema)),
    fields: Type.Optional(Type.Array(DateTimeFieldSchema)),
    hourOfDay: Type.Optional(Type.Integer()),
    millisOfDay: Type.Optional(Type.Integer()),
    millisOfSecond: Type.Optional(Type.Integer()),
    minuteOfHour: Type.Optional(Type.Integer()),
    secondOfMinute: Type.Optional(Type.Integer()),
    values: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'LocalTime' },
)

export type LocalTime = Static<typeof LocalTimeSchema>

export const EndDatesSchema = Type.Object(
  {
    approximate: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag to indicate whether or not the end date is approximated',
        default: false,
      }),
    ),
    dateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The event end date time',
        examples: ['yyyy-MM-ddThh-mm-ssZ'],
      }),
    ),
    localTime: Type.Optional(LocalTimeSchema),
  },
  { ref: 'EndDates', description: "Event's End Dates" },
)

export type EndDates = Static<typeof EndDatesSchema>

export const EntitlementSchema = Type.Object(
  {
    data: Type.Object(
      {},
      { description: 'The actual entitlements information to add to the entity' },
    ),
    relatedEntityId: Type.Optional(
      Type.String({
        description:
          'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
      }),
    ),
    relatedEntitySource: Type.Optional(SourceSchema),
    relatedEntityType: Type.Union(
      [Type.Literal('event'), Type.Literal('venue'), Type.Literal('attraction')],
      { description: 'The type of the entity to add this entitlement to' },
    ),
    source: Type.Literal('ticketmaster', {
      description: 'Source of the extension, where it came from',
    }),
    versionNumber: Type.Optional(
      Type.Integer({
        description:
          'Version of the entitlements. Version is to prevent to override an entitlements with an older one',
      }),
    ),
  },
  { ref: 'Entitlement', description: 'This class defines an entitlement data on the Publish API' },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const EntityChangesSchema = Type.Object(
  {
    changes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    newlyCreated: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'EntityChanges' },
)

export type EntityChanges = Static<typeof EntityChangesSchema>

export const StartDatesSchema = Type.Object(
  {
    dateTBA: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag to indicate whether or not the start date is TBA',
        default: false,
      }),
    ),
    dateTBD: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag to indicate whether or not the start date is TBD',
        default: false,
      }),
    ),
    dateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The event start datetime',
        examples: ['yyyy-MM-ddThh:mm:ssZ'],
      }),
    ),
    localDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The event start date in local date',
        examples: ['yyyy-MM-dd'],
      }),
    ),
    localTime: Type.Optional(LocalTimeSchema),
    noSpecificTime: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag to indicate whether or not the event has no specific time',
        default: false,
      }),
    ),
    timeTBA: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag to indicate whether or not the start time is TBA',
        default: false,
      }),
    ),
  },
  { ref: 'StartDates', description: "Event's Start Dates" },
)

export type StartDates = Static<typeof StartDatesSchema>

export const EventStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('onsale'),
          Type.Literal('offsale'),
          Type.Literal('canceled'),
          Type.Literal('postponed'),
          Type.Literal('rescheduled'),
        ],
        { description: "The event's status code" },
      ),
    ),
  },
  { ref: 'EventStatus', description: "Event's Status" },
)

export type EventStatus = Static<typeof EventStatusSchema>

export const EventDatesSchema = Type.Object(
  {
    access: Type.Optional(AccessDatesSchema),
    end: Type.Optional(EndDatesSchema),
    start: Type.Optional(StartDatesSchema),
    status: Type.Optional(EventStatusSchema),
    timezone: Type.Optional(Type.String({ description: "Event's timezone" })),
  },
  { ref: 'EventDates', description: "Event's Dates" },
)

export type EventDates = Static<typeof EventDatesSchema>

export const LocationSchema = Type.Object(
  {
    latitude: Type.Optional(Type.Number({ description: 'Latitude' })),
    longitude: Type.Optional(Type.Number({ description: 'Longitude' })),
  },
  { ref: 'Location', description: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const StateSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
    stateCode: Type.Optional(Type.String({ description: 'State code' })),
  },
  { ref: 'State', description: 'State' },
)

export type State = Static<typeof StateSchema>

export const PlaceSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    area: Type.Optional(AreaSchema),
    city: Type.Optional(CitySchema),
    country: Type.Optional(CountrySchema),
    location: Type.Optional(LocationSchema),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'Postal code / zipcode of the place' })),
    state: Type.Optional(StateSchema),
  },
  { ref: 'Place', description: 'Place' },
)

export type Place = Static<typeof PlaceSchema>

export const PriceRangeSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: 'Currency' })),
    max: Type.Optional(Type.Number({ description: 'Maximum price' })),
    min: Type.Optional(Type.Number({ description: 'Minimum price' })),
    type: Type.Optional(Type.Literal('standard', { description: 'Type of price' })),
  },
  { ref: 'PriceRange', description: 'PriceRange' },
)

export type PriceRange = Static<typeof PriceRangeSchema>

export const PromoterSchema = Type.Object(
  {
    descriptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Description of the promoter - multi-lingual fields',
        examples: ['en-us: description'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Id of the promoter' })),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Name of the promoter - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
  },
  { ref: 'Promoter', description: 'Promoter' },
)

export type Promoter = Static<typeof PromoterSchema>

export const PublicVisibilitySchema = Type.Object(
  {
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The end of the public visibility. The date and time when the event will be public visible',
      }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The start of the public visibility. The date and time when the event will be public visible',
      }),
    ),
    visible: Type.Optional(
      Type.Boolean({
        description: 'True if you want to have the event visible in the discovery API',
        default: false,
      }),
    ),
  },
  {
    ref: 'PublicVisibility',
    description: 'The class defines the public visibility period on the Discovery/Publish API.',
  },
)

export type PublicVisibility = Static<typeof PublicVisibilitySchema>

export const PresaleSchema = Type.Object(
  {
    descriptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Description of the presale - multi-lingual fields',
        examples: ['en-us: description'],
      }),
    ),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Presale's end dates. The date and time when the presale will end",
      }),
    ),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Name of the presale - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Presale's start dates. The date and time when the presale will start",
      }),
    ),
    url: Type.Optional(Type.String({ description: 'Presale link URL' })),
  },
  { ref: 'Presale', description: "Event's Presale Info" },
)

export type Presale = Static<typeof PresaleSchema>

export const PublicSaleDatesSchema = Type.Object(
  {
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Public sale's end dates. The date and time when the public sale will end",
      }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Public sale's start dates. The date and time when the public sale will start",
      }),
    ),
    startTBD: Type.Optional(
      Type.Boolean({
        description: "True if the public sale's date is to be determined",
        default: false,
      }),
    ),
  },
  { ref: 'PublicSaleDates', description: "Event's Public Onsales Dates" },
)

export type PublicSaleDates = Static<typeof PublicSaleDatesSchema>

export const EventSalesDatesSchema = Type.Object(
  {
    presales: Type.Optional(
      Type.Array(PresaleSchema, { description: 'Presale information on this event' }),
    ),
    public: Type.Optional(PublicSaleDatesSchema),
  },
  { ref: 'EventSalesDates', description: "Event's Sales Dates" },
)

export type EventSalesDates = Static<typeof EventSalesDatesSchema>

export const VenueBoxOfficeInfoSchema = Type.Object(
  {
    acceptedPaymentDetails: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue box office accepted payment details - multi-lingual fields',
        examples: ['en-us:paymentDetails'],
      }),
    ),
    openHoursDetails: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue box office opening hours - multi-lingual fields',
        examples: ['en-us:openHours'],
      }),
    ),
    phoneNumberDetails: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue box office phone number - multi-lingual fields',
        examples: ['en-us:phoneNumbers'],
      }),
    ),
    willCallDetails: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue box office will call details - multi-lingual fields',
        examples: ['en-us:willCall'],
      }),
    ),
  },
  { ref: 'VenueBoxOfficeInfo', description: 'Venue box office information' },
)

export type VenueBoxOfficeInfo = Static<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = Type.Object(
  {
    childRules: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue children rules - multi-lingual fields',
        examples: ['en-us: rule'],
      }),
    ),
    generalRules: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue general rules - multi-lingual fields',
        examples: ['en-us: rule'],
      }),
    ),
  },
  { ref: 'VenueGeneralInfo', description: 'Venue general information' },
)

export type VenueGeneralInfo = Static<typeof VenueGeneralInfoSchema>

export const MarketSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: "Market's id" })) },
  { ref: 'Market', description: 'Market' },
)

export type Market = Static<typeof MarketSchema>

export const TwitterSchema = Type.Object(
  {
    handle: Type.Optional(
      Type.Literal('@a Twitter handle', {
        description: 'Twitter handle',
        examples: ['@a Twitter handle exampe'],
      }),
    ),
    hashtags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Twitter hashtags',
        examples: ['#hashtag example #hashtag another example'],
      }),
    ),
  },
  { ref: 'Twitter', description: 'Twitter data' },
)

export type Twitter = Static<typeof TwitterSchema>

export const SocialSchema = Type.Object(
  { twitter: Type.Optional(TwitterSchema) },
  { ref: 'Social', description: 'Social networks data' },
)

export type Social = Static<typeof SocialSchema>

export const VenueSchema = Type.Object(
  {
    accessibleSeatingDetails: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue accessible seating details - multi-lingual fields',
        examples: ['en-us:seatingDetails'],
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        default: false,
      }),
    ),
    additionalInfos: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional informations of the entity - multi-lingual fields',
        examples: ['en-us: additionalInfo'],
      }),
    ),
    address: Type.Optional(AddressSchema),
    boxOfficeInfo: Type.Optional(VenueBoxOfficeInfoSchema),
    city: Type.Optional(CitySchema),
    country: Type.Optional(CountrySchema),
    currency: Type.Optional(
      Type.String({ description: 'Default currency of ticket prices for events in this venue' }),
    ),
    descriptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Descriptions of the entity - multi-lingual fields',
        examples: ['en-us: description'],
      }),
    ),
    discoverable: Type.Optional(
      Type.Boolean({
        description: 'True if the entity is dicoverable in discovery API',
        default: false,
      }),
    ),
    distance: Type.Optional(Type.Number()),
    dma: Type.Optional(
      Type.Array(DmaSchema, {
        description: 'The list of associated DMAs (Designated Market Areas) of the venue',
      }),
    ),
    generalInfo: Type.Optional(VenueGeneralInfoSchema),
    images: Type.Optional(
      Type.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    location: Type.Optional(LocationSchema),
    markets: Type.Optional(Type.Array(MarketSchema, { description: 'Markets of the venue' })),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
    parkingDetails: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Venue parking info - multi-lingual fields',
        examples: ['en-us:parkingDetails'],
      }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'Postal code / zipcode of the venue' })),
    references: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'References of this entity in an other system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      }),
    ),
    relationships: Type.Optional(
      Type.Array(RelationshipSchema, {
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      }),
    ),
    social: Type.Optional(SocialSchema),
    source: Type.Optional(SourceSchema),
    state: Type.Optional(StateSchema),
    test: Type.Optional(
      Type.Boolean({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
        default: false,
      }),
    ),
    timezone: Type.Optional(Type.String({ description: 'Timezone of the venue' })),
    type: Type.Union([Type.Literal('event'), Type.Literal('venue'), Type.Literal('attraction')], {
      description: 'Type of the entity',
    }),
    units: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ description: 'URL of a web site detail page of the entity' })),
    version: Type.Optional(
      Type.Integer({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
    ),
  },
  { ref: 'Venue', description: 'Venue' },
)

export type Venue = Static<typeof VenueSchema>

export const EventSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        default: false,
      }),
    ),
    additionalInfos: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional informations of the entity - multi-lingual fields',
        examples: ['en-us: additionalInfo'],
      }),
    ),
    attractions: Type.Optional(
      Type.Array(AttractionSchema, { description: 'Ordered Attraction related to the event' }),
    ),
    classifications: Type.Optional(
      Type.Array(ClassificationSchema, { description: "Event's classifications" }),
    ),
    dates: Type.Optional(EventDatesSchema),
    descriptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Descriptions of the entity - multi-lingual fields',
        examples: ['en-us: description'],
      }),
    ),
    discoverable: Type.Optional(
      Type.Boolean({
        description: 'True if the entity is dicoverable in discovery API',
        default: false,
      }),
    ),
    distance: Type.Optional(Type.Number()),
    images: Type.Optional(
      Type.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    infos: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Any information related to the event - multi-lingual fields',
        examples: ['en-us: info'],
      }),
    ),
    location: Type.Optional(LocationSchema),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
    place: Type.Optional(PlaceSchema),
    pleaseNotes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Any notes related to the event - multi-lingual fields',
        examples: ['en-us: note'],
      }),
    ),
    priceRanges: Type.Optional(
      Type.Array(PriceRangeSchema, {
        uniqueItems: true,
        description: 'Price ranges of this event',
      }),
    ),
    promoter: Type.Optional(PromoterSchema),
    publicVisibility: Type.Optional(PublicVisibilitySchema),
    references: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'References of this entity in an other system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      }),
    ),
    relationships: Type.Optional(
      Type.Array(RelationshipSchema, {
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      }),
    ),
    sales: Type.Optional(EventSalesDatesSchema),
    source: Type.Optional(SourceSchema),
    test: Type.Optional(
      Type.Boolean({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
        default: false,
      }),
    ),
    type: Type.Union([Type.Literal('event'), Type.Literal('venue'), Type.Literal('attraction')], {
      description: 'Type of the entity',
    }),
    units: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ description: 'URL of a web site detail page of the entity' })),
    venue: Type.Optional(VenueSchema),
    version: Type.Optional(
      Type.Integer({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
    ),
  },
  { ref: 'Event', description: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventExtensionsSchema = Type.Object(
  {},
  { ref: 'EventExtensions', description: "All Event's extensions" },
)

export type EventExtensions = Static<typeof EventExtensionsSchema>

export const ExtensionSchema = Type.Object({}, { ref: 'Extension' })

export type Extension = Static<typeof ExtensionSchema>

export const ExtensionDataSchema = Type.Object(
  {
    data: Type.Object({}, { description: 'The actual information to add to the entity' }),
    relatedEntityId: Type.Optional(
      Type.String({
        description:
          'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
      }),
    ),
    relatedEntitySource: Type.Optional(SourceSchema),
    relatedEntityType: Type.Union(
      [Type.Literal('event'), Type.Literal('venue'), Type.Literal('attraction')],
      { description: 'The type of the entity to add this extensions to' },
    ),
    source: Type.String({ description: 'Source of the extension, where it came from' }),
    type: Type.String({ description: 'The type of the extension. This represent the data sent' }),
    versionNumber: Type.Optional(
      Type.Integer({
        description:
          'Version of the extensions. Version is to prevent to override an extension with an older one',
      }),
    ),
  },
  { ref: 'ExtensionData', description: 'This class defines an extenstion data on the Publish API' },
)

export type ExtensionData = Static<typeof ExtensionDataSchema>

export const GeometrySchema = Type.Object(
  { location: Type.Optional(LocationSchema) },
  { ref: 'Geometry' },
)

export type Geometry = Static<typeof GeometrySchema>

export const GeocodeExtensionSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    county: Type.Optional(Type.String()),
    formattedAddress: Type.Optional(Type.String()),
    geometry: Type.Optional(GeometrySchema),
    postalCode: Type.Optional(Type.String()),
    route: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    streetNumber: Type.Optional(Type.String()),
  },
  { ref: 'GeocodeExtension' },
)

export type GeocodeExtension = Static<typeof GeocodeExtensionSchema>

export const GeolocationVenueExtensionsSchema = Type.Object(
  {},
  { ref: 'GeolocationVenueExtensions', description: "Venue's geocode extension" },
)

export type GeolocationVenueExtensions = Static<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = Type.Object(
  {},
  { ref: 'HostExtension', description: "Venue's Host extension" },
)

export type HostExtension = Static<typeof HostExtensionSchema>

export const IngestionResultSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Id of the entity ingested in the discovery api' }),
    ),
    ignoredProperties: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description: 'List properties that are ignored in the validation',
      }),
    ),
    invalidProperties: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), { description: 'List of invalid properties' }),
    ),
    invalidValues: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), { description: 'List of invalid values' }),
    ),
    missingProperties: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description:
          'List of properties that should be present in your entity to ease its dicovery',
      }),
    ),
    status: Type.Union(
      [Type.Literal('Error'), Type.Literal('SuccessWarning'), Type.Literal('Success')],
      { description: 'Status of the result' },
    ),
    unknownProperties: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description: 'List of unknown properties that will be dropped',
      }),
    ),
  },
  {
    ref: 'IngestionResult',
    description: 'This class defines the IngestionResult on the Publish API',
  },
)

export type IngestionResult = Static<typeof IngestionResultSchema>

export const RegionRestrictionsSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Array(Type.String(), { description: 'Restrictions based on regions' }),
    ),
  },
  {
    ref: 'RegionRestrictions',
    description: 'This class defines an entitlement data on the Publish API',
  },
)

export type RegionRestrictions = Static<typeof RegionRestrictionsSchema>

export const LicensingInformationSchema = Type.Object(
  {
    license: Type.String({ description: 'License name' }),
    regionRestriction: Type.Optional(RegionRestrictionsSchema),
  },
  {
    ref: 'LicensingInformation',
    description: 'This class defines an entitlement data on the Publish API',
  },
)

export type LicensingInformation = Static<typeof LicensingInformationSchema>

export const LocaleSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    displayCountry: Type.Optional(Type.String()),
    displayLanguage: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    displayScript: Type.Optional(Type.String()),
    displayVariant: Type.Optional(Type.String()),
    extensionKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    iso3Country: Type.Optional(Type.String()),
    iso3Language: Type.Optional(Type.String()),
    language: Type.Optional(Type.String()),
    script: Type.Optional(Type.String()),
    unicodeLocaleAttributes: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    unicodeLocaleKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    variant: Type.Optional(Type.String()),
  },
  { ref: 'Locale' },
)

export type Locale = Static<typeof LocaleSchema>

export const ParkingSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      }),
    ),
    url: Type.Optional(Type.String({ description: 'Url to the web page of the parking' })),
  },
  { ref: 'Parking', description: 'Parking' },
)

export type Parking = Static<typeof ParkingSchema>

export const TatExtensionSchema = Type.Object(
  {},
  { ref: 'TatExtension', description: 'The Attraction Tool (TAT) extension' },
)

export type TatExtension = Static<typeof TatExtensionSchema>

export const TicketmasterAttractionExtensionsSchema = Type.Object(
  {},
  {
    ref: 'TicketmasterAttractionExtensions',
    description: "Attraction's extension (ticketmaster source)",
  },
)

export type TicketmasterAttractionExtensions = Static<typeof TicketmasterAttractionExtensionsSchema>

export const TicketmasterEventExtensionsSchema = Type.Object(
  {},
  { ref: 'TicketmasterEventExtensions', description: "Event's extension (ticketmaster source)" },
)

export type TicketmasterEventExtensions = Static<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = Type.Object(
  {},
  { ref: 'TicketmasterVenueExtensions', description: "Venue's extension (ticketmaster source)" },
)

export type TicketmasterVenueExtensions = Static<typeof TicketmasterVenueExtensionsSchema>

export const VenueExtensionsSchema = Type.Object(
  {},
  { ref: 'VenueExtensions', description: "All Venue's extensions" },
)

export type VenueExtensions = Static<typeof VenueExtensionsSchema>

export const VideoSchema = Type.Object(
  {
    embedUrl: Type.Optional(Type.String({ description: 'The url of the embeded video' })),
    licensingInformation: LicensingInformationSchema,
    source: SourceSchema,
    url: Type.String({ description: 'The url of the video' }),
  },
  { ref: 'Video', description: 'This class defines an entitlement data on the Publish API' },
)

export type Video = Static<typeof VideoSchema>

export const AugmentationDataRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AugmentationDataSchema)) } },
  description: 'Patch to apply',
  required: true,
}
export const VideoRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VideoSchema)) } },
  description: 'Video data',
  required: true,
}
