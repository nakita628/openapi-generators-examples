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

export const AccessibilitySchema = t.Object(
  { info: t.Optional(t.String({ description: "Accessibility's information" })) },
  { description: 'Additional information for people who experience disabilities' },
)

export const AddressSchema = t.Object(
  {
    line1: t.Optional(t.String({ description: 'Address first line' })),
    line2: t.Optional(t.String({ description: 'Address second line' })),
    line3: t.Optional(t.String({ description: 'Address third line' })),
  },
  { description: 'Address' },
)

export const AreaSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Name of the entity' })) },
  { description: 'Area' },
)

export const LevelSchema = t.Object({
  id: t.Optional(t.String({ description: "The ID of the classification's level" })),
  name: t.Optional(t.String({ description: "The Name of the classification's level" })),
})

export const SegmentSchema = t.Object(
  {
    id: t.Optional(t.String({ description: "The ID of the classification's level" })),
    name: t.Optional(t.String({ description: "The Name of the classification's level" })),
  },
  { description: 'Segment' },
)

export const ClassificationSchema = t.Object(
  {
    genre: t.Optional(LevelSchema),
    primary: t.Optional(
      t.Boolean({
        description: "True if this is the entity's primary classification",
        default: false,
      }),
    ),
    segment: t.Optional(SegmentSchema),
    subGenre: t.Optional(LevelSchema),
    subType: t.Optional(LevelSchema),
    type: t.Optional(LevelSchema),
  },
  { description: 'Classification' },
)

export const ExternalLinkSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'An external link id is the unique identifier of a resource on a different domain or api',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'An external link url is a url that goes to a different domain or api',
      }),
    ),
  },
  { description: 'ExternalLink' },
)

export const ImageSchema = t.Object(
  {
    attribution: t.Optional(t.String({ description: 'Attribution of the image' })),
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

export const AttractionSchema = t.Object(
  {
    additionalInfo: t.Optional(t.String({ description: 'Additional information of the entity' })),
    classifications: t.Optional(
      t.Array(ClassificationSchema, { description: "Attraction's classifications" }),
    ),
    description: t.Optional(t.String({ description: "Description's of the entity" })),
    externalLinks: t.Optional(
      t.Record(t.String(), t.Array(ExternalLinkSchema), { description: 'List of external links' }),
    ),
    id: t.String({ description: 'Unique id of the entity in the discovery API' }),
    images: t.Optional(
      t.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    locale: t.Optional(t.String({ description: 'Locale in which the content is returned' })),
    name: t.Optional(t.String({ description: 'Name of the entity' })),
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
    upcomingEvents: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        { description: 'number of upcoming events' },
      ),
    ),
    url: t.Optional(t.String({ description: 'URL of a web site detail page of the entity' })),
  },
  { description: 'Attraction' },
)

export const AttractionExtensionsSchema = t.Object(
  {},
  { description: "All Attraction's extensions" },
)

export const AttributionSchema = t.Object(
  {
    licenceName: t.Optional(t.String({ description: 'LicenceName' })),
    licenceUrl: t.Optional(t.String({ description: 'LicenceUrl' })),
    sourceName: t.Optional(t.String({ description: 'SourceName' })),
    sourceUrl: t.Optional(t.String({ description: 'SourceUrl' })),
  },
  { description: 'Attribution' },
)

export const AttributionsSchema = t.Object(
  {
    description: t.Optional(AttributionSchema),
    descriptions: t.Optional(
      t.Record(t.String(), AttributionSchema, {
        description: 'Attribution descriptions - multi-lingual fields',
      }),
    ),
  },
  { description: 'Attributions' },
)

export const DateTimeZoneSchema = t.Object({
  fixed: t.Optional(t.Boolean({ default: false })),
  id: t.Optional(t.String()),
})

export const ChronologySchema = t.Object({ zone: t.Optional(DateTimeZoneSchema) })

export const CitySchema = t.Object(
  { name: t.Optional(t.String({ description: 'Name of the entity' })) },
  { description: 'City' },
)

export const CountrySchema = t.Object(
  {
    countryCode: t.Optional(t.String({ description: 'Country code (ISO 3166)' })),
    name: t.Optional(t.String({ description: 'Name of the entity' })),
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
  {
    softLanding: t.Optional(
      t.Boolean({
        description: "True the landing is Soft otherwise it's Comingled",
        default: false,
      }),
    ),
  },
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
    localDate: t.Optional(
      t.Date({ example: 'yyyy-MM-dd', description: 'The event end date in local date' }),
    ),
    localTime: t.Optional(LocalTimeSchema),
    noSpecificTime: t.Optional(
      t.Boolean({
        description:
          'Boolean flag to indicate whether or not the event end time has no specific time',
        default: false,
      }),
    ),
  },
  { description: "Event's End Dates" },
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
        description:
          'Boolean flag to indicate whether or not the event start time has no specific time',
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
    spanMultipleDays: t.Optional(
      t.Boolean({ description: 'Flag indicating if date spans of multiple days', default: false }),
    ),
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

export const OutletSchema = t.Object(
  {
    type: t.Optional(t.String({ description: "Outlet's type" })),
    url: t.Optional(t.String({ description: "Outlet's url" })),
  },
  { description: 'A selling point for tickets.' },
)

export const StateSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the entity' })),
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
    name: t.Optional(t.String({ description: 'Name of the entity' })),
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

export const ProductSchema = t.Object(
  {
    id: t.Optional(t.String({ description: "Product's primary id" })),
    name: t.Optional(t.String({ description: 'Name of the entity' })),
    type: t.Optional(t.String({ description: "Product's type" })),
    url: t.Optional(t.String({ description: "Product's url" })),
  },
  { description: 'Product' },
)

export const PromoterSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the promoter' })),
    id: t.Optional(t.String({ description: 'Id of the promoter' })),
    name: t.Optional(t.String({ description: 'Name of the promoter' })),
  },
  { description: 'Promoter' },
)

