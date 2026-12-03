import { Type, type Static } from 'typebox'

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

export const AccessibilitySchema = Type.Object(
  { info: Type.Optional(Type.String({ description: "Accessibility's information" })) },
  {
    ref: 'Accessibility',
    description: 'Additional information for people who experience disabilities',
  },
)

export type Accessibility = Static<typeof AccessibilitySchema>

export const AddressSchema = Type.Object(
  {
    line1: Type.Optional(Type.String({ description: 'Address first line' })),
    line2: Type.Optional(Type.String({ description: 'Address second line' })),
    line3: Type.Optional(Type.String({ description: 'Address third line' })),
  },
  { ref: 'Address', description: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const AreaSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Name of the entity' })) },
  { ref: 'Area', description: 'Area' },
)

export type Area = Static<typeof AreaSchema>

export const LevelSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The ID of the classification's level" })),
    name: Type.Optional(Type.String({ description: "The Name of the classification's level" })),
  },
  { ref: 'Level' },
)

export type Level = Static<typeof LevelSchema>

export const SegmentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The ID of the classification's level" })),
    name: Type.Optional(Type.String({ description: "The Name of the classification's level" })),
  },
  { ref: 'Segment', description: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const ClassificationSchema = Type.Object(
  {
    genre: Type.Optional(LevelSchema),
    primary: Type.Optional(
      Type.Boolean({
        description: "True if this is the entity's primary classification",
        default: false,
      }),
    ),
    segment: Type.Optional(SegmentSchema),
    subGenre: Type.Optional(LevelSchema),
    subType: Type.Optional(LevelSchema),
    type: Type.Optional(LevelSchema),
  },
  { ref: 'Classification', description: 'Classification' },
)

export type Classification = Static<typeof ClassificationSchema>

export const ExternalLinkSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'An external link id is the unique identifier of a resource on a different domain or api',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'An external link url is a url that goes to a different domain or api',
      }),
    ),
  },
  { ref: 'ExternalLink', description: 'ExternalLink' },
)

export type ExternalLink = Static<typeof ExternalLinkSchema>

export const ImageSchema = Type.Object(
  {
    attribution: Type.Optional(Type.String({ description: 'Attribution of the image' })),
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

export const AttractionSchema = Type.Object(
  {
    additionalInfo: Type.Optional(
      Type.String({ description: 'Additional information of the entity' }),
    ),
    classifications: Type.Optional(
      Type.Array(ClassificationSchema, { description: "Attraction's classifications" }),
    ),
    description: Type.Optional(Type.String({ description: "Description's of the entity" })),
    externalLinks: Type.Optional(
      Type.Record(Type.String(), Type.Array(ExternalLinkSchema), {
        description: 'List of external links',
      }),
    ),
    id: Type.String({ description: 'Unique id of the entity in the discovery API' }),
    images: Type.Optional(
      Type.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    locale: Type.Optional(Type.String({ description: 'Locale in which the content is returned' })),
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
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
    upcomingEvents: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), { description: 'number of upcoming events' }),
    ),
    url: Type.Optional(Type.String({ description: 'URL of a web site detail page of the entity' })),
  },
  { ref: 'Attraction', description: 'Attraction' },
)

export type Attraction = Static<typeof AttractionSchema>

export const AttractionExtensionsSchema = Type.Object(
  {},
  { ref: 'AttractionExtensions', description: "All Attraction's extensions" },
)

export type AttractionExtensions = Static<typeof AttractionExtensionsSchema>

export const AttributionSchema = Type.Object(
  {
    licenceName: Type.Optional(Type.String({ description: 'LicenceName' })),
    licenceUrl: Type.Optional(Type.String({ description: 'LicenceUrl' })),
    sourceName: Type.Optional(Type.String({ description: 'SourceName' })),
    sourceUrl: Type.Optional(Type.String({ description: 'SourceUrl' })),
  },
  { ref: 'Attribution', description: 'Attribution' },
)

export type Attribution = Static<typeof AttributionSchema>

export const AttributionsSchema = Type.Object(
  {
    description: Type.Optional(AttributionSchema),
    descriptions: Type.Optional(
      Type.Record(Type.String(), AttributionSchema, {
        description: 'Attribution descriptions - multi-lingual fields',
      }),
    ),
  },
  { ref: 'Attributions', description: 'Attributions' },
)

export type Attributions = Static<typeof AttributionsSchema>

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
  { name: Type.Optional(Type.String({ description: 'Name of the entity' })) },
  { ref: 'City', description: 'City' },
)

export type City = Static<typeof CitySchema>

export const CountrySchema = Type.Object(
  {
    countryCode: Type.Optional(Type.String({ description: 'Country code (ISO 3166)' })),
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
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
  {
    softLanding: Type.Optional(
      Type.Boolean({
        description: "True the landing is Soft otherwise it's Comingled",
        default: false,
      }),
    ),
  },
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
    localDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The event end date in local date',
        examples: ['yyyy-MM-dd'],
      }),
    ),
    localTime: Type.Optional(LocalTimeSchema),
    noSpecificTime: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag to indicate whether or not the event end time has no specific time',
        default: false,
      }),
    ),
  },
  { ref: 'EndDates', description: "Event's End Dates" },
)

