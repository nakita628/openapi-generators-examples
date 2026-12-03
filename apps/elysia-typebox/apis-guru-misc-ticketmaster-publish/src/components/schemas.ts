import { t } from 'elysia'

export const AccessDatesSchema = t.Object(
  {
    endApproximate: t.Optional(
      t.Boolean({
        example: 'yyyy-MM-ddThh-mm-ssZ',
        description: 'Boolean flag to indicate whether or not the access end date is approximated',
        default: false,
      }),
    ),
    endDateTime: t.Optional(
      t.Date({ example: 'yyyy-MM-ddThh-mm-ssZ', description: "Event's end access time" }),
    ),
    startApproximate: t.Optional(
      t.Boolean({
        description:
          'Boolean flag to indicate whether or not the access start date is approximated',
        default: false,
      }),
    ),
    startDateTime: t.Optional(
      t.Date({ example: 'yyyy-MM-ddThh-mm-ssZ', description: "Event's start access time" }),
    ),
  },
  { description: "Event's Access Date" },
)

export const AddressSchema = t.Object(
  {
    line1s: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: line1',
        description: 'Aaddress first line - multi-lingual fields',
      }),
    ),
    line2s: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:line2',
        description: 'Address second line - multi-lingual fields',
      }),
    ),
    line3s: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:line3',
        description: 'Address third line - multi-lingual fields',
      }),
    ),
  },
  { description: 'Address' },
)

export const AreaSchema = t.Object(
  {
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
  },
  { description: 'Area' },
)

export const LevelSchema = t.Object({
  id: t.Optional(t.String({ description: "The ID of the classification's level" })),
  names: t.Optional(
    t.Record(t.String(), t.String(), {
      description: "The Name of the classification's level - multi-lingual fields",
    }),
  ),
})

export const SegmentSchema = t.Object(
  {
    id: t.Optional(t.String({ description: "The ID of the classification's level" })),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        description: "The Name of the classification's level - multi-lingual fields",
      }),
    ),
  },
  { description: 'Segment' },
)

export const ClassificationSchema = t.Object(
  {
    genre: t.Optional(LevelSchema),
    primary: t.Optional(t.Boolean({ default: false })),
    segment: t.Optional(SegmentSchema),
    subGenre: t.Optional(LevelSchema),
    subType: t.Optional(LevelSchema),
    type: t.Optional(LevelSchema),
  },
  { description: 'Classification' },
)

export const ImageSchema = t.Object(
  {
    attribution: t.Optional(t.String({ description: 'Attribution of the image' })),
    domains: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description: 'Domains on which this image should be displayed',
      }),
    ),
    fallback: t.Optional(
      t.Boolean({
        description: "true if the image is not the event's image but a fallbak image",
        default: false,
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the image',
      }),
    ),
    ratio: t.Optional(
      t.UnionEnum(['16_9', '3_2', '4_3'], {
        description: 'Aspect ratio of the image',
        default: undefined,
      }),
    ),
    url: t.Optional(t.String({ description: 'Public URL of the image' })),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the image',
      }),
    ),
  },
  { description: 'Image' },
)

export const RelationshipSchema = t.Object({}, { description: 'Relationship' })

export const SourceSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_-]*$',
        description: "ID of the entity in the source's system",
      }),
    ),
    name: t.Optional(t.String({ pattern: '^[a-zA-Z0-9_-]*$', description: "Source's name" })),
  },
  { description: 'Source' },
)

export const AttractionSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        default: false,
      }),
    ),
    additionalInfos: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: additionalInfo',
        description: 'Additional informations of the entity - multi-lingual fields',
      }),
    ),
    classifications: t.Optional(
      t.Array(ClassificationSchema, { description: "Attraction's classifications" }),
    ),
    descriptions: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: description',
        description: 'Descriptions of the entity - multi-lingual fields',
      }),
    ),
    discoverable: t.Optional(
      t.Boolean({
        description: 'True if the entity is dicoverable in discovery API',
        default: false,
      }),
    ),
    images: t.Optional(
      t.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
    references: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'sourceName: id',
        description:
          'References of this entity in an other system. Reference is the exact same entity',
      }),
    ),
    relationships: t.Optional(
      t.Array(RelationshipSchema, {
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      }),
    ),
    source: t.Optional(SourceSchema),
    test: t.Optional(
      t.Boolean({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
        default: false,
      }),
    ),
    type: t.UnionEnum(['event', 'venue', 'attraction'], {
      description: 'Type of the entity',
      default: undefined,
    }),
    url: t.Optional(t.String({ description: 'URL of a web site detail page of the entity' })),
    version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
    ),
  },
  { description: 'Attraction' },
)

