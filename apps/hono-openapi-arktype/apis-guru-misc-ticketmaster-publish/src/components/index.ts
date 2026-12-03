import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
})
  .describe("Event's Access Date")
  .configure({ ref: 'AccessDates' })

export type AccessDates = typeof AccessDatesSchema.infer

export const AddressSchema = type({
  'line1s?': type({ '[string]': 'string' }).describe('Aaddress first line - multi-lingual fields'),
  'line2s?': type({ '[string]': 'string' }).describe('Address second line - multi-lingual fields'),
  'line3s?': type({ '[string]': 'string' }).describe('Address third line - multi-lingual fields'),
})
  .describe('Address')
  .configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const AreaSchema = type({
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
})
  .describe('Area')
  .configure({ ref: 'Area' })

export type Area = typeof AreaSchema.infer

export const LevelSchema = type({
  'id?': type('string').describe("The ID of the classification's level"),
  'names?': type({ '[string]': 'string' }).describe(
    "The Name of the classification's level - multi-lingual fields",
  ),
}).configure({ ref: 'Level' })

export type Level = typeof LevelSchema.infer

export const SegmentSchema = type({
  'id?': type('string').describe("The ID of the classification's level"),
  'names?': type({ '[string]': 'string' }).describe(
    "The Name of the classification's level - multi-lingual fields",
  ),
})
  .describe('Segment')
  .configure({ ref: 'Segment' })

export type Segment = typeof SegmentSchema.infer

export const ClassificationSchema = type({
  'genre?': LevelSchema,
  'primary?': 'boolean',
  'segment?': SegmentSchema,
  'subGenre?': LevelSchema,
  'subType?': LevelSchema,
  'type?': LevelSchema,
})
  .describe('Classification')
  .configure({ ref: 'Classification' })

export type Classification = typeof ClassificationSchema.infer

export const ImageSchema = type({
  'attribution?': type('string').describe('Attribution of the image'),
  'domains?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Domains on which this image should be displayed'),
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
})
  .describe('Image')
  .configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const RelationshipSchema = type({})
  .describe('Relationship')
  .configure({ ref: 'Relationship' })

export type Relationship = typeof RelationshipSchema.infer

export const SourceSchema = type({
  'id?': type('string')
    .and(/^[a-zA-Z0-9_-]*$/)
    .describe("ID of the entity in the source's system"),
  'name?': type('string')
    .and(/^[a-zA-Z0-9_-]*$/)
    .describe("Source's name"),
})
  .describe('Source')
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const AttractionSchema = type({
  'active?': type('boolean').describe(
    "Indicate if the entity is active, inactive entity won't appear in Discovery API",
  ),
  'additionalInfos?': type({ '[string]': 'string' }).describe(
    'Additional informations of the entity - multi-lingual fields',
  ),
  'classifications?': type(ClassificationSchema).array().describe("Attraction's classifications"),
  'descriptions?': type({ '[string]': 'string' }).describe(
    'Descriptions of the entity - multi-lingual fields',
  ),
  'discoverable?': type('boolean').describe('True if the entity is dicoverable in discovery API'),
  'images?': type(ImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Images of the entity'),
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
  'references?': type({ '[string]': 'string' }).describe(
    'References of this entity in an other system. Reference is the exact same entity',
  ),
  'relationships?': type(RelationshipSchema)
    .array()
    .describe('Relationships on the entity, like if the entity is a duplicate of another one'),
  'source?': SourceSchema,
  'test?': type('boolean').describe(
    "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  ),
  type: type("'event' | 'venue' | 'attraction'").describe('Type of the entity'),
  'url?': type('string').describe('URL of a web site detail page of the entity'),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version of the entity. Version is to avoid updated an entity with an older version'),
})
  .describe('Attraction')
  .configure({ ref: 'Attraction' })

export type Attraction = typeof AttractionSchema.infer

export const AttractionExtensionsSchema = type({})
  .describe("All Attraction's extensions")
  .configure({ ref: 'AttractionExtensions' })

export type AttractionExtensions = typeof AttractionExtensionsSchema.infer

export const ChangeSchema = type({
  'from?': type('string').describe('Json path of the source entity when using the move operation.'),
  op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe(
    'Operation to apply on the entity.',
  ),
  path: type('string').describe(
    'Json path from the root of the document to the place where the change should be applied.',
  ),
  'value?': type({}).describe('Data to change. MUST be a valid json object.'),
})
  .describe('This class defines the Changes on the Publish API')
  .configure({ ref: 'Change' })

export type Change = typeof ChangeSchema.infer

export const AugmentationDataSchema = type({
  changes: type(ChangeSchema).array().describe('List of changes to apply to the related entity'),
  relatedEntityId: type('string').describe('Id of the entity to apply the augmentation data.'),
  relatedEntityType: type("'event' | 'attraction' | 'venue'").describe(
    'The type of the entity to apply the augmentation data.',
  ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
    ),
  source: type('string').describe('The source where the augementation data came from'),
  versionNumber: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
    ),
})
  .describe('This class defines the Augmentation Data on the Publish API')
  .configure({ ref: 'AugmentationData' })

export type AugmentationData = typeof AugmentationDataSchema.infer

export const DateTimeZoneSchema = type({ 'fixed?': 'boolean', 'id?': 'string' }).configure({
  ref: 'DateTimeZone',
})

export type DateTimeZone = typeof DateTimeZoneSchema.infer

export const ChronologySchema = type({ 'zone?': DateTimeZoneSchema }).configure({
  ref: 'Chronology',
})

export type Chronology = typeof ChronologySchema.infer

export const CitySchema = type({
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
})
  .describe('City')
  .configure({ ref: 'City' })

export type City = typeof CitySchema.infer

export const CountrySchema = type({
  'countryCode?': type('string').describe('Country code (ISO 3166)'),
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
})
  .describe('Country')
  .configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const DurationFieldTypeSchema = type({ 'name?': 'string' }).configure({
  ref: 'DurationFieldType',
})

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
}).configure({ ref: 'DurationField' })

