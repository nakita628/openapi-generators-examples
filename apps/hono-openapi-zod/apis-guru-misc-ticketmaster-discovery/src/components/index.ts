import * as z from 'zod'

export const AccessDatesSchema = z
  .object({
    endApproximate: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean flag to indicate whether or not the access end date is approximated',
        examples: ['yyyy-MM-ddThh-mm-ssZ'],
      })
      .exactOptional(),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Event's end access time", examples: ['yyyy-MM-ddThh-mm-ssZ'] })
      .exactOptional(),
    startApproximate: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean flag to indicate whether or not the access start date is approximated',
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Event's start access time", examples: ['yyyy-MM-ddThh-mm-ssZ'] })
      .exactOptional(),
  })
  .meta({ description: "Event's Access Date" })
  .meta({ ref: 'AccessDates' })

export type AccessDates = z.infer<typeof AccessDatesSchema>

export const AccessibilitySchema = z
  .object({ info: z.string().meta({ description: "Accessibility's information" }).exactOptional() })
  .meta({ description: 'Additional information for people who experience disabilities' })
  .meta({ ref: 'Accessibility' })

export type Accessibility = z.infer<typeof AccessibilitySchema>

export const AddressSchema = z
  .object({
    line1: z.string().meta({ description: 'Address first line' }).exactOptional(),
    line2: z.string().meta({ description: 'Address second line' }).exactOptional(),
    line3: z.string().meta({ description: 'Address third line' }).exactOptional(),
  })
  .meta({ description: 'Address' })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AreaSchema = z
  .object({ name: z.string().meta({ description: 'Name of the entity' }).exactOptional() })
  .meta({ description: 'Area' })
  .meta({ ref: 'Area' })

export type Area = z.infer<typeof AreaSchema>

export const LevelSchema = z
  .object({
    id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
    name: z
      .string()
      .meta({ description: "The Name of the classification's level" })
      .exactOptional(),
  })
  .meta({ ref: 'Level' })

export type Level = z.infer<typeof LevelSchema>

export const SegmentSchema = z
  .object({
    id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
    name: z
      .string()
      .meta({ description: "The Name of the classification's level" })
      .exactOptional(),
  })
  .meta({ description: 'Segment' })
  .meta({ ref: 'Segment' })

export type Segment = z.infer<typeof SegmentSchema>

export const ClassificationSchema = z
  .object({
    genre: LevelSchema.exactOptional(),
    primary: z
      .boolean()
      .default(false)
      .meta({ description: "True if this is the entity's primary classification" })
      .exactOptional(),
    segment: SegmentSchema.exactOptional(),
    subGenre: LevelSchema.exactOptional(),
    subType: LevelSchema.exactOptional(),
    type: LevelSchema.exactOptional(),
  })
  .meta({ description: 'Classification' })
  .meta({ ref: 'Classification' })

export type Classification = z.infer<typeof ClassificationSchema>

export const ExternalLinkSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An external link id is the unique identifier of a resource on a different domain or api',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'An external link url is a url that goes to a different domain or api' })
      .exactOptional(),
  })
  .meta({ description: 'ExternalLink' })
  .meta({ ref: 'ExternalLink' })

export type ExternalLink = z.infer<typeof ExternalLinkSchema>