export const AttractionExtensionsSchema = t.Object(
  {},
  { description: "All Attraction's extensions" },
)

export const ChangeSchema = t.Object(
  {
    from: t.Optional(
      t.String({ description: 'Json path of the source entity when using the move operation.' }),
    ),
    op: t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
      description: 'Operation to apply on the entity.',
      default: undefined,
    }),
    path: t.String({
      description:
        'Json path from the root of the document to the place where the change should be applied.',
    }),
    value: t.Optional(
      t.Object({}, { description: 'Data to change. MUST be a valid json object.' }),
    ),
  },
  { description: 'This class defines the Changes on the Publish API' },
)

export const AugmentationDataSchema = t.Object(
  {
    changes: t.Array(ChangeSchema, {
      description: 'List of changes to apply to the related entity',
    }),
    relatedEntityId: t.String({ description: 'Id of the entity to apply the augmentation data.' }),
    relatedEntityType: t.UnionEnum(['event', 'attraction', 'venue'], {
      description: 'The type of the entity to apply the augmentation data.',
      default: undefined,
    }),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
      }),
    ),
    source: t.String({ description: 'The source where the augementation data came from' }),
    versionNumber: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
    }),
  },
  { description: 'This class defines the Augmentation Data on the Publish API' },
)

export const DateTimeZoneSchema = t.Object({
  fixed: t.Optional(t.Boolean({ default: false })),
  id: t.Optional(t.String()),
})

export const ChronologySchema = t.Object({ zone: t.Optional(DateTimeZoneSchema) })

export const CitySchema = t.Object(
  {
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
  },
  { description: 'City' },
)

export const CountrySchema = t.Object(
  {
    countryCode: t.Optional(t.String({ description: 'Country code (ISO 3166)' })),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
  },
  { description: 'Country' },
)

export const DurationFieldTypeSchema = t.Object({ name: t.Optional(t.String()) })

export const DurationFieldSchema = t.Object({
  name: t.Optional(t.String()),
  precise: t.Optional(t.Boolean({ default: false })),
  supported: t.Optional(t.Boolean({ default: false })),
  type: t.Optional(DurationFieldTypeSchema),
  unitMillis: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DateTimeFieldTypeSchema = t.Object({
  durationType: t.Optional(DurationFieldTypeSchema),
  name: t.Optional(t.String()),
  rangeDurationType: t.Optional(DurationFieldTypeSchema),
})

export const DateTimeFieldSchema = t.Object({
  durationField: t.Optional(DurationFieldSchema),
  leapDurationField: t.Optional(DurationFieldSchema),
  lenient: t.Optional(t.Boolean({ default: false })),
  maximumValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  minimumValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  name: t.Optional(t.String()),
  rangeDurationField: t.Optional(DurationFieldSchema),
  supported: t.Optional(t.Boolean({ default: false })),
  type: t.Optional(DateTimeFieldTypeSchema),
})

export const DisplaySettingExtensionSchema = t.Object(
  {},
  { description: "Event's display settings extension" },
)

export const DmaSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "DMS's id",
      }),
    ),
  },
  { description: 'DMA (Designated Market Area)' },
)

export const LocalTimeSchema = t.Object({
  chronology: t.Optional(ChronologySchema),
  fieldTypes: t.Optional(t.Array(DateTimeFieldTypeSchema)),
  fields: t.Optional(t.Array(DateTimeFieldSchema)),
  hourOfDay: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  millisOfDay: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  millisOfSecond: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  minuteOfHour: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  secondOfMinute: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  values: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
})

export const EndDatesSchema = t.Object(
  {
    approximate: t.Optional(
      t.Boolean({
        description: 'Boolean flag to indicate whether or not the end date is approximated',
        default: false,
      }),
    ),
    dateTime: t.Optional(
      t.Date({ example: 'yyyy-MM-ddThh-mm-ssZ', description: 'The event end date time' }),
    ),
    localTime: t.Optional(LocalTimeSchema),
  },
  { description: "Event's End Dates" },
)