export type DurationField = typeof DurationFieldSchema.infer

export const DateTimeFieldTypeSchema = type({
  'durationType?': DurationFieldTypeSchema,
  'name?': 'string',
  'rangeDurationType?': DurationFieldTypeSchema,
}).configure({ ref: 'DateTimeFieldType' })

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
}).configure({ ref: 'DateTimeField' })

export type DateTimeField = typeof DateTimeFieldSchema.infer

export const DisplaySettingExtensionSchema = type({})
  .describe("Event's display settings extension")
  .configure({ ref: 'DisplaySettingExtension' })

export type DisplaySettingExtension = typeof DisplaySettingExtensionSchema.infer

export const DmaSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe("DMS's id"),
})
  .describe('DMA (Designated Market Area)')
  .configure({ ref: 'Dma' })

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
}).configure({ ref: 'LocalTime' })

export type LocalTime = typeof LocalTimeSchema.infer

export const EndDatesSchema = type({
  'approximate?': type('boolean').describe(
    'Boolean flag to indicate whether or not the end date is approximated',
  ),
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The event end date time'),
  'localTime?': LocalTimeSchema,
})
  .describe("Event's End Dates")
  .configure({ ref: 'EndDates' })

export type EndDates = typeof EndDatesSchema.infer

export const EntitlementSchema = type({
  data: type({}).describe('The actual entitlements information to add to the entity'),
  'relatedEntityId?': type('string').describe(
    'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
  ),
  'relatedEntitySource?': SourceSchema,
  relatedEntityType: type("'event' | 'venue' | 'attraction'").describe(
    'The type of the entity to add this entitlement to',
  ),
  source: type("'ticketmaster'").describe('Source of the extension, where it came from'),
  'versionNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Version of the entitlements. Version is to prevent to override an entitlements with an older one',
    ),
})
  .describe('This class defines an entitlement data on the Publish API')
  .configure({ ref: 'Entitlement' })

export type Entitlement = typeof EntitlementSchema.infer