export const ImageSchema = z
  .object({
    attribution: z.string().meta({ description: 'Attribution of the image' }).exactOptional(),
    fallback: z
      .boolean()
      .default(false)
      .meta({ description: "true if the image is not the event's image but a fallbak image" })
      .exactOptional(),
    height: z.int32().meta({ description: 'Height of the image' }).exactOptional(),
    ratio: z
      .enum(['16_9', '3_2', '4_3'])
      .meta({ description: 'Aspect ratio of the image' })
      .exactOptional(),
    url: z.string().meta({ description: 'Public URL of the image' }).exactOptional(),
    width: z.int32().meta({ description: 'Width of the image' }).exactOptional(),
  })
  .meta({ description: 'Image' })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const AttractionSchema = z
  .object({
    additionalInfo: z
      .string()
      .meta({ description: 'Additional information of the entity' })
      .exactOptional(),
    classifications: z
      .array(ClassificationSchema)
      .meta({ description: "Attraction's classifications" })
      .exactOptional(),
    description: z.string().meta({ description: "Description's of the entity" }).exactOptional(),
    externalLinks: z
      .record(z.string(), z.array(ExternalLinkSchema))
      .meta({ description: 'List of external links' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale in which the content is returned' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    test: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      })
      .exactOptional(),
    type: z.enum(['event', 'venue', 'attraction']).meta({ description: 'Type of the entity' }),
    upcomingEvents: z
      .record(z.string(), z.int32())
      .meta({ description: 'number of upcoming events' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
  })
  .meta({ description: 'Attraction' })
  .meta({ ref: 'Attraction' })

export type Attraction = z.infer<typeof AttractionSchema>

export const AttractionExtensionsSchema = z
  .object({})
  .meta({ description: "All Attraction's extensions" })
  .meta({ ref: 'AttractionExtensions' })

export type AttractionExtensions = z.infer<typeof AttractionExtensionsSchema>

export const AttributionSchema = z
  .object({
    licenceName: z.string().meta({ description: 'LicenceName' }).exactOptional(),
    licenceUrl: z.string().meta({ description: 'LicenceUrl' }).exactOptional(),
    sourceName: z.string().meta({ description: 'SourceName' }).exactOptional(),
    sourceUrl: z.string().meta({ description: 'SourceUrl' }).exactOptional(),
  })
  .meta({ description: 'Attribution' })
  .meta({ ref: 'Attribution' })

export type Attribution = z.infer<typeof AttributionSchema>

export const AttributionsSchema = z
  .object({
    description: AttributionSchema.exactOptional(),
    descriptions: z
      .record(z.string(), AttributionSchema)
      .meta({ description: 'Attribution descriptions - multi-lingual fields' })
      .exactOptional(),
  })
  .meta({ description: 'Attributions' })
  .meta({ ref: 'Attributions' })

export type Attributions = z.infer<typeof AttributionsSchema>

export const DateTimeZoneSchema = z
  .object({ fixed: z.boolean().default(false).exactOptional(), id: z.string().exactOptional() })
  .meta({ ref: 'DateTimeZone' })

export type DateTimeZone = z.infer<typeof DateTimeZoneSchema>

export const ChronologySchema = z
  .object({ zone: DateTimeZoneSchema.exactOptional() })
  .meta({ ref: 'Chronology' })

export type Chronology = z.infer<typeof ChronologySchema>

export const CitySchema = z
  .object({ name: z.string().meta({ description: 'Name of the entity' }).exactOptional() })
  .meta({ description: 'City' })
  .meta({ ref: 'City' })

export type City = z.infer<typeof CitySchema>

export const CountrySchema = z
  .object({
    countryCode: z.string().meta({ description: 'Country code (ISO 3166)' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
  })
  .meta({ description: 'Country' })
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const DurationFieldTypeSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ ref: 'DurationFieldType' })

export type DurationFieldType = z.infer<typeof DurationFieldTypeSchema>

export const DurationFieldSchema = z
  .object({
    name: z.string().exactOptional(),
    precise: z.boolean().default(false).exactOptional(),
    supported: z.boolean().default(false).exactOptional(),
    type: DurationFieldTypeSchema.exactOptional(),
    unitMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'DurationField' })

export type DurationField = z.infer<typeof DurationFieldSchema>

export const DateTimeFieldTypeSchema = z
  .object({
    durationType: DurationFieldTypeSchema.exactOptional(),
    name: z.string().exactOptional(),
    rangeDurationType: DurationFieldTypeSchema.exactOptional(),
  })
  .meta({ ref: 'DateTimeFieldType' })

export type DateTimeFieldType = z.infer<typeof DateTimeFieldTypeSchema>

export const DateTimeFieldSchema = z
  .object({
    durationField: DurationFieldSchema.exactOptional(),
    leapDurationField: DurationFieldSchema.exactOptional(),
    lenient: z.boolean().default(false).exactOptional(),
    maximumValue: z.int32().exactOptional(),
    minimumValue: z.int32().exactOptional(),
    name: z.string().exactOptional(),
    rangeDurationField: DurationFieldSchema.exactOptional(),
    supported: z.boolean().default(false).exactOptional(),
    type: DateTimeFieldTypeSchema.exactOptional(),
  })
  .meta({ ref: 'DateTimeField' })

export type DateTimeField = z.infer<typeof DateTimeFieldSchema>

export const DisplaySettingExtensionSchema = z
  .object({
    softLanding: z
      .boolean()
      .default(false)
      .meta({ description: "True the landing is Soft otherwise it's Comingled" })
      .exactOptional(),
  })
  .meta({ description: "Event's display settings extension" })
  .meta({ ref: 'DisplaySettingExtension' })

export type DisplaySettingExtension = z.infer<typeof DisplaySettingExtensionSchema>

export const DmaSchema = z
  .object({ id: z.int32().meta({ description: "DMS's id" }).exactOptional() })
  .meta({ description: 'DMA (Designated Market Area)' })
  .meta({ ref: 'Dma' })

export type Dma = z.infer<typeof DmaSchema>

export const LocalTimeSchema = z
  .object({
    chronology: ChronologySchema.exactOptional(),
    fieldTypes: z.array(DateTimeFieldTypeSchema).exactOptional(),
    fields: z.array(DateTimeFieldSchema).exactOptional(),
    hourOfDay: z.int32().exactOptional(),
    millisOfDay: z.int32().exactOptional(),
    millisOfSecond: z.int32().exactOptional(),
    minuteOfHour: z.int32().exactOptional(),
    secondOfMinute: z.int32().exactOptional(),
    values: z.array(z.int32()).exactOptional(),
  })
  .meta({ ref: 'LocalTime' })

export type LocalTime = z.infer<typeof LocalTimeSchema>

export const EndDatesSchema = z
  .object({
    approximate: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the end date is approximated' })
      .exactOptional(),
    dateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The event end date time', examples: ['yyyy-MM-ddThh-mm-ssZ'] })
      .exactOptional(),
    localDate: z.iso
      .date()
      .meta({ description: 'The event end date in local date', examples: ['yyyy-MM-dd'] })
      .exactOptional(),
    localTime: LocalTimeSchema.exactOptional(),
    noSpecificTime: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean flag to indicate whether or not the event end time has no specific time',
      })
      .exactOptional(),
  })
  .meta({ description: "Event's End Dates" })
  .meta({ ref: 'EndDates' })

export type EndDates = z.infer<typeof EndDatesSchema>

export const EntityChangesSchema = z
  .object({
    changes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    newlyCreated: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'EntityChanges' })

export type EntityChanges = z.infer<typeof EntityChangesSchema>

export const StartDatesSchema = z
  .object({
    dateTBA: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the start date is TBA' })
      .exactOptional(),
    dateTBD: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the start date is TBD' })
      .exactOptional(),
    dateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The event start datetime', examples: ['yyyy-MM-ddThh:mm:ssZ'] })
      .exactOptional(),
    localDate: z.iso
      .date()
      .meta({ description: 'The event start date in local date', examples: ['yyyy-MM-dd'] })
      .exactOptional(),
    localTime: LocalTimeSchema.exactOptional(),
    noSpecificTime: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean flag to indicate whether or not the event start time has no specific time',
      })
      .exactOptional(),
    timeTBA: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the start time is TBA' })
      .exactOptional(),
  })
  .meta({ description: "Event's Start Dates" })
  .meta({ ref: 'StartDates' })