export type EndDates = Static<typeof EndDatesSchema>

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
        description:
          'Boolean flag to indicate whether or not the event start time has no specific time',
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
    spanMultipleDays: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating if date spans of multiple days',
        default: false,
      }),
    ),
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

export const OutletSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: "Outlet's type" })),
    url: Type.Optional(Type.String({ description: "Outlet's url" })),
  },
  { ref: 'Outlet', description: 'A selling point for tickets.' },
)

export type Outlet = Static<typeof OutletSchema>

export const StateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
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
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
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

export const ProductSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "Product's primary id" })),
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
    type: Type.Optional(Type.String({ description: "Product's type" })),
    url: Type.Optional(Type.String({ description: "Product's url" })),
  },
  { ref: 'Product', description: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const PromoterSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the promoter' })),
    id: Type.Optional(Type.String({ description: 'Id of the promoter' })),
    name: Type.Optional(Type.String({ description: 'Name of the promoter' })),
  },
  { ref: 'Promoter', description: 'Promoter' },
)

export type Promoter = Static<typeof PromoterSchema>

export const PresaleSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the presame' })),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Presale's end dates. The date and time when the presale will end",
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the presale' })),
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

export const SeatMapSchema = Type.Object(
  { staticUrl: Type.Optional(Type.String({ description: 'Static Seatmap Url' })) },
  { ref: 'SeatMap', description: 'Seatmap' },
)

export type SeatMap = Static<typeof SeatMapSchema>

export const EventSchema = Type.Object(
  {
    accessibility: Type.Optional(AccessibilitySchema),
    additionalInfo: Type.Optional(
      Type.String({ description: 'Additional information of the entity' }),
    ),
    classifications: Type.Optional(
      Type.Array(ClassificationSchema, { description: "Event's classifications" }),
    ),
    dates: Type.Optional(EventDatesSchema),
    description: Type.Optional(Type.String({ description: "Description's of the entity" })),
    distance: Type.Optional(Type.Number()),
    externalLinks: Type.Optional(
      Type.Record(Type.String(), Type.Array(ExternalLinkSchema), {
        description: 'List of external links',
      }),
    ),
    id: Type.String({ description: 'Unique id of the entity in the discovery API' }),
    images: Type.Optional(
      Type.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    info: Type.Optional(Type.String({ description: 'Any information related to the event' })),
    locale: Type.Optional(Type.String({ description: 'Locale in which the content is returned' })),
    location: Type.Optional(LocationSchema),
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
    outlets: Type.Optional(
      Type.Array(OutletSchema, { description: 'Related outlets informations' }),
    ),
    place: Type.Optional(PlaceSchema),
    pleaseNote: Type.Optional(Type.String({ description: 'Any notes related to the event' })),
    priceRanges: Type.Optional(
      Type.Array(PriceRangeSchema, {
        uniqueItems: true,
        description: 'Price ranges of this event',
      }),
    ),
    products: Type.Optional(
      Type.Array(ProductSchema, { description: 'Related products informations' }),
    ),
    promoter: Type.Optional(PromoterSchema),
    promoters: Type.Optional(Type.Array(PromoterSchema, { description: "Event's promoters" })),
    sales: Type.Optional(EventSalesDatesSchema),
    seatmap: Type.Optional(SeatMapSchema),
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
  },
  { ref: 'Event', description: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventExtensionsSchema = Type.Object(
  {},
  { ref: 'EventExtensions', description: "All Event's extensions" },
)

export type EventExtensions = Static<typeof EventExtensionsSchema>

export const EventImagesSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique id of the entity in the discovery API' }),
    images: Type.Optional(
      Type.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    type: Type.Literal('event', { description: 'Type of the entity' }),
  },
  {
    ref: 'EventImages',
    description: 'This class defines an Event with only images view on the Discovery API',
  },
)

export type EventImages = Static<typeof EventImagesSchema>

export const ExtensionSchema = Type.Object({}, { ref: 'Extension' })

export type Extension = Static<typeof ExtensionSchema>

export const GenreSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The ID of the classification's level" })),
    name: Type.Optional(Type.String({ description: "The Name of the classification's level" })),
  },
  { ref: 'Genre', description: 'Secondary Genre' },
)

export type Genre = Static<typeof GenreSchema>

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
  { geocode: Type.Optional(GeocodeExtensionSchema) },
  { ref: 'GeolocationVenueExtensions', description: "Venue's geocode extension" },
)

export type GeolocationVenueExtensions = Static<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = Type.Object(
  {},
  { ref: 'HostExtension', description: "Event's Host extension" },
)

export type HostExtension = Static<typeof HostExtensionSchema>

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

export const MarketSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: "Market's id" })) },
  { ref: 'Market', description: 'Market' },
)

export type Market = Static<typeof MarketSchema>