export const PresaleSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the presame' })),
    endDateTime: t.Optional(
      t.Date({ description: "Presale's end dates. The date and time when the presale will end" }),
    ),
    name: t.Optional(t.String({ description: 'Name of the presale' })),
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

export const SeatMapSchema = t.Object(
  { staticUrl: t.Optional(t.String({ description: 'Static Seatmap Url' })) },
  { description: 'Seatmap' },
)

export const EventSchema = t.Object(
  {
    accessibility: t.Optional(AccessibilitySchema),
    additionalInfo: t.Optional(t.String({ description: 'Additional information of the entity' })),
    classifications: t.Optional(
      t.Array(ClassificationSchema, { description: "Event's classifications" }),
    ),
    dates: t.Optional(EventDatesSchema),
    description: t.Optional(t.String({ description: "Description's of the entity" })),
    distance: t.Optional(t.Number({ format: 'double' })),
    externalLinks: t.Optional(
      t.Record(t.String(), t.Array(ExternalLinkSchema), { description: 'List of external links' }),
    ),
    id: t.String({ description: 'Unique id of the entity in the discovery API' }),
    images: t.Optional(
      t.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    info: t.Optional(t.String({ description: 'Any information related to the event' })),
    locale: t.Optional(t.String({ description: 'Locale in which the content is returned' })),
    location: t.Optional(LocationSchema),
    name: t.Optional(t.String({ description: 'Name of the entity' })),
    outlets: t.Optional(t.Array(OutletSchema, { description: 'Related outlets informations' })),
    place: t.Optional(PlaceSchema),
    pleaseNote: t.Optional(t.String({ description: 'Any notes related to the event' })),
    priceRanges: t.Optional(
      t.Array(PriceRangeSchema, { uniqueItems: true, description: 'Price ranges of this event' }),
    ),
    products: t.Optional(t.Array(ProductSchema, { description: 'Related products informations' })),
    promoter: t.Optional(PromoterSchema),
    promoters: t.Optional(t.Array(PromoterSchema, { description: "Event's promoters" })),
    sales: t.Optional(EventSalesDatesSchema),
    seatmap: t.Optional(SeatMapSchema),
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
  },
  { description: 'Event' },
)

export const EventExtensionsSchema = t.Object({}, { description: "All Event's extensions" })

export const EventImagesSchema = t.Object(
  {
    id: t.String({ description: 'Unique id of the entity in the discovery API' }),
    images: t.Optional(
      t.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    type: t.Literal('event', { description: 'Type of the entity' }),
  },
  { description: 'This class defines an Event with only images view on the Discovery API' },
)

export const ExtensionSchema = t.Object({})

export const GenreSchema = t.Object(
  {
    id: t.Optional(t.String({ description: "The ID of the classification's level" })),
    name: t.Optional(t.String({ description: "The Name of the classification's level" })),
  },
  { description: 'Secondary Genre' },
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
  { geocode: t.Optional(GeocodeExtensionSchema) },
  { description: "Venue's geocode extension" },
)

export const HostExtensionSchema = t.Object({}, { description: "Event's Host extension" })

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

export const MarketSchema = t.Object(
  { id: t.Optional(t.String({ description: "Market's id" })) },
  { description: 'Market' },
)

export const ParkingSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the entity' })),
    url: t.Optional(t.String({ description: 'Url to the web page of the parking' })),
  },
  { description: 'Parking' },
)