export type StartDates = z.infer<typeof StartDatesSchema>

export const EventStatusSchema = z
  .object({
    code: z
      .enum(['onsale', 'offsale', 'canceled', 'postponed', 'rescheduled'])
      .meta({ description: "The event's status code" })
      .exactOptional(),
  })
  .meta({ description: "Event's Status" })
  .meta({ ref: 'EventStatus' })

export type EventStatus = z.infer<typeof EventStatusSchema>

export const EventDatesSchema = z
  .object({
    access: AccessDatesSchema.exactOptional(),
    end: EndDatesSchema.exactOptional(),
    spanMultipleDays: z
      .boolean()
      .default(false)
      .meta({ description: 'Flag indicating if date spans of multiple days' })
      .exactOptional(),
    start: StartDatesSchema.exactOptional(),
    status: EventStatusSchema.exactOptional(),
    timezone: z.string().meta({ description: "Event's timezone" }).exactOptional(),
  })
  .meta({ description: "Event's Dates" })
  .meta({ ref: 'EventDates' })

export type EventDates = z.infer<typeof EventDatesSchema>

export const LocationSchema = z
  .object({
    latitude: z.number().meta({ description: 'Latitude' }).exactOptional(),
    longitude: z.number().meta({ description: 'Longitude' }).exactOptional(),
  })
  .meta({ description: 'Location' })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const OutletSchema = z
  .object({
    type: z.string().meta({ description: "Outlet's type" }).exactOptional(),
    url: z.string().meta({ description: "Outlet's url" }).exactOptional(),
  })
  .meta({ description: 'A selling point for tickets.' })
  .meta({ ref: 'Outlet' })