export const EntitlementSchema = t.Object(
  {
    data: t.Object({}, { description: 'The actual entitlements information to add to the entity' }),
    relatedEntityId: t.Optional(
      t.String({
        description:
          'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
      }),
    ),
    relatedEntitySource: t.Optional(SourceSchema),
    relatedEntityType: t.UnionEnum(['event', 'venue', 'attraction'], {
      description: 'The type of the entity to add this entitlement to',
      default: undefined,
    }),
    source: t.Literal('ticketmaster', {
      description: 'Source of the extension, where it came from',
    }),
    versionNumber: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Version of the entitlements. Version is to prevent to override an entitlements with an older one',
      }),
    ),
  },
  { description: 'This class defines an entitlement data on the Publish API' },
)

export const EntityChangesSchema = t.Object({
  changes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  newlyCreated: t.Optional(t.Boolean({ default: false })),
})

export const StartDatesSchema = t.Object(
  {
    dateTBA: t.Optional(
      t.Boolean({
        description: 'Boolean flag to indicate whether or not the start date is TBA',
        default: false,
      }),
    ),
    dateTBD: t.Optional(
      t.Boolean({
        description: 'Boolean flag to indicate whether or not the start date is TBD',
        default: false,
      }),
    ),
    dateTime: t.Optional(
      t.Date({ example: 'yyyy-MM-ddThh:mm:ssZ', description: 'The event start datetime' }),
    ),
    localDate: t.Optional(
      t.Date({ example: 'yyyy-MM-dd', description: 'The event start date in local date' }),
    ),
    localTime: t.Optional(LocalTimeSchema),
    noSpecificTime: t.Optional(
      t.Boolean({
        description: 'Boolean flag to indicate whether or not the event has no specific time',
        default: false,
      }),
    ),
    timeTBA: t.Optional(
      t.Boolean({
        description: 'Boolean flag to indicate whether or not the start time is TBA',
        default: false,
      }),
    ),
  },
  { description: "Event's Start Dates" },
)

export const EventStatusSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(['onsale', 'offsale', 'canceled', 'postponed', 'rescheduled'], {
        description: "The event's status code",
        default: undefined,
      }),
    ),
  },
  { description: "Event's Status" },
)

export const EventDatesSchema = t.Object(
  {
    access: t.Optional(AccessDatesSchema),
    end: t.Optional(EndDatesSchema),
    start: t.Optional(StartDatesSchema),
    status: t.Optional(EventStatusSchema),
    timezone: t.Optional(t.String({ description: "Event's timezone" })),
  },
  { description: "Event's Dates" },
)

export const LocationSchema = t.Object(
  {
    latitude: t.Optional(t.Number({ description: 'Latitude' })),
    longitude: t.Optional(t.Number({ description: 'Longitude' })),
  },
  { description: 'Location' },
)

export const StateSchema = t.Object(
  {
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
    stateCode: t.Optional(t.String({ description: 'State code' })),
  },
  { description: 'State' },
)

export const PlaceSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    area: t.Optional(AreaSchema),
    city: t.Optional(CitySchema),
    country: t.Optional(CountrySchema),
    location: t.Optional(LocationSchema),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
    postalCode: t.Optional(t.String({ description: 'Postal code / zipcode of the place' })),
    state: t.Optional(StateSchema),
  },
  { description: 'Place' },
)

export const PriceRangeSchema = t.Object(
  {
    currency: t.Optional(t.String({ description: 'Currency' })),
    max: t.Optional(t.Number({ format: 'double', description: 'Maximum price' })),
    min: t.Optional(t.Number({ format: 'double', description: 'Minimum price' })),
    type: t.Optional(t.Literal('standard', { description: 'Type of price' })),
  },
  { description: 'PriceRange' },
)

export const PromoterSchema = t.Object(
  {
    descriptions: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: description',
        description: 'Description of the promoter - multi-lingual fields',
      }),
    ),
    id: t.Optional(t.String({ description: 'Id of the promoter' })),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Name of the promoter - multi-lingual fields',
      }),
    ),
  },
  { description: 'Promoter' },
)