export const PublicVisibilitySchema = t.Object(
  {},
  { description: 'The class defines the public visibility period on the Discovery/Publish API.' },
)

export const RelationshipSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The ID of the related entity' })),
    references: t.Optional(
      t.Record(t.String(), t.String(), {
        example: 'sourceName: id',
        description:
          'References of this relationship in another system. Reference is the exact same entity',
      }),
    ),
    source: t.Optional(t.String({ description: 'The source name of the related entity' })),
    type: t.Optional(t.Literal('duplicate', { description: 'The type of the relationship' })),
  },
  { description: 'Relationship' },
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

export const SourceSchema = t.Object({}, { description: 'Source' })

export const TatExtensionSchema = t.Object(
  {},
  { description: 'The Attraction Tool (TAT) extension' },
)

export const TicketmasterAttractionExtensionsSchema = t.Object(
  {},
  { description: "Attraction's extension (ticketmaster source)" },
)

export const TicketmasterEventExtensionsSchema = t.Object(
  { displaySettings: t.Optional(DisplaySettingExtensionSchema) },
  { description: "Event's extension (ticketmaster source)" },
)

export const TicketmasterVenueExtensionsSchema = t.Object(
  {},
  { description: "Venue's extension (ticketmaster source)" },
)

export const VenueBoxOfficeInfoSchema = t.Object(
  {
    acceptedPaymentDetail: t.Optional(
      t.String({ description: 'Venue box office accepted payment details' }),
    ),
    openHoursDetail: t.Optional(t.String({ description: 'Venue box office opening hours' })),
    phoneNumberDetail: t.Optional(t.String({ description: 'Venue box office phone number' })),
    willCallDetail: t.Optional(t.String({ description: 'Venue box office will call details' })),
  },
  { description: 'Venue box office information' },
)

export const VenueGeneralInfoSchema = t.Object(
  {
    childRule: t.Optional(t.String({ description: 'Venue children rule' })),
    generalRule: t.Optional(t.String({ description: 'Venue general rules' })),
  },
  { description: 'Venue general information' },
)

export const VenueSchema = t.Object(
  {
    accessibleSeatingDetail: t.Optional(
      t.String({ description: 'Venue accessible seating detail' }),
    ),
    additionalInfo: t.Optional(t.String({ description: 'Additional information of the entity' })),
    address: t.Optional(AddressSchema),
    boxOfficeInfo: t.Optional(VenueBoxOfficeInfoSchema),
    city: t.Optional(CitySchema),
    country: t.Optional(CountrySchema),
    currency: t.Optional(
      t.String({ description: 'Default currency of ticket prices for events in this venue' }),
    ),
    description: t.Optional(t.String({ description: "Description's of the entity" })),
    distance: t.Optional(t.Number({ format: 'double' })),
    dma: t.Optional(
      t.Array(DmaSchema, {
        description: 'The list of associated DMAs (Designated Market Areas) of the venue',
      }),
    ),
    externalLinks: t.Optional(
      t.Record(t.String(), t.Array(ExternalLinkSchema), { description: 'List of external links' }),
    ),
    generalInfo: t.Optional(VenueGeneralInfoSchema),
    id: t.String({ description: 'Unique id of the entity in the discovery API' }),
    images: t.Optional(
      t.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    locale: t.Optional(t.String({ description: 'Locale in which the content is returned' })),
    location: t.Optional(LocationSchema),
    markets: t.Optional(t.Array(MarketSchema, { description: 'Markets of the venue' })),
    name: t.Optional(t.String({ description: 'Name of the entity' })),
    parkingDetail: t.Optional(t.String({ description: 'Venue parking info' })),
    postalCode: t.Optional(t.String({ description: 'Postal code / zipcode of the venue' })),
    social: t.Optional(SocialSchema),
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
    upcomingEvents: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        { description: 'number of upcoming events' },
      ),
    ),
    url: t.Optional(t.String({ description: 'URL of a web site detail page of the entity' })),
  },
  { description: 'Venue' },
)

export const VenueExtensionsSchema = t.Object(
  { geolocation: t.Optional(GeolocationVenueExtensionsSchema) },
  { description: "All Venue's extensions" },
)
