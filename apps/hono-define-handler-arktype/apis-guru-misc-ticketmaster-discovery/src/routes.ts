import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessDatesSchema = type({
  'endApproximate?': type('boolean').describe(
    'Boolean flag to indicate whether or not the access end date is approximated',
  ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Event's end access time"),
  'startApproximate?': type('boolean').describe(
    'Boolean flag to indicate whether or not the access start date is approximated',
  ),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Event's start access time"),
}).describe("Event's Access Date")

export type AccessDates = typeof AccessDatesSchema.infer

export const AccessibilitySchema = type({
  'info?': type('string').describe("Accessibility's information"),
}).describe('Additional information for people who experience disabilities')

export type Accessibility = typeof AccessibilitySchema.infer

export const AddressSchema = type({
  'line1?': type('string').describe('Address first line'),
  'line2?': type('string').describe('Address second line'),
  'line3?': type('string').describe('Address third line'),
}).describe('Address')

export type Address = typeof AddressSchema.infer

export const AreaSchema = type({ 'name?': type('string').describe('Name of the entity') }).describe(
  'Area',
)

export type Area = typeof AreaSchema.infer

export const LevelSchema = type({
  'id?': type('string').describe("The ID of the classification's level"),
  'name?': type('string').describe("The Name of the classification's level"),
})

export type Level = typeof LevelSchema.infer

export const SegmentSchema = type({
  'id?': type('string').describe("The ID of the classification's level"),
  'name?': type('string').describe("The Name of the classification's level"),
}).describe('Segment')

export type Segment = typeof SegmentSchema.infer

export const ClassificationSchema = type({
  'genre?': LevelSchema,
  'primary?': type('boolean').describe("True if this is the entity's primary classification"),
  'segment?': SegmentSchema,
  'subGenre?': LevelSchema,
  'subType?': LevelSchema,
  'type?': LevelSchema,
}).describe('Classification')

export type Classification = typeof ClassificationSchema.infer

export const ExternalLinkSchema = type({
  'id?': type('string').describe(
    'An external link id is the unique identifier of a resource on a different domain or api',
  ),
  'url?': type('string').describe(
    'An external link url is a url that goes to a different domain or api',
  ),
}).describe('ExternalLink')

export type ExternalLink = typeof ExternalLinkSchema.infer

export const ImageSchema = type({
  'attribution?': type('string').describe('Attribution of the image'),
  'fallback?': type('boolean').describe(
    "true if the image is not the event's image but a fallbak image",
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the image',
  ),
  'ratio?': type("'16_9' | '3_2' | '4_3'").describe('Aspect ratio of the image'),
  'url?': type('string').describe('Public URL of the image'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the image',
  ),
}).describe('Image')

export type Image = typeof ImageSchema.infer

export const AttractionSchema = type({
  'additionalInfo?': type('string').describe('Additional information of the entity'),
  'classifications?': type(ClassificationSchema).array().describe("Attraction's classifications"),
  'description?': type('string').describe("Description's of the entity"),
  'externalLinks?': type({ '[string]': type(ExternalLinkSchema).array() }).describe(
    'List of external links',
  ),
  id: type('string').describe('Unique id of the entity in the discovery API'),
  'images?': type(ImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Images of the entity'),
  'locale?': type('string').describe('Locale in which the content is returned'),
  'name?': type('string').describe('Name of the entity'),
  'test?': type('boolean').describe(
    "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  ),
  type: type("'event' | 'venue' | 'attraction'").describe('Type of the entity'),
  'upcomingEvents?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe('number of upcoming events'),
  'url?': type('string').describe('URL of a web site detail page of the entity'),
}).describe('Attraction')

export type Attraction = typeof AttractionSchema.infer

export const AttractionExtensionsSchema = type({}).describe("All Attraction's extensions")

export type AttractionExtensions = typeof AttractionExtensionsSchema.infer

export const AttributionSchema = type({
  'licenceName?': type('string').describe('LicenceName'),
  'licenceUrl?': type('string').describe('LicenceUrl'),
  'sourceName?': type('string').describe('SourceName'),
  'sourceUrl?': type('string').describe('SourceUrl'),
}).describe('Attribution')

export type Attribution = typeof AttributionSchema.infer

export const AttributionsSchema = type({
  'description?': AttributionSchema,
  'descriptions?': type({ '[string]': AttributionSchema }).describe(
    'Attribution descriptions - multi-lingual fields',
  ),
}).describe('Attributions')

export type Attributions = typeof AttributionsSchema.infer

export const DateTimeZoneSchema = type({ 'fixed?': 'boolean', 'id?': 'string' })

export type DateTimeZone = typeof DateTimeZoneSchema.infer

export const ChronologySchema = type({ 'zone?': DateTimeZoneSchema })

export type Chronology = typeof ChronologySchema.infer

export const CitySchema = type({ 'name?': type('string').describe('Name of the entity') }).describe(
  'City',
)

export type City = typeof CitySchema.infer

export const CountrySchema = type({
  'countryCode?': type('string').describe('Country code (ISO 3166)'),
  'name?': type('string').describe('Name of the entity'),
}).describe('Country')

export type Country = typeof CountrySchema.infer

export const DurationFieldTypeSchema = type({ 'name?': 'string' })

export type DurationFieldType = typeof DurationFieldTypeSchema.infer

export const DurationFieldSchema = type({
  'name?': 'string',
  'precise?': 'boolean',
  'supported?': 'boolean',
  'type?': DurationFieldTypeSchema,
  'unitMillis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type DurationField = typeof DurationFieldSchema.infer

export const DateTimeFieldTypeSchema = type({
  'durationType?': DurationFieldTypeSchema,
  'name?': 'string',
  'rangeDurationType?': DurationFieldTypeSchema,
})

export type DateTimeFieldType = typeof DateTimeFieldTypeSchema.infer

export const DateTimeFieldSchema = type({
  'durationField?': DurationFieldSchema,
  'leapDurationField?': DurationFieldSchema,
  'lenient?': 'boolean',
  'maximumValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'rangeDurationField?': DurationFieldSchema,
  'supported?': 'boolean',
  'type?': DateTimeFieldTypeSchema,
})

export type DateTimeField = typeof DateTimeFieldSchema.infer

export const DisplaySettingExtensionSchema = type({
  'softLanding?': type('boolean').describe("True the landing is Soft otherwise it's Comingled"),
}).describe("Event's display settings extension")

export type DisplaySettingExtension = typeof DisplaySettingExtensionSchema.infer

export const DmaSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe("DMS's id"),
}).describe('DMA (Designated Market Area)')

export type Dma = typeof DmaSchema.infer

export const LocalTimeSchema = type({
  'chronology?': ChronologySchema,
  'fieldTypes?': type(DateTimeFieldTypeSchema).array(),
  'fields?': type(DateTimeFieldSchema).array(),
  'hourOfDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'millisOfDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'millisOfSecond?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minuteOfHour?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'secondOfMinute?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'values?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
})

export type LocalTime = typeof LocalTimeSchema.infer

export const EndDatesSchema = type({
  'approximate?': type('boolean').describe(
    'Boolean flag to indicate whether or not the end date is approximated',
  ),
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The event end date time'),
  'localDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The event end date in local date'),
  'localTime?': LocalTimeSchema,
  'noSpecificTime?': type('boolean').describe(
    'Boolean flag to indicate whether or not the event end time has no specific time',
  ),
}).describe("Event's End Dates")

export type EndDates = typeof EndDatesSchema.infer

export const EntityChangesSchema = type({
  'changes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'newlyCreated?': 'boolean',
})

export type EntityChanges = typeof EntityChangesSchema.infer

export const StartDatesSchema = type({
  'dateTBA?': type('boolean').describe(
    'Boolean flag to indicate whether or not the start date is TBA',
  ),
  'dateTBD?': type('boolean').describe(
    'Boolean flag to indicate whether or not the start date is TBD',
  ),
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The event start datetime'),
  'localDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The event start date in local date'),
  'localTime?': LocalTimeSchema,
  'noSpecificTime?': type('boolean').describe(
    'Boolean flag to indicate whether or not the event start time has no specific time',
  ),
  'timeTBA?': type('boolean').describe(
    'Boolean flag to indicate whether or not the start time is TBA',
  ),
}).describe("Event's Start Dates")

export type StartDates = typeof StartDatesSchema.infer

export const EventStatusSchema = type({
  'code?': type("'onsale' | 'offsale' | 'canceled' | 'postponed' | 'rescheduled'").describe(
    "The event's status code",
  ),
}).describe("Event's Status")

export type EventStatus = typeof EventStatusSchema.infer

export const EventDatesSchema = type({
  'access?': AccessDatesSchema,
  'end?': EndDatesSchema,
  'spanMultipleDays?': type('boolean').describe('Flag indicating if date spans of multiple days'),
  'start?': StartDatesSchema,
  'status?': EventStatusSchema,
  'timezone?': type('string').describe("Event's timezone"),
}).describe("Event's Dates")

export type EventDates = typeof EventDatesSchema.infer

export const LocationSchema = type({
  'latitude?': type('number').describe('Latitude'),
  'longitude?': type('number').describe('Longitude'),
}).describe('Location')

export type Location = typeof LocationSchema.infer

export const OutletSchema = type({
  'type?': type('string').describe("Outlet's type"),
  'url?': type('string').describe("Outlet's url"),
}).describe('A selling point for tickets.')

export type Outlet = typeof OutletSchema.infer

export const StateSchema = type({
  'name?': type('string').describe('Name of the entity'),
  'stateCode?': type('string').describe('State code'),
}).describe('State')

export type State = typeof StateSchema.infer

export const PlaceSchema = type({
  'address?': AddressSchema,
  'area?': AreaSchema,
  'city?': CitySchema,
  'country?': CountrySchema,
  'location?': LocationSchema,
  'name?': type('string').describe('Name of the entity'),
  'postalCode?': type('string').describe('Postal code / zipcode of the place'),
  'state?': StateSchema,
}).describe('Place')

export type Place = typeof PlaceSchema.infer

export const PriceRangeSchema = type({
  'currency?': type('string').describe('Currency'),
  'max?': type('number').describe('Maximum price'),
  'min?': type('number').describe('Minimum price'),
  'type?': type("'standard'").describe('Type of price'),
}).describe('PriceRange')

export type PriceRange = typeof PriceRangeSchema.infer

export const ProductSchema = type({
  'id?': type('string').describe("Product's primary id"),
  'name?': type('string').describe('Name of the entity'),
  'type?': type('string').describe("Product's type"),
  'url?': type('string').describe("Product's url"),
}).describe('Product')

export type Product = typeof ProductSchema.infer

export const PromoterSchema = type({
  'description?': type('string').describe('Description of the promoter'),
  'id?': type('string').describe('Id of the promoter'),
  'name?': type('string').describe('Name of the promoter'),
}).describe('Promoter')

export type Promoter = typeof PromoterSchema.infer

export const PresaleSchema = type({
  'description?': type('string').describe('Description of the presame'),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Presale's end dates. The date and time when the presale will end"),
  'name?': type('string').describe('Name of the presale'),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Presale's start dates. The date and time when the presale will start"),
  'url?': type('string').describe('Presale link URL'),
}).describe("Event's Presale Info")

export type Presale = typeof PresaleSchema.infer

export const PublicSaleDatesSchema = type({
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Public sale's end dates. The date and time when the public sale will end"),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Public sale's start dates. The date and time when the public sale will start"),
  'startTBD?': type('boolean').describe("True if the public sale's date is to be determined"),
}).describe("Event's Public Onsales Dates")

export type PublicSaleDates = typeof PublicSaleDatesSchema.infer

export const EventSalesDatesSchema = type({
  'presales?': type(PresaleSchema).array().describe('Presale information on this event'),
  'public?': PublicSaleDatesSchema,
}).describe("Event's Sales Dates")

export type EventSalesDates = typeof EventSalesDatesSchema.infer

export const SeatMapSchema = type({
  'staticUrl?': type('string').describe('Static Seatmap Url'),
}).describe('Seatmap')

export type SeatMap = typeof SeatMapSchema.infer

export const EventSchema = type({
  'accessibility?': AccessibilitySchema,
  'additionalInfo?': type('string').describe('Additional information of the entity'),
  'classifications?': type(ClassificationSchema).array().describe("Event's classifications"),
  'dates?': EventDatesSchema,
  'description?': type('string').describe("Description's of the entity"),
  'distance?': 'number',
  'externalLinks?': type({ '[string]': type(ExternalLinkSchema).array() }).describe(
    'List of external links',
  ),
  id: type('string').describe('Unique id of the entity in the discovery API'),
  'images?': type(ImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Images of the entity'),
  'info?': type('string').describe('Any information related to the event'),
  'locale?': type('string').describe('Locale in which the content is returned'),
  'location?': LocationSchema,
  'name?': type('string').describe('Name of the entity'),
  'outlets?': type(OutletSchema).array().describe('Related outlets informations'),
  'place?': PlaceSchema,
  'pleaseNote?': type('string').describe('Any notes related to the event'),
  'priceRanges?': type(PriceRangeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Price ranges of this event'),
  'products?': type(ProductSchema).array().describe('Related products informations'),
  'promoter?': PromoterSchema,
  'promoters?': type(PromoterSchema).array().describe("Event's promoters"),
  'sales?': EventSalesDatesSchema,
  'seatmap?': SeatMapSchema,
  'test?': type('boolean').describe(
    "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  ),
  type: type("'event' | 'venue' | 'attraction'").describe('Type of the entity'),
  'units?': 'string',
  'url?': type('string').describe('URL of a web site detail page of the entity'),
}).describe('Event')

export type Event = typeof EventSchema.infer

export const EventExtensionsSchema = type({}).describe("All Event's extensions")

export type EventExtensions = typeof EventExtensionsSchema.infer

export const EventImagesSchema = type({
  id: type('string').describe('Unique id of the entity in the discovery API'),
  'images?': type(ImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Images of the entity'),
  type: type("'event'").describe('Type of the entity'),
}).describe('This class defines an Event with only images view on the Discovery API')

export type EventImages = typeof EventImagesSchema.infer

export const ExtensionSchema = type({})

export type Extension = typeof ExtensionSchema.infer

export const GenreSchema = type({
  'id?': type('string').describe("The ID of the classification's level"),
  'name?': type('string').describe("The Name of the classification's level"),
}).describe('Secondary Genre')

export type Genre = typeof GenreSchema.infer

export const GeometrySchema = type({ 'location?': LocationSchema })

export type Geometry = typeof GeometrySchema.infer

export const GeocodeExtensionSchema = type({
  'city?': 'string',
  'country?': 'string',
  'county?': 'string',
  'formattedAddress?': 'string',
  'geometry?': GeometrySchema,
  'postalCode?': 'string',
  'route?': 'string',
  'state?': 'string',
  'streetNumber?': 'string',
})

export type GeocodeExtension = typeof GeocodeExtensionSchema.infer

export const GeolocationVenueExtensionsSchema = type({
  'geocode?': GeocodeExtensionSchema,
}).describe("Venue's geocode extension")

export type GeolocationVenueExtensions = typeof GeolocationVenueExtensionsSchema.infer

export const HostExtensionSchema = type({}).describe("Event's Host extension")

export type HostExtension = typeof HostExtensionSchema.infer

export const LocaleSchema = type({
  'country?': 'string',
  'displayCountry?': 'string',
  'displayLanguage?': 'string',
  'displayName?': 'string',
  'displayScript?': 'string',
  'displayVariant?': 'string',
  'extensionKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'iso3Country?': 'string',
  'iso3Language?': 'string',
  'language?': 'string',
  'script?': 'string',
  'unicodeLocaleAttributes?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'unicodeLocaleKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'variant?': 'string',
})

export type Locale = typeof LocaleSchema.infer

export const MarketSchema = type({ 'id?': type('string').describe("Market's id") }).describe(
  'Market',
)

export type Market = typeof MarketSchema.infer

export const ParkingSchema = type({
  'name?': type('string').describe('Name of the entity'),
  'url?': type('string').describe('Url to the web page of the parking'),
}).describe('Parking')

export type Parking = typeof ParkingSchema.infer

export const PublicVisibilitySchema = type({}).describe(
  'The class defines the public visibility period on the Discovery/Publish API.',
)

export type PublicVisibility = typeof PublicVisibilitySchema.infer

export const RelationshipSchema = type({
  'id?': type('string').describe('The ID of the related entity'),
  'references?': type({ '[string]': 'string' }).describe(
    'References of this relationship in another system. Reference is the exact same entity',
  ),
  'source?': type('string').describe('The source name of the related entity'),
  'type?': type("'duplicate'").describe('The type of the relationship'),
}).describe('Relationship')

export type Relationship = typeof RelationshipSchema.infer

export const TwitterSchema = type({
  'handle?': type("'@a Twitter handle'").describe('Twitter handle'),
  'hashtags?': type('string[]').describe('Twitter hashtags'),
}).describe('Twitter data')

export type Twitter = typeof TwitterSchema.infer

export const SocialSchema = type({ 'twitter?': TwitterSchema }).describe('Social networks data')

export type Social = typeof SocialSchema.infer

export const SourceSchema = type({}).describe('Source')

export type Source = typeof SourceSchema.infer

export const TatExtensionSchema = type({}).describe('The Attraction Tool (TAT) extension')

export type TatExtension = typeof TatExtensionSchema.infer

export const TicketmasterAttractionExtensionsSchema = type({}).describe(
  "Attraction's extension (ticketmaster source)",
)

export type TicketmasterAttractionExtensions = typeof TicketmasterAttractionExtensionsSchema.infer

export const TicketmasterEventExtensionsSchema = type({
  'displaySettings?': DisplaySettingExtensionSchema,
}).describe("Event's extension (ticketmaster source)")

export type TicketmasterEventExtensions = typeof TicketmasterEventExtensionsSchema.infer

export const TicketmasterVenueExtensionsSchema = type({}).describe(
  "Venue's extension (ticketmaster source)",
)

export type TicketmasterVenueExtensions = typeof TicketmasterVenueExtensionsSchema.infer

export const VenueBoxOfficeInfoSchema = type({
  'acceptedPaymentDetail?': type('string').describe('Venue box office accepted payment details'),
  'openHoursDetail?': type('string').describe('Venue box office opening hours'),
  'phoneNumberDetail?': type('string').describe('Venue box office phone number'),
  'willCallDetail?': type('string').describe('Venue box office will call details'),
}).describe('Venue box office information')

export type VenueBoxOfficeInfo = typeof VenueBoxOfficeInfoSchema.infer

export const VenueGeneralInfoSchema = type({
  'childRule?': type('string').describe('Venue children rule'),
  'generalRule?': type('string').describe('Venue general rules'),
}).describe('Venue general information')

export type VenueGeneralInfo = typeof VenueGeneralInfoSchema.infer

export const VenueSchema = type({
  'accessibleSeatingDetail?': type('string').describe('Venue accessible seating detail'),
  'additionalInfo?': type('string').describe('Additional information of the entity'),
  'address?': AddressSchema,
  'boxOfficeInfo?': VenueBoxOfficeInfoSchema,
  'city?': CitySchema,
  'country?': CountrySchema,
  'currency?': type('string').describe(
    'Default currency of ticket prices for events in this venue',
  ),
  'description?': type('string').describe("Description's of the entity"),
  'distance?': 'number',
  'dma?': type(DmaSchema)
    .array()
    .describe('The list of associated DMAs (Designated Market Areas) of the venue'),
  'externalLinks?': type({ '[string]': type(ExternalLinkSchema).array() }).describe(
    'List of external links',
  ),
  'generalInfo?': VenueGeneralInfoSchema,
  id: type('string').describe('Unique id of the entity in the discovery API'),
  'images?': type(ImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Images of the entity'),
  'locale?': type('string').describe('Locale in which the content is returned'),
  'location?': LocationSchema,
  'markets?': type(MarketSchema).array().describe('Markets of the venue'),
  'name?': type('string').describe('Name of the entity'),
  'parkingDetail?': type('string').describe('Venue parking info'),
  'postalCode?': type('string').describe('Postal code / zipcode of the venue'),
  'social?': SocialSchema,
  'state?': StateSchema,
  'test?': type('boolean').describe(
    "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  ),
  'timezone?': type('string').describe('Timezone of the venue'),
  type: type("'event' | 'venue' | 'attraction'").describe('Type of the entity'),
  'units?': 'string',
  'upcomingEvents?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe('number of upcoming events'),
  'url?': type('string').describe('URL of a web site detail page of the entity'),
}).describe('Venue')

export type Venue = typeof VenueSchema.infer

export const VenueExtensionsSchema = type({
  'geolocation?': GeolocationVenueExtensionsSchema,
}).describe("All Venue's extensions")

export type VenueExtensions = typeof VenueExtensionsSchema.infer

export const getDiscoveryV2AttractionsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': type('string').and(/^(name|relevance),(asc|desc)$/),
      'classificationName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'classificationId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'keyword?': 'string',
      'id?': 'string',
      'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
      'includeTest?': "'yes' | ' no' | ' only'",
      'page?': 'string',
      'size?': 'string',
      'locale?': 'string',
      'includeLicensedContent?': "'yes' | ' no'",
      'includeSpellcheck?': "'yes' | ' no'",
    })['~standard'],
  },
})

export const getDiscoveryV2AttractionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})