export const EntityChangesSchema = type({
  'changes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'newlyCreated?': 'boolean',
}).configure({ ref: 'EntityChanges' })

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
    'Boolean flag to indicate whether or not the event has no specific time',
  ),
  'timeTBA?': type('boolean').describe(
    'Boolean flag to indicate whether or not the start time is TBA',
  ),
})
  .describe("Event's Start Dates")
  .configure({ ref: 'StartDates' })

export type StartDates = typeof StartDatesSchema.infer

export const EventStatusSchema = type({
  'code?': type("'onsale' | 'offsale' | 'canceled' | 'postponed' | 'rescheduled'").describe(
    "The event's status code",
  ),
})
  .describe("Event's Status")
  .configure({ ref: 'EventStatus' })

export type EventStatus = typeof EventStatusSchema.infer

export const EventDatesSchema = type({
  'access?': AccessDatesSchema,
  'end?': EndDatesSchema,
  'start?': StartDatesSchema,
  'status?': EventStatusSchema,
  'timezone?': type('string').describe("Event's timezone"),
})
  .describe("Event's Dates")
  .configure({ ref: 'EventDates' })

export type EventDates = typeof EventDatesSchema.infer

export const LocationSchema = type({
  'latitude?': type('number').describe('Latitude'),
  'longitude?': type('number').describe('Longitude'),
})
  .describe('Location')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const StateSchema = type({
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
  'stateCode?': type('string').describe('State code'),
})
  .describe('State')
  .configure({ ref: 'State' })

export type State = typeof StateSchema.infer

export const PlaceSchema = type({
  'address?': AddressSchema,
  'area?': AreaSchema,
  'city?': CitySchema,
  'country?': CountrySchema,
  'location?': LocationSchema,
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
  'postalCode?': type('string').describe('Postal code / zipcode of the place'),
  'state?': StateSchema,
})
  .describe('Place')
  .configure({ ref: 'Place' })

export type Place = typeof PlaceSchema.infer

export const PriceRangeSchema = type({
  'currency?': type('string').describe('Currency'),
  'max?': type('number').describe('Maximum price'),
  'min?': type('number').describe('Minimum price'),
  'type?': type("'standard'").describe('Type of price'),
})
  .describe('PriceRange')
  .configure({ ref: 'PriceRange' })

export type PriceRange = typeof PriceRangeSchema.infer

export const PromoterSchema = type({
  'descriptions?': type({ '[string]': 'string' }).describe(
    'Description of the promoter - multi-lingual fields',
  ),
  'id?': type('string').describe('Id of the promoter'),
  'names?': type({ '[string]': 'string' }).describe('Name of the promoter - multi-lingual fields'),
})
  .describe('Promoter')
  .configure({ ref: 'Promoter' })

export type Promoter = typeof PromoterSchema.infer

export const PublicVisibilitySchema = type({
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The end of the public visibility. The date and time when the event will be public visible',
  ),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start of the public visibility. The date and time when the event will be public visible',
  ),
  'visible?': type('boolean').describe(
    'True if you want to have the event visible in the discovery API',
  ),
})
  .describe('The class defines the public visibility period on the Discovery/Publish API.')
  .configure({ ref: 'PublicVisibility' })

export type PublicVisibility = typeof PublicVisibilitySchema.infer