export type Outlet = z.infer<typeof OutletSchema>

export const StateSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    stateCode: z.string().meta({ description: 'State code' }).exactOptional(),
  })
  .meta({ description: 'State' })
  .meta({ ref: 'State' })

export type State = z.infer<typeof StateSchema>

export const PlaceSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    area: AreaSchema.exactOptional(),
    city: CitySchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    location: LocationSchema.exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Postal code / zipcode of the place' })
      .exactOptional(),
    state: StateSchema.exactOptional(),
  })
  .meta({ description: 'Place' })
  .meta({ ref: 'Place' })

export type Place = z.infer<typeof PlaceSchema>

export const PriceRangeSchema = z
  .object({
    currency: z.string().meta({ description: 'Currency' }).exactOptional(),
    max: z.number().meta({ description: 'Maximum price' }).exactOptional(),
    min: z.number().meta({ description: 'Minimum price' }).exactOptional(),
    type: z.literal('standard').meta({ description: 'Type of price' }).exactOptional(),
  })
  .meta({ description: 'PriceRange' })
  .meta({ ref: 'PriceRange' })

export type PriceRange = z.infer<typeof PriceRangeSchema>

export const ProductSchema = z
  .object({
    id: z.string().meta({ description: "Product's primary id" }).exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    type: z.string().meta({ description: "Product's type" }).exactOptional(),
    url: z.string().meta({ description: "Product's url" }).exactOptional(),
  })
  .meta({ description: 'Product' })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const PromoterSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the promoter' }).exactOptional(),
    id: z.string().meta({ description: 'Id of the promoter' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the promoter' }).exactOptional(),
  })
  .meta({ description: 'Promoter' })
  .meta({ ref: 'Promoter' })

export type Promoter = z.infer<typeof PromoterSchema>

export const PresaleSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the presame' }).exactOptional(),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Presale's end dates. The date and time when the presale will end" })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the presale' }).exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Presale's start dates. The date and time when the presale will start" })
      .exactOptional(),
    url: z.string().meta({ description: 'Presale link URL' }).exactOptional(),
  })
  .meta({ description: "Event's Presale Info" })
  .meta({ ref: 'Presale' })

export type Presale = z.infer<typeof PresaleSchema>

export const PublicSaleDatesSchema = z
  .object({
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: "Public sale's end dates. The date and time when the public sale will end",
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: "Public sale's start dates. The date and time when the public sale will start",
      })
      .exactOptional(),
    startTBD: z
      .boolean()
      .default(false)
      .meta({ description: "True if the public sale's date is to be determined" })
      .exactOptional(),
  })
  .meta({ description: "Event's Public Onsales Dates" })
  .meta({ ref: 'PublicSaleDates' })