export const PublicVisibilitySchema = t.Object(
  {
    endDateTime: t.Optional(
      t.Date({
        description:
          'The end of the public visibility. The date and time when the event will be public visible',
      }),
    ),
    startDateTime: t.Optional(
      t.Date({
        description:
          'The start of the public visibility. The date and time when the event will be public visible',
      }),
    ),
    visible: t.Optional(
      t.Boolean({
        description: 'True if you want to have the event visible in the discovery API',
        default: false,
      }),
    ),
  },
  { description: 'The class defines the public visibility period on the Discovery/Publish API.' },
)

export const PresaleSchema = t.Object(
  {
    descriptions: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: description',
        description: 'Description of the presale - multi-lingual fields',
      }),
    ),
    endDateTime: t.Optional(
      t.Date({ description: "Presale's end dates. The date and time when the presale will end" }),
    ),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Name of the presale - multi-lingual fields',
      }),
    ),
    startDateTime: t.Optional(
      t.Date({
        description: "Presale's start dates. The date and time when the presale will start",
      }),
    ),
    url: t.Optional(t.String({ description: 'Presale link URL' })),
  },
  { description: "Event's Presale Info" },
)

export const PublicSaleDatesSchema = t.Object(
  {
    endDateTime: t.Optional(
      t.Date({
        description: "Public sale's end dates. The date and time when the public sale will end",
      }),
    ),
    startDateTime: t.Optional(
      t.Date({
        description: "Public sale's start dates. The date and time when the public sale will start",
      }),
    ),
    startTBD: t.Optional(
      t.Boolean({
        description: "True if the public sale's date is to be determined",
        default: false,
      }),
    ),
  },
  { description: "Event's Public Onsales Dates" },
)

export const EventSalesDatesSchema = t.Object(
  {
    presales: t.Optional(
      t.Array(PresaleSchema, { description: 'Presale information on this event' }),
    ),
    public: t.Optional(PublicSaleDatesSchema),
  },
  { description: "Event's Sales Dates" },
)

export const VenueBoxOfficeInfoSchema = t.Object(
  {
    acceptedPaymentDetails: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:paymentDetails',
        description: 'Venue box office accepted payment details - multi-lingual fields',
      }),
    ),
    openHoursDetails: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:openHours',
        description: 'Venue box office opening hours - multi-lingual fields',
      }),
    ),
    phoneNumberDetails: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:phoneNumbers',
        description: 'Venue box office phone number - multi-lingual fields',
      }),
    ),
    willCallDetails: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:willCall',
        description: 'Venue box office will call details - multi-lingual fields',
      }),
    ),
  },
  { description: 'Venue box office information' },
)

export const VenueGeneralInfoSchema = t.Object(
  {
    childRules: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: rule',
        description: 'Venue children rules - multi-lingual fields',
      }),
    ),
    generalRules: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: rule',
        description: 'Venue general rules - multi-lingual fields',
      }),
    ),
  },
  { description: 'Venue general information' },
)

export const MarketSchema = t.Object(
  { id: t.Optional(t.String({ description: "Market's id" })) },
  { description: 'Market' },
)

export const TwitterSchema = t.Object(
  {
    handle: t.Optional(
      t.Literal('@a Twitter handle', {
        example: '@a Twitter handle exampe',
        description: 'Twitter handle',
      }),
    ),
    hashtags: t.Optional(
      t.Array(t.String(), {
        example: '#hashtag example #hashtag another example',
        description: 'Twitter hashtags',
      }),
    ),
  },
  { description: 'Twitter data' },
)

export const SocialSchema = t.Object(
  { twitter: t.Optional(TwitterSchema) },
  { description: 'Social networks data' },
)