export const ParkingSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
    url: Type.Optional(Type.String({ description: 'Url to the web page of the parking' })),
  },
  { ref: 'Parking', description: 'Parking' },
)

export type Parking = Static<typeof ParkingSchema>

export const PublicVisibilitySchema = Type.Object(
  {},
  {
    ref: 'PublicVisibility',
    description: 'The class defines the public visibility period on the Discovery/Publish API.',
  },
)

export type PublicVisibility = Static<typeof PublicVisibilitySchema>

export const RelationshipSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the related entity' })),
    references: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'References of this relationship in another system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      }),
    ),
    source: Type.Optional(Type.String({ description: 'The source name of the related entity' })),
    type: Type.Optional(Type.Literal('duplicate', { description: 'The type of the relationship' })),
  },
  { ref: 'Relationship', description: 'Relationship' },
)

export type Relationship = Static<typeof RelationshipSchema>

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

export const SourceSchema = Type.Object({}, { ref: 'Source', description: 'Source' })

export type Source = Static<typeof SourceSchema>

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
  { displaySettings: Type.Optional(DisplaySettingExtensionSchema) },
  { ref: 'TicketmasterEventExtensions', description: "Event's extension (ticketmaster source)" },
)

export type TicketmasterEventExtensions = Static<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = Type.Object(
  {},
  { ref: 'TicketmasterVenueExtensions', description: "Venue's extension (ticketmaster source)" },
)

export type TicketmasterVenueExtensions = Static<typeof TicketmasterVenueExtensionsSchema>

export const VenueBoxOfficeInfoSchema = Type.Object(
  {
    acceptedPaymentDetail: Type.Optional(
      Type.String({ description: 'Venue box office accepted payment details' }),
    ),
    openHoursDetail: Type.Optional(Type.String({ description: 'Venue box office opening hours' })),
    phoneNumberDetail: Type.Optional(Type.String({ description: 'Venue box office phone number' })),
    willCallDetail: Type.Optional(
      Type.String({ description: 'Venue box office will call details' }),
    ),
  },
  { ref: 'VenueBoxOfficeInfo', description: 'Venue box office information' },
)

export type VenueBoxOfficeInfo = Static<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = Type.Object(
  {
    childRule: Type.Optional(Type.String({ description: 'Venue children rule' })),
    generalRule: Type.Optional(Type.String({ description: 'Venue general rules' })),
  },
  { ref: 'VenueGeneralInfo', description: 'Venue general information' },
)

export type VenueGeneralInfo = Static<typeof VenueGeneralInfoSchema>

export const VenueSchema = Type.Object(
  {
    accessibleSeatingDetail: Type.Optional(
      Type.String({ description: 'Venue accessible seating detail' }),
    ),
    additionalInfo: Type.Optional(
      Type.String({ description: 'Additional information of the entity' }),
    ),
    address: Type.Optional(AddressSchema),
    boxOfficeInfo: Type.Optional(VenueBoxOfficeInfoSchema),
    city: Type.Optional(CitySchema),
    country: Type.Optional(CountrySchema),
    currency: Type.Optional(
      Type.String({ description: 'Default currency of ticket prices for events in this venue' }),
    ),
    description: Type.Optional(Type.String({ description: "Description's of the entity" })),
    distance: Type.Optional(Type.Number()),
    dma: Type.Optional(
      Type.Array(DmaSchema, {
        description: 'The list of associated DMAs (Designated Market Areas) of the venue',
      }),
    ),
    externalLinks: Type.Optional(
      Type.Record(Type.String(), Type.Array(ExternalLinkSchema), {
        description: 'List of external links',
      }),
    ),
    generalInfo: Type.Optional(VenueGeneralInfoSchema),
    id: Type.String({ description: 'Unique id of the entity in the discovery API' }),
    images: Type.Optional(
      Type.Array(ImageSchema, { uniqueItems: true, description: 'Images of the entity' }),
    ),
    locale: Type.Optional(Type.String({ description: 'Locale in which the content is returned' })),
    location: Type.Optional(LocationSchema),
    markets: Type.Optional(Type.Array(MarketSchema, { description: 'Markets of the venue' })),
    name: Type.Optional(Type.String({ description: 'Name of the entity' })),
    parkingDetail: Type.Optional(Type.String({ description: 'Venue parking info' })),
    postalCode: Type.Optional(Type.String({ description: 'Postal code / zipcode of the venue' })),
    social: Type.Optional(SocialSchema),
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
    upcomingEvents: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), { description: 'number of upcoming events' }),
    ),
    url: Type.Optional(Type.String({ description: 'URL of a web site detail page of the entity' })),
  },
  { ref: 'Venue', description: 'Venue' },
)

export type Venue = Static<typeof VenueSchema>

export const VenueExtensionsSchema = Type.Object(
  { geolocation: Type.Optional(GeolocationVenueExtensionsSchema) },
  { ref: 'VenueExtensions', description: "All Venue's extensions" },
)

export type VenueExtensions = Static<typeof VenueExtensionsSchema>