export const getDiscoveryV2ClassificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': type('string').and(/^name,asc|name,desc$/),
      'keyword?': 'string',
      'id?': 'string',
      'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
      'includeTest?': "'yes' | ' no' | ' only'",
      'page?': 'string',
      'size?': 'string',
      'locale?': 'string',
      'includeLicensedContent?': "'yes' | ' no'",
      'includeSpellcheck?': "'yes' | ' no'",
    })['~standard'],
  },
})

export const getDiscoveryV2ClassificationsGenresIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})

export const getDiscoveryV2ClassificationsSegmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})

export const getDiscoveryV2ClassificationsSubgenresIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})

export const getDiscoveryV2ClassificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})

export const getDiscoveryV2EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': type('string').and(
        /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
      ),
      'startDateTime?': 'string',
      'endDateTime?': 'string',
      'onsaleStartDateTime?': 'string',
      'onsaleOnStartDate?': 'string',
      'onsaleOnAfterStartDate?': 'string',
      'onsaleEndDateTime?': 'string',
      'city?': 'string',
      'countryCode?': 'string',
      'stateCode?': 'string',
      'postalCode?': 'string',
      'venueId?': 'string',
      'attractionId?': 'string',
      'segmentId?': 'string',
      'segmentName?': 'string',
      'classificationName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'classificationId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'marketId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
      'promoterId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
      'dmaId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
      'includeTBA?': "'yes' | ' no' | ' only'",
      'includeTBD?': "'yes' | ' no' | ' only'",
      'clientVisibility?': 'string',
      'latlong?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
      ),
      'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
      'unit?': "'miles' | 'km'",
      'geoPoint?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
      ),
      'keyword?': 'string',
      'id?': 'string',
      'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
      'includeTest?': "'yes' | ' no' | ' only'",
      'page?': 'string',
      'size?': 'string',
      'locale?': 'string',
      'includeLicensedContent?': "'yes' | ' no'",
      'includeSpellcheck?': "'yes' | ' no'",
    })['~standard'],
  },
})