export const VenueSchema = t.Object(
  {
    accessibleSeatingDetails: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:seatingDetails',
        description: 'Venue accessible seating details - multi-lingual fields',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        default: false,
      }),
    ),
    additionalInfos: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: additionalInfo',
        description: 'Additional informations of the entity - multi-lingual fields',
      }),
    ),
    address: t.Optional(AddressSchema),
    boxOfficeInfo: t.Optional(VenueBoxOfficeInfoSchema),
    city: t.Optional(CitySchema),
    country: t.Optional(CountrySchema),
    currency: t.Optional(
      t.String({ description: 'Default currency of ticket prices for events in this venue' }),
    ),
    descriptions: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: description',
        description: 'Descriptions of the entity - multi-lingual fields',
      }),
    ),
    discoverable: t.Optional(
      t.Boolean({
        description: 'True if the entity is dicoverable in discovery API',
        default: false,
      }),
    ),
    distance: t.Optional(t.Number({ format: 'double' })),
    dma: t.Optional(
      t.Array(DmaSchema, {
        description: 'The list of associated DMAs (Designated Market Areas) of the venue',
      }),
    ),
    generalInfo: t.Optional(VenueGeneralInfoSchema),
    images: t.Optional(
      t.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    location: t.Optional(LocationSchema),
    markets: t.Optional(t.Array(MarketSchema, { description: 'Markets of the venue' })),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
    parkingDetails: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us:parkingDetails',
        description: 'Venue parking info - multi-lingual fields',
      }),
    ),
    postalCode: t.Optional(t.String({ description: 'Postal code / zipcode of the venue' })),
    references: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'sourceName: id',
        description:
          'References of this entity in an other system. Reference is the exact same entity',
      }),
    ),
    relationships: t.Optional(
      t.Array(RelationshipSchema, {
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      }),
    ),
    social: t.Optional(SocialSchema),
    source: t.Optional(SourceSchema),
    state: t.Optional(StateSchema),
    test: t.Optional(
      t.Boolean({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
        default: false,
      }),
    ),
    timezone: t.Optional(t.String({ description: 'Timezone of the venue' })),
    type: t.UnionEnum(['event', 'venue', 'attraction'], {
      description: 'Type of the entity',
      default: undefined,
    }),
    units: t.Optional(t.String()),
    url: t.Optional(t.String({ description: 'URL of a web site detail page of the entity' })),
    version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
    ),
  },
  { description: 'Venue' },
)

export const EventSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        default: false,
      }),
    ),
    additionalInfos: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: additionalInfo',
        description: 'Additional informations of the entity - multi-lingual fields',
      }),
    ),
    attractions: t.Optional(
      t.Array(AttractionSchema, { description: 'Ordered Attraction related to the event' }),
    ),
    classifications: t.Optional(
      t.Array(ClassificationSchema, { description: "Event's classifications" }),
    ),
    dates: t.Optional(EventDatesSchema),
    descriptions: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: description',
        description: 'Descriptions of the entity - multi-lingual fields',
      }),
    ),
    discoverable: t.Optional(
      t.Boolean({
        description: 'True if the entity is dicoverable in discovery API',
        default: false,
      }),
    ),
    distance: t.Optional(t.Number({ format: 'double' })),
    images: t.Optional(
      t.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    infos: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: info',
        description: 'Any information related to the event - multi-lingual fields',
      }),
    ),
    location: t.Optional(LocationSchema),
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
    place: t.Optional(PlaceSchema),
    pleaseNotes: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: note',
        description: 'Any notes related to the event - multi-lingual fields',
      }),
    ),
    priceRanges: t.Optional(
      t.Array(PriceRangeSchema, { uniqueItems: true, description: 'Price ranges of this event' }),
    ),
    promoter: t.Optional(PromoterSchema),
    publicVisibility: t.Optional(PublicVisibilitySchema),
    references: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'sourceName: id',
        description:
          'References of this entity in an other system. Reference is the exact same entity',
      }),
    ),
    relationships: t.Optional(
      t.Array(RelationshipSchema, {
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      }),
    ),
    sales: t.Optional(EventSalesDatesSchema),
    source: t.Optional(SourceSchema),
    test: t.Optional(
      t.Boolean({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
        default: false,
      }),
    ),
    type: t.UnionEnum(['event', 'venue', 'attraction'], {
      description: 'Type of the entity',
      default: undefined,
    }),
    units: t.Optional(t.String()),
    url: t.Optional(t.String({ description: 'URL of a web site detail page of the entity' })),
    venue: t.Optional(VenueSchema),
    version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
    ),
  },
  { description: 'Event' },
)

export const EventExtensionsSchema = t.Object({}, { description: "All Event's extensions" })

export const ExtensionSchema = t.Object({})