export type PublicSaleDates = z.infer<typeof PublicSaleDatesSchema>

export const EventSalesDatesSchema = z
  .object({
    presales: z
      .array(PresaleSchema)
      .meta({ description: 'Presale information on this event' })
      .exactOptional(),
    public: PublicSaleDatesSchema.exactOptional(),
  })
  .meta({ description: "Event's Sales Dates" })
  .meta({ ref: 'EventSalesDates' })

export type EventSalesDates = z.infer<typeof EventSalesDatesSchema>

export const SeatMapSchema = z
  .object({ staticUrl: z.string().meta({ description: 'Static Seatmap Url' }).exactOptional() })
  .meta({ description: 'Seatmap' })
  .meta({ ref: 'SeatMap' })

export type SeatMap = z.infer<typeof SeatMapSchema>

export const EventSchema = z
  .object({
    accessibility: AccessibilitySchema.exactOptional(),
    additionalInfo: z
      .string()
      .meta({ description: 'Additional information of the entity' })
      .exactOptional(),
    classifications: z
      .array(ClassificationSchema)
      .meta({ description: "Event's classifications" })
      .exactOptional(),
    dates: EventDatesSchema.exactOptional(),
    description: z.string().meta({ description: "Description's of the entity" }).exactOptional(),
    distance: z.number().exactOptional(),
    externalLinks: z
      .record(z.string(), z.array(ExternalLinkSchema))
      .meta({ description: 'List of external links' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    info: z.string().meta({ description: 'Any information related to the event' }).exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale in which the content is returned' })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    outlets: z
      .array(OutletSchema)
      .meta({ description: 'Related outlets informations' })
      .exactOptional(),
    place: PlaceSchema.exactOptional(),
    pleaseNote: z.string().meta({ description: 'Any notes related to the event' }).exactOptional(),
    priceRanges: z
      .array(PriceRangeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Price ranges of this event' })
      .exactOptional(),
    products: z
      .array(ProductSchema)
      .meta({ description: 'Related products informations' })
      .exactOptional(),
    promoter: PromoterSchema.exactOptional(),
    promoters: z.array(PromoterSchema).meta({ description: "Event's promoters" }).exactOptional(),
    sales: EventSalesDatesSchema.exactOptional(),
    seatmap: SeatMapSchema.exactOptional(),
    test: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      })
      .exactOptional(),
    type: z.enum(['event', 'venue', 'attraction']).meta({ description: 'Type of the entity' }),
    units: z.string().exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
  })
  .meta({ description: 'Event' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventExtensionsSchema = z
  .object({})
  .meta({ description: "All Event's extensions" })
  .meta({ ref: 'EventExtensions' })

export type EventExtensions = z.infer<typeof EventExtensionsSchema>

export const EventImagesSchema = z
  .object({
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    type: z.literal('event').meta({ description: 'Type of the entity' }),
  })
  .meta({ description: 'This class defines an Event with only images view on the Discovery API' })
  .meta({ ref: 'EventImages' })

export type EventImages = z.infer<typeof EventImagesSchema>

export const ExtensionSchema = z.object({}).meta({ ref: 'Extension' })

export type Extension = z.infer<typeof ExtensionSchema>

export const GenreSchema = z
  .object({
    id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
    name: z
      .string()
      .meta({ description: "The Name of the classification's level" })
      .exactOptional(),
  })
  .meta({ description: 'Secondary Genre' })
  .meta({ ref: 'Genre' })

export type Genre = z.infer<typeof GenreSchema>

export const GeometrySchema = z
  .object({ location: LocationSchema.exactOptional() })
  .meta({ ref: 'Geometry' })

export type Geometry = z.infer<typeof GeometrySchema>

export const GeocodeExtensionSchema = z
  .object({
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    county: z.string().exactOptional(),
    formattedAddress: z.string().exactOptional(),
    geometry: GeometrySchema.exactOptional(),
    postalCode: z.string().exactOptional(),
    route: z.string().exactOptional(),
    state: z.string().exactOptional(),
    streetNumber: z.string().exactOptional(),
  })
  .meta({ ref: 'GeocodeExtension' })

export type GeocodeExtension = z.infer<typeof GeocodeExtensionSchema>

export const GeolocationVenueExtensionsSchema = z
  .object({ geocode: GeocodeExtensionSchema.exactOptional() })
  .meta({ description: "Venue's geocode extension" })
  .meta({ ref: 'GeolocationVenueExtensions' })

export type GeolocationVenueExtensions = z.infer<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = z
  .object({})
  .meta({ description: "Event's Host extension" })
  .meta({ ref: 'HostExtension' })

export type HostExtension = z.infer<typeof HostExtensionSchema>

export const LocaleSchema = z
  .object({
    country: z.string().exactOptional(),
    displayCountry: z.string().exactOptional(),
    displayLanguage: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    displayScript: z.string().exactOptional(),
    displayVariant: z.string().exactOptional(),
    extensionKeys: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    iso3Country: z.string().exactOptional(),
    iso3Language: z.string().exactOptional(),
    language: z.string().exactOptional(),
    script: z.string().exactOptional(),
    unicodeLocaleAttributes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    unicodeLocaleKeys: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    variant: z.string().exactOptional(),
  })
  .meta({ ref: 'Locale' })

export type Locale = z.infer<typeof LocaleSchema>

export const MarketSchema = z
  .object({ id: z.string().meta({ description: "Market's id" }).exactOptional() })
  .meta({ description: 'Market' })
  .meta({ ref: 'Market' })

export type Market = z.infer<typeof MarketSchema>

export const ParkingSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    url: z.string().meta({ description: 'Url to the web page of the parking' }).exactOptional(),
  })
  .meta({ description: 'Parking' })
  .meta({ ref: 'Parking' })

export type Parking = z.infer<typeof ParkingSchema>

export const PublicVisibilitySchema = z
  .object({})
  .meta({
    description: 'The class defines the public visibility period on the Discovery/Publish API.',
  })
  .meta({ ref: 'PublicVisibility' })

export type PublicVisibility = z.infer<typeof PublicVisibilitySchema>

export const RelationshipSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the related entity' }).exactOptional(),
    references: z
      .record(z.string(), z.string())
      .meta({
        description:
          'References of this relationship in another system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'The source name of the related entity' })
      .exactOptional(),
    type: z
      .literal('duplicate')
      .meta({ description: 'The type of the relationship' })
      .exactOptional(),
  })
  .meta({ description: 'Relationship' })
  .meta({ ref: 'Relationship' })

export type Relationship = z.infer<typeof RelationshipSchema>

export const TwitterSchema = z
  .object({
    handle: z
      .literal('@a Twitter handle')
      .meta({ description: 'Twitter handle', examples: ['@a Twitter handle exampe'] })
      .exactOptional(),
    hashtags: z
      .array(z.string())
      .meta({
        description: 'Twitter hashtags',
        examples: ['#hashtag example #hashtag another example'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Twitter data' })
  .meta({ ref: 'Twitter' })

export type Twitter = z.infer<typeof TwitterSchema>

export const SocialSchema = z
  .object({ twitter: TwitterSchema.exactOptional() })
  .meta({ description: 'Social networks data' })
  .meta({ ref: 'Social' })

export type Social = z.infer<typeof SocialSchema>

export const SourceSchema = z.object({}).meta({ description: 'Source' }).meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const TatExtensionSchema = z
  .object({})
  .meta({ description: 'The Attraction Tool (TAT) extension' })
  .meta({ ref: 'TatExtension' })

export type TatExtension = z.infer<typeof TatExtensionSchema>

export const TicketmasterAttractionExtensionsSchema = z
  .object({})
  .meta({ description: "Attraction's extension (ticketmaster source)" })
  .meta({ ref: 'TicketmasterAttractionExtensions' })

export type TicketmasterAttractionExtensions = z.infer<
  typeof TicketmasterAttractionExtensionsSchema
>

export const TicketmasterEventExtensionsSchema = z
  .object({ displaySettings: DisplaySettingExtensionSchema.exactOptional() })
  .meta({ description: "Event's extension (ticketmaster source)" })
  .meta({ ref: 'TicketmasterEventExtensions' })

export type TicketmasterEventExtensions = z.infer<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = z
  .object({})
  .meta({ description: "Venue's extension (ticketmaster source)" })
  .meta({ ref: 'TicketmasterVenueExtensions' })

export type TicketmasterVenueExtensions = z.infer<typeof TicketmasterVenueExtensionsSchema>

export const VenueBoxOfficeInfoSchema = z
  .object({
    acceptedPaymentDetail: z
      .string()
      .meta({ description: 'Venue box office accepted payment details' })
      .exactOptional(),
    openHoursDetail: z
      .string()
      .meta({ description: 'Venue box office opening hours' })
      .exactOptional(),
    phoneNumberDetail: z
      .string()
      .meta({ description: 'Venue box office phone number' })
      .exactOptional(),
    willCallDetail: z
      .string()
      .meta({ description: 'Venue box office will call details' })
      .exactOptional(),
  })
  .meta({ description: 'Venue box office information' })
  .meta({ ref: 'VenueBoxOfficeInfo' })

export type VenueBoxOfficeInfo = z.infer<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = z
  .object({
    childRule: z.string().meta({ description: 'Venue children rule' }).exactOptional(),
    generalRule: z.string().meta({ description: 'Venue general rules' }).exactOptional(),
  })
  .meta({ description: 'Venue general information' })
  .meta({ ref: 'VenueGeneralInfo' })

export type VenueGeneralInfo = z.infer<typeof VenueGeneralInfoSchema>

export const VenueSchema = z
  .object({
    accessibleSeatingDetail: z
      .string()
      .meta({ description: 'Venue accessible seating detail' })
      .exactOptional(),
    additionalInfo: z
      .string()
      .meta({ description: 'Additional information of the entity' })
      .exactOptional(),
    address: AddressSchema.exactOptional(),
    boxOfficeInfo: VenueBoxOfficeInfoSchema.exactOptional(),
    city: CitySchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Default currency of ticket prices for events in this venue' })
      .exactOptional(),
    description: z.string().meta({ description: "Description's of the entity" }).exactOptional(),
    distance: z.number().exactOptional(),
    dma: z
      .array(DmaSchema)
      .meta({ description: 'The list of associated DMAs (Designated Market Areas) of the venue' })
      .exactOptional(),
    externalLinks: z
      .record(z.string(), z.array(ExternalLinkSchema))
      .meta({ description: 'List of external links' })
      .exactOptional(),
    generalInfo: VenueGeneralInfoSchema.exactOptional(),
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale in which the content is returned' })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
    markets: z.array(MarketSchema).meta({ description: 'Markets of the venue' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    parkingDetail: z.string().meta({ description: 'Venue parking info' }).exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Postal code / zipcode of the venue' })
      .exactOptional(),
    social: SocialSchema.exactOptional(),
    state: StateSchema.exactOptional(),
    test: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      })
      .exactOptional(),
    timezone: z.string().meta({ description: 'Timezone of the venue' }).exactOptional(),
    type: z.enum(['event', 'venue', 'attraction']).meta({ description: 'Type of the entity' }),
    units: z.string().exactOptional(),
    upcomingEvents: z
      .record(z.string(), z.int32())
      .meta({ description: 'number of upcoming events' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
  })
  .meta({ description: 'Venue' })
  .meta({ ref: 'Venue' })

export type Venue = z.infer<typeof VenueSchema>

export const VenueExtensionsSchema = z
  .object({ geolocation: GeolocationVenueExtensionsSchema.exactOptional() })
  .meta({ description: "All Venue's extensions" })
  .meta({ ref: 'VenueExtensions' })

export type VenueExtensions = z.infer<typeof VenueExtensionsSchema>