export const getDiscoveryV2EventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})

export const getDiscoveryV2EventsIdImagesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})

export const getDiscoveryV2SuggestHandler = defineHandler({
  query: {
    '~standard': type({
      'keyword?': 'string',
      'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
      'latlong?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
      ),
      'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
      'unit?': "'miles' | 'km'",
      'size?': 'string',
      'includeFuzzy?': "'yes' | ' no'",
      'clientVisibility?': 'string',
      'countryCode?': 'string',
      'includeTBA?': "'yes' | ' no' | ' only'",
      'includeTBD?': "'yes' | ' no' | ' only'",
      'segmentId?': 'string',
      'geoPoint?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
      ),
      'locale?': 'string',
      'includeLicensedContent?': "'yes' | ' no'",
      'includeSpellcheck?': "'yes' | ' no'",
    })['~standard'],
  },
})

export const getDiscoveryV2VenuesHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': type('string').and(/^(name|relevance|distance),(asc|desc)$/),
      'stateCode?': 'string',
      'countryCode?': 'string',
      'latlong?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
      ),
      'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
      'unit?': "'miles' | 'km'",
      'geoPoint?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
      ),
      'keyword?': 'string',
      'id?': 'string',
      'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
      'includeTest?': "'yes' | ' no' | ' only'",
      'page?': 'string',
      'size?': 'string',
      'locale?': 'string',
      'includeLicensedContent?': "'yes' | ' no'",
      'includeSpellcheck?': "'yes' | ' no'",
    })['~standard'],
  },
})

export const getDiscoveryV2VenuesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })[
      '~standard'
    ],
  },
})