export const PresaleSchema = type({
  'descriptions?': type({ '[string]': 'string' }).describe(
    'Description of the presale - multi-lingual fields',
  ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Presale's end dates. The date and time when the presale will end"),
  'names?': type({ '[string]': 'string' }).describe('Name of the presale - multi-lingual fields'),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Presale's start dates. The date and time when the presale will start"),
  'url?': type('string').describe('Presale link URL'),
})
  .describe("Event's Presale Info")
  .configure({ ref: 'Presale' })

export type Presale = typeof PresaleSchema.infer

export const PublicSaleDatesSchema = type({
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Public sale's end dates. The date and time when the public sale will end"),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Public sale's start dates. The date and time when the public sale will start"),
  'startTBD?': type('boolean').describe("True if the public sale's date is to be determined"),
})
  .describe("Event's Public Onsales Dates")
  .configure({ ref: 'PublicSaleDates' })

export type PublicSaleDates = typeof PublicSaleDatesSchema.infer

export const EventSalesDatesSchema = type({
  'presales?': type(PresaleSchema).array().describe('Presale information on this event'),
  'public?': PublicSaleDatesSchema,
})
  .describe("Event's Sales Dates")
  .configure({ ref: 'EventSalesDates' })

export type EventSalesDates = typeof EventSalesDatesSchema.infer

export const VenueBoxOfficeInfoSchema = type({
  'acceptedPaymentDetails?': type({ '[string]': 'string' }).describe(
    'Venue box office accepted payment details - multi-lingual fields',
  ),
  'openHoursDetails?': type({ '[string]': 'string' }).describe(
    'Venue box office opening hours - multi-lingual fields',
  ),
  'phoneNumberDetails?': type({ '[string]': 'string' }).describe(
    'Venue box office phone number - multi-lingual fields',
  ),
  'willCallDetails?': type({ '[string]': 'string' }).describe(
    'Venue box office will call details - multi-lingual fields',
  ),
})
  .describe('Venue box office information')
  .configure({ ref: 'VenueBoxOfficeInfo' })

export type VenueBoxOfficeInfo = typeof VenueBoxOfficeInfoSchema.infer

export const VenueGeneralInfoSchema = type({
  'childRules?': type({ '[string]': 'string' }).describe(
    'Venue children rules - multi-lingual fields',
  ),
  'generalRules?': type({ '[string]': 'string' }).describe(
    'Venue general rules - multi-lingual fields',
  ),
})
  .describe('Venue general information')
  .configure({ ref: 'VenueGeneralInfo' })

export type VenueGeneralInfo = typeof VenueGeneralInfoSchema.infer

export const MarketSchema = type({ 'id?': type('string').describe("Market's id") })
  .describe('Market')
  .configure({ ref: 'Market' })

export type Market = typeof MarketSchema.infer

export const TwitterSchema = type({
  'handle?': type("'@a Twitter handle'").describe('Twitter handle'),
  'hashtags?': type('string[]').describe('Twitter hashtags'),
})
  .describe('Twitter data')
  .configure({ ref: 'Twitter' })

export type Twitter = typeof TwitterSchema.infer

export const SocialSchema = type({ 'twitter?': TwitterSchema })
  .describe('Social networks data')
  .configure({ ref: 'Social' })

export type Social = typeof SocialSchema.infer

export const VenueSchema = type({
  'accessibleSeatingDetails?': type({ '[string]': 'string' }).describe(
    'Venue accessible seating details - multi-lingual fields',
  ),
  'active?': type('boolean').describe(
    "Indicate if the entity is active, inactive entity won't appear in Discovery API",
  ),
  'additionalInfos?': type({ '[string]': 'string' }).describe(
    'Additional informations of the entity - multi-lingual fields',
  ),
  'address?': AddressSchema,
  'boxOfficeInfo?': VenueBoxOfficeInfoSchema,
  'city?': CitySchema,
  'country?': CountrySchema,
  'currency?': type('string').describe(
    'Default currency of ticket prices for events in this venue',
  ),
  'descriptions?': type({ '[string]': 'string' }).describe(
    'Descriptions of the entity - multi-lingual fields',
  ),
  'discoverable?': type('boolean').describe('True if the entity is dicoverable in discovery API'),
  'distance?': 'number',
  'dma?': type(DmaSchema)
    .array()
    .describe('The list of associated DMAs (Designated Market Areas) of the venue'),
  'generalInfo?': VenueGeneralInfoSchema,
  'images?': type(ImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Images of the entity'),
  'location?': LocationSchema,
  'markets?': type(MarketSchema).array().describe('Markets of the venue'),
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
  'parkingDetails?': type({ '[string]': 'string' }).describe(
    'Venue parking info - multi-lingual fields',
  ),
  'postalCode?': type('string').describe('Postal code / zipcode of the venue'),
  'references?': type({ '[string]': 'string' }).describe(
    'References of this entity in an other system. Reference is the exact same entity',
  ),
  'relationships?': type(RelationshipSchema)
    .array()
    .describe('Relationships on the entity, like if the entity is a duplicate of another one'),
  'social?': SocialSchema,
  'source?': SourceSchema,
  'state?': StateSchema,
  'test?': type('boolean').describe(
    "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  ),
  'timezone?': type('string').describe('Timezone of the venue'),
  type: type("'event' | 'venue' | 'attraction'").describe('Type of the entity'),
  'units?': 'string',
  'url?': type('string').describe('URL of a web site detail page of the entity'),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version of the entity. Version is to avoid updated an entity with an older version'),
})
  .describe('Venue')
  .configure({ ref: 'Venue' })

export type Venue = typeof VenueSchema.infer

export const EventSchema = type({
  'active?': type('boolean').describe(
    "Indicate if the entity is active, inactive entity won't appear in Discovery API",
  ),
  'additionalInfos?': type({ '[string]': 'string' }).describe(
    'Additional informations of the entity - multi-lingual fields',
  ),
  'attractions?': type(AttractionSchema)
    .array()
    .describe('Ordered Attraction related to the event'),
  'classifications?': type(ClassificationSchema).array().describe("Event's classifications"),
  'dates?': EventDatesSchema,
  'descriptions?': type({ '[string]': 'string' }).describe(
    'Descriptions of the entity - multi-lingual fields',
  ),
  'discoverable?': type('boolean').describe('True if the entity is dicoverable in discovery API'),
  'distance?': 'number',
  'images?': type(ImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Images of the entity'),
  'infos?': type({ '[string]': 'string' }).describe(
    'Any information related to the event - multi-lingual fields',
  ),
  'location?': LocationSchema,
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
  'place?': PlaceSchema,
  'pleaseNotes?': type({ '[string]': 'string' }).describe(
    'Any notes related to the event - multi-lingual fields',
  ),
  'priceRanges?': type(PriceRangeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Price ranges of this event'),
  'promoter?': PromoterSchema,
  'publicVisibility?': PublicVisibilitySchema,
  'references?': type({ '[string]': 'string' }).describe(
    'References of this entity in an other system. Reference is the exact same entity',
  ),
  'relationships?': type(RelationshipSchema)
    .array()
    .describe('Relationships on the entity, like if the entity is a duplicate of another one'),
  'sales?': EventSalesDatesSchema,
  'source?': SourceSchema,
  'test?': type('boolean').describe(
    "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  ),
  type: type("'event' | 'venue' | 'attraction'").describe('Type of the entity'),
  'units?': 'string',
  'url?': type('string').describe('URL of a web site detail page of the entity'),
  'venue?': VenueSchema,
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version of the entity. Version is to avoid updated an entity with an older version'),
})
  .describe('Event')
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const EventExtensionsSchema = type({})
  .describe("All Event's extensions")
  .configure({ ref: 'EventExtensions' })

export type EventExtensions = typeof EventExtensionsSchema.infer

export const ExtensionSchema = type({}).configure({ ref: 'Extension' })

export type Extension = typeof ExtensionSchema.infer

export const ExtensionDataSchema = type({
  data: type({}).describe('The actual information to add to the entity'),
  'relatedEntityId?': type('string').describe(
    'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
  ),
  'relatedEntitySource?': SourceSchema,
  relatedEntityType: type("'event' | 'venue' | 'attraction'").describe(
    'The type of the entity to add this extensions to',
  ),
  source: type('string').describe('Source of the extension, where it came from'),
  type: type('string').describe('The type of the extension. This represent the data sent'),
  'versionNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Version of the extensions. Version is to prevent to override an extension with an older one',
    ),
})
  .describe('This class defines an extenstion data on the Publish API')
  .configure({ ref: 'ExtensionData' })

export type ExtensionData = typeof ExtensionDataSchema.infer

export const GeometrySchema = type({ 'location?': LocationSchema }).configure({ ref: 'Geometry' })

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
}).configure({ ref: 'GeocodeExtension' })

export type GeocodeExtension = typeof GeocodeExtensionSchema.infer

export const GeolocationVenueExtensionsSchema = type({})
  .describe("Venue's geocode extension")
  .configure({ ref: 'GeolocationVenueExtensions' })

export type GeolocationVenueExtensions = typeof GeolocationVenueExtensionsSchema.infer

export const HostExtensionSchema = type({})
  .describe("Venue's Host extension")
  .configure({ ref: 'HostExtension' })

export type HostExtension = typeof HostExtensionSchema.infer

export const IngestionResultSchema = type({
  'id?': type('string').describe('Id of the entity ingested in the discovery api'),
  'ignoredProperties?': type({ '[string]': type({}) }).describe(
    'List properties that are ignored in the validation',
  ),
  'invalidProperties?': type({ '[string]': type({}) }).describe('List of invalid properties'),
  'invalidValues?': type({ '[string]': type({}) }).describe('List of invalid values'),
  'missingProperties?': type({ '[string]': type({}) }).describe(
    'List of properties that should be present in your entity to ease its dicovery',
  ),
  status: type("'Error' | 'SuccessWarning' | 'Success'").describe('Status of the result'),
  'unknownProperties?': type({ '[string]': type({}) }).describe(
    'List of unknown properties that will be dropped',
  ),
})
  .describe('This class defines the IngestionResult on the Publish API')
  .configure({ ref: 'IngestionResult' })

export type IngestionResult = typeof IngestionResultSchema.infer

export const RegionRestrictionsSchema = type({
  'allowed?': type('string[]').describe('Restrictions based on regions'),
})
  .describe('This class defines an entitlement data on the Publish API')
  .configure({ ref: 'RegionRestrictions' })

export type RegionRestrictions = typeof RegionRestrictionsSchema.infer

export const LicensingInformationSchema = type({
  license: type('string').describe('License name'),
  'regionRestriction?': RegionRestrictionsSchema,
})
  .describe('This class defines an entitlement data on the Publish API')
  .configure({ ref: 'LicensingInformation' })

export type LicensingInformation = typeof LicensingInformationSchema.infer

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
}).configure({ ref: 'Locale' })

export type Locale = typeof LocaleSchema.infer

export const ParkingSchema = type({
  'names?': type({ '[string]': 'string' }).describe('Names of the entity - multi-lingual fields'),
  'url?': type('string').describe('Url to the web page of the parking'),
})
  .describe('Parking')
  .configure({ ref: 'Parking' })

export type Parking = typeof ParkingSchema.infer

export const TatExtensionSchema = type({})
  .describe('The Attraction Tool (TAT) extension')
  .configure({ ref: 'TatExtension' })

export type TatExtension = typeof TatExtensionSchema.infer

export const TicketmasterAttractionExtensionsSchema = type({})
  .describe("Attraction's extension (ticketmaster source)")
  .configure({ ref: 'TicketmasterAttractionExtensions' })

export type TicketmasterAttractionExtensions = typeof TicketmasterAttractionExtensionsSchema.infer

export const TicketmasterEventExtensionsSchema = type({})
  .describe("Event's extension (ticketmaster source)")
  .configure({ ref: 'TicketmasterEventExtensions' })

export type TicketmasterEventExtensions = typeof TicketmasterEventExtensionsSchema.infer

export const TicketmasterVenueExtensionsSchema = type({})
  .describe("Venue's extension (ticketmaster source)")
  .configure({ ref: 'TicketmasterVenueExtensions' })

export type TicketmasterVenueExtensions = typeof TicketmasterVenueExtensionsSchema.infer

export const VenueExtensionsSchema = type({})
  .describe("All Venue's extensions")
  .configure({ ref: 'VenueExtensions' })

export type VenueExtensions = typeof VenueExtensionsSchema.infer

export const VideoSchema = type({
  'embedUrl?': type('string').describe('The url of the embeded video'),
  licensingInformation: LicensingInformationSchema,
  source: SourceSchema,
  url: type('string').describe('The url of the video'),
})
  .describe('This class defines an entitlement data on the Publish API')
  .configure({ ref: 'Video' })

export type Video = typeof VideoSchema.infer

export const AugmentationDataRequestBody = {
  content: { 'application/json': { schema: resolver(AugmentationDataSchema) } },
  description: 'Patch to apply',
  required: true,
}
export const VideoRequestBody = {
  content: { 'application/json': { schema: resolver(VideoSchema) } },
  description: 'Video data',
  required: true,
}