export const ExtensionDataSchema = t.Object(
  {
    data: t.Object({}, { description: 'The actual information to add to the entity' }),
    relatedEntityId: t.Optional(
      t.String({
        description:
          'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
      }),
    ),
    relatedEntitySource: t.Optional(SourceSchema),
    relatedEntityType: t.UnionEnum(['event', 'venue', 'attraction'], {
      description: 'The type of the entity to add this extensions to',
      default: undefined,
    }),
    source: t.String({ description: 'Source of the extension, where it came from' }),
    type: t.String({ description: 'The type of the extension. This represent the data sent' }),
    versionNumber: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Version of the extensions. Version is to prevent to override an extension with an older one',
      }),
    ),
  },
  { description: 'This class defines an extenstion data on the Publish API' },
)

export const GeometrySchema = t.Object({ location: t.Optional(LocationSchema) })

export const GeocodeExtensionSchema = t.Object({
  city: t.Optional(t.String()),
  country: t.Optional(t.String()),
  county: t.Optional(t.String()),
  formattedAddress: t.Optional(t.String()),
  geometry: t.Optional(GeometrySchema),
  postalCode: t.Optional(t.String()),
  route: t.Optional(t.String()),
  state: t.Optional(t.String()),
  streetNumber: t.Optional(t.String()),
})

export const GeolocationVenueExtensionsSchema = t.Object(
  {},
  { description: "Venue's geocode extension" },
)

export const HostExtensionSchema = t.Object({}, { description: "Venue's Host extension" })

export const IngestionResultSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Id of the entity ingested in the discovery api' })),
    ignoredProperties: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'List properties that are ignored in the validation',
      }),
    ),
    invalidProperties: t.Optional(
      t.Record(t.String(), t.Object({}), { description: 'List of invalid properties' }),
    ),
    invalidValues: t.Optional(
      t.Record(t.String(), t.Object({}), { description: 'List of invalid values' }),
    ),
    missingProperties: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'List of properties that should be present in your entity to ease its dicovery',
      }),
    ),
    status: t.UnionEnum(['Error', 'SuccessWarning', 'Success'], {
      description: 'Status of the result',
      default: undefined,
    }),
    unknownProperties: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'List of unknown properties that will be dropped',
      }),
    ),
  },
  { description: 'This class defines the IngestionResult on the Publish API' },
)

export const RegionRestrictionsSchema = t.Object(
  { allowed: t.Optional(t.Array(t.String(), { description: 'Restrictions based on regions' })) },
  { description: 'This class defines an entitlement data on the Publish API' },
)

export const LicensingInformationSchema = t.Object(
  {
    license: t.String({ description: 'License name' }),
    regionRestriction: t.Optional(RegionRestrictionsSchema),
  },
  { description: 'This class defines an entitlement data on the Publish API' },
)

export const LocaleSchema = t.Object({
  country: t.Optional(t.String()),
  displayCountry: t.Optional(t.String()),
  displayLanguage: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  displayScript: t.Optional(t.String()),
  displayVariant: t.Optional(t.String()),
  extensionKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  iso3Country: t.Optional(t.String()),
  iso3Language: t.Optional(t.String()),
  language: t.Optional(t.String()),
  script: t.Optional(t.String()),
  unicodeLocaleAttributes: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  unicodeLocaleKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  variant: t.Optional(t.String()),
})

export const ParkingSchema = t.Object(
  {
    names: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'en-us: name',
        description: 'Names of the entity - multi-lingual fields',
      }),
    ),
    url: t.Optional(t.String({ description: 'Url to the web page of the parking' })),
  },
  { description: 'Parking' },
)

export const TatExtensionSchema = t.Object(
  {},
  { description: 'The Attraction Tool (TAT) extension' },
)

export const TicketmasterAttractionExtensionsSchema = t.Object(
  {},
  { description: "Attraction's extension (ticketmaster source)" },
)

export const TicketmasterEventExtensionsSchema = t.Object(
  {},
  { description: "Event's extension (ticketmaster source)" },
)

export const TicketmasterVenueExtensionsSchema = t.Object(
  {},
  { description: "Venue's extension (ticketmaster source)" },
)

export const VenueExtensionsSchema = t.Object({}, { description: "All Venue's extensions" })

export const VideoSchema = t.Object(
  {
    embedUrl: t.Optional(t.String({ description: 'The url of the embeded video' })),
    licensingInformation: LicensingInformationSchema,
    source: SourceSchema,
    url: t.String({ description: 'The url of the video' }),
  },
  { description: 'This class defines an entitlement data on the Publish API' },
)
