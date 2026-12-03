import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessDatesSchema = v.pipe(
  v.object({
    endApproximate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean flag to indicate whether or not the access end date is approximated'),
      v.metadata({ examples: ['yyyy-MM-ddThh-mm-ssZ'] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Event's end access time"),
        v.metadata({ examples: ['yyyy-MM-ddThh-mm-ssZ'] }),
      ),
    ),
    startApproximate: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean flag to indicate whether or not the access start date is approximated',
      ),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Event's start access time"),
        v.metadata({ examples: ['yyyy-MM-ddThh-mm-ssZ'] }),
      ),
    ),
  }),
  v.description("Event's Access Date"),
)

export type AccessDates = v.InferOutput<typeof AccessDatesSchema>

export const AccessibilitySchema = v.pipe(
  v.partial(v.object({ info: v.pipe(v.string(), v.description("Accessibility's information")) })),
  v.description('Additional information for people who experience disabilities'),
)

export type Accessibility = v.InferOutput<typeof AccessibilitySchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      line1: v.pipe(v.string(), v.description('Address first line')),
      line2: v.pipe(v.string(), v.description('Address second line')),
      line3: v.pipe(v.string(), v.description('Address third line')),
    }),
  ),
  v.description('Address'),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AreaSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('Name of the entity')) })),
  v.description('Area'),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const LevelSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description("The ID of the classification's level")),
    name: v.pipe(v.string(), v.description("The Name of the classification's level")),
  }),
)

export type Level = v.InferOutput<typeof LevelSchema>

export const SegmentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description("The ID of the classification's level")),
      name: v.pipe(v.string(), v.description("The Name of the classification's level")),
    }),
  ),
  v.description('Segment'),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const ClassificationSchema = v.pipe(
  v.object({
    genre: v.optional(LevelSchema),
    primary: v.pipe(
      v.optional(v.boolean(), false),
      v.description("True if this is the entity's primary classification"),
    ),
    segment: v.optional(SegmentSchema),
    subGenre: v.optional(LevelSchema),
    subType: v.optional(LevelSchema),
    type: v.optional(LevelSchema),
  }),
  v.description('Classification'),
)

export type Classification = v.InferOutput<typeof ClassificationSchema>

export const ExternalLinkSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'An external link id is the unique identifier of a resource on a different domain or api',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description('An external link url is a url that goes to a different domain or api'),
      ),
    }),
  ),
  v.description('ExternalLink'),
)

export type ExternalLink = v.InferOutput<typeof ExternalLinkSchema>

export const ImageSchema = v.pipe(
  v.object({
    attribution: v.optional(v.pipe(v.string(), v.description('Attribution of the image'))),
    fallback: v.pipe(
      v.optional(v.boolean(), false),
      v.description("true if the image is not the event's image but a fallbak image"),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of the image'),
      ),
    ),
    ratio: v.optional(
      v.pipe(v.picklist(['16_9', '3_2', '4_3']), v.description('Aspect ratio of the image')),
    ),
    url: v.optional(v.pipe(v.string(), v.description('Public URL of the image'))),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of the image'),
      ),
    ),
  }),
  v.description('Image'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const AttractionSchema = v.pipe(
  v.object({
    additionalInfo: v.optional(
      v.pipe(v.string(), v.description('Additional information of the entity')),
    ),
    classifications: v.optional(
      v.pipe(v.array(ClassificationSchema), v.description("Attraction's classifications")),
    ),
    description: v.optional(v.pipe(v.string(), v.description("Description's of the entity"))),
    externalLinks: v.optional(
      v.pipe(
        v.record(v.string(), v.array(ExternalLinkSchema)),
        v.description('List of external links'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique id of the entity in the discovery API')),
    images: v.optional(
      v.pipe(
        v.pipe(
          v.array(ImageSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Images of the entity'),
      ),
    ),
    locale: v.optional(
      v.pipe(v.string(), v.description('Locale in which the content is returned')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the entity'))),
    test: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      ),
    ),
    type: v.pipe(v.picklist(['event', 'venue', 'attraction']), v.description('Type of the entity')),
    upcomingEvents: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('number of upcoming events'),
      ),
    ),
    url: v.optional(
      v.pipe(v.string(), v.description('URL of a web site detail page of the entity')),
    ),
  }),
  v.description('Attraction'),
)

export type Attraction = v.InferOutput<typeof AttractionSchema>

export const AttractionExtensionsSchema = v.pipe(
  v.object({}),
  v.description("All Attraction's extensions"),
)

export type AttractionExtensions = v.InferOutput<typeof AttractionExtensionsSchema>

export const AttributionSchema = v.pipe(
  v.partial(
    v.object({
      licenceName: v.pipe(v.string(), v.description('LicenceName')),
      licenceUrl: v.pipe(v.string(), v.description('LicenceUrl')),
      sourceName: v.pipe(v.string(), v.description('SourceName')),
      sourceUrl: v.pipe(v.string(), v.description('SourceUrl')),
    }),
  ),
  v.description('Attribution'),
)

export type Attribution = v.InferOutput<typeof AttributionSchema>

export const AttributionsSchema = v.pipe(
  v.partial(
    v.object({
      description: AttributionSchema,
      descriptions: v.pipe(
        v.record(v.string(), AttributionSchema),
        v.description('Attribution descriptions - multi-lingual fields'),
      ),
    }),
  ),
  v.description('Attributions'),
)

export type Attributions = v.InferOutput<typeof AttributionsSchema>

export const DateTimeZoneSchema = v.object({
  fixed: v.optional(v.boolean(), false),
  id: v.optional(v.string()),
})

export type DateTimeZone = v.InferOutput<typeof DateTimeZoneSchema>

export const ChronologySchema = v.partial(v.object({ zone: DateTimeZoneSchema }))

export type Chronology = v.InferOutput<typeof ChronologySchema>

export const CitySchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('Name of the entity')) })),
  v.description('City'),
)

export type City = v.InferOutput<typeof CitySchema>

export const CountrySchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(v.string(), v.description('Country code (ISO 3166)')),
      name: v.pipe(v.string(), v.description('Name of the entity')),
    }),
  ),
  v.description('Country'),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const DurationFieldTypeSchema = v.partial(v.object({ name: v.string() }))

export type DurationFieldType = v.InferOutput<typeof DurationFieldTypeSchema>

export const DurationFieldSchema = v.object({
  name: v.optional(v.string()),
  precise: v.optional(v.boolean(), false),
  supported: v.optional(v.boolean(), false),
  type: v.optional(DurationFieldTypeSchema),
  unitMillis: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type DurationField = v.InferOutput<typeof DurationFieldSchema>

export const DateTimeFieldTypeSchema = v.partial(
  v.object({
    durationType: DurationFieldTypeSchema,
    name: v.string(),
    rangeDurationType: DurationFieldTypeSchema,
  }),
)

export type DateTimeFieldType = v.InferOutput<typeof DateTimeFieldTypeSchema>

export const DateTimeFieldSchema = v.object({
  durationField: v.optional(DurationFieldSchema),
  leapDurationField: v.optional(DurationFieldSchema),
  lenient: v.optional(v.boolean(), false),
  maximumValue: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  minimumValue: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  name: v.optional(v.string()),
  rangeDurationField: v.optional(DurationFieldSchema),
  supported: v.optional(v.boolean(), false),
  type: v.optional(DateTimeFieldTypeSchema),
})

export type DateTimeField = v.InferOutput<typeof DateTimeFieldSchema>

export const DisplaySettingExtensionSchema = v.pipe(
  v.object({
    softLanding: v.pipe(
      v.optional(v.boolean(), false),
      v.description("True the landing is Soft otherwise it's Comingled"),
    ),
  }),
  v.description("Event's display settings extension"),
)

export type DisplaySettingExtension = v.InferOutput<typeof DisplaySettingExtensionSchema>

export const DmaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("DMS's id"),
      ),
    }),
  ),
  v.description('DMA (Designated Market Area)'),
)

export type Dma = v.InferOutput<typeof DmaSchema>

export const LocalTimeSchema = v.partial(
  v.object({
    chronology: ChronologySchema,
    fieldTypes: v.array(DateTimeFieldTypeSchema),
    fields: v.array(DateTimeFieldSchema),
    hourOfDay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    millisOfDay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    millisOfSecond: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    minuteOfHour: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    secondOfMinute: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    values: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type LocalTime = v.InferOutput<typeof LocalTimeSchema>

export const EndDatesSchema = v.pipe(
  v.object({
    approximate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean flag to indicate whether or not the end date is approximated'),
    ),
    dateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The event end date time'),
        v.metadata({ examples: ['yyyy-MM-ddThh-mm-ssZ'] }),
      ),
    ),
    localDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The event end date in local date'),
        v.metadata({ examples: ['yyyy-MM-dd'] }),
      ),
    ),
    localTime: v.optional(LocalTimeSchema),
    noSpecificTime: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean flag to indicate whether or not the event end time has no specific time',
      ),
    ),
  }),
  v.description("Event's End Dates"),
)

export type EndDates = v.InferOutput<typeof EndDatesSchema>

export const EntityChangesSchema = v.object({
  changes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  newlyCreated: v.optional(v.boolean(), false),
})

export type EntityChanges = v.InferOutput<typeof EntityChangesSchema>

export const StartDatesSchema = v.pipe(
  v.object({
    dateTBA: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean flag to indicate whether or not the start date is TBA'),
    ),
    dateTBD: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean flag to indicate whether or not the start date is TBD'),
    ),
    dateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The event start datetime'),
        v.metadata({ examples: ['yyyy-MM-ddThh:mm:ssZ'] }),
      ),
    ),
    localDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The event start date in local date'),
        v.metadata({ examples: ['yyyy-MM-dd'] }),
      ),
    ),
    localTime: v.optional(LocalTimeSchema),
    noSpecificTime: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean flag to indicate whether or not the event start time has no specific time',
      ),
    ),
    timeTBA: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean flag to indicate whether or not the start time is TBA'),
    ),
  }),
  v.description("Event's Start Dates"),
)

export type StartDates = v.InferOutput<typeof StartDatesSchema>

export const EventStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist(['onsale', 'offsale', 'canceled', 'postponed', 'rescheduled']),
        v.description("The event's status code"),
      ),
    }),
  ),
  v.description("Event's Status"),
)

export type EventStatus = v.InferOutput<typeof EventStatusSchema>

export const EventDatesSchema = v.pipe(
  v.object({
    access: v.optional(AccessDatesSchema),
    end: v.optional(EndDatesSchema),
    spanMultipleDays: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Flag indicating if date spans of multiple days'),
    ),
    start: v.optional(StartDatesSchema),
    status: v.optional(EventStatusSchema),
    timezone: v.optional(v.pipe(v.string(), v.description("Event's timezone"))),
  }),
  v.description("Event's Dates"),
)

export type EventDates = v.InferOutput<typeof EventDatesSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(v.number(), v.description('Latitude')),
      longitude: v.pipe(v.number(), v.description('Longitude')),
    }),
  ),
  v.description('Location'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const OutletSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description("Outlet's type")),
      url: v.pipe(v.string(), v.description("Outlet's url")),
    }),
  ),
  v.description('A selling point for tickets.'),
)

export type Outlet = v.InferOutput<typeof OutletSchema>

export const StateSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the entity')),
      stateCode: v.pipe(v.string(), v.description('State code')),
    }),
  ),
  v.description('State'),
)

export type State = v.InferOutput<typeof StateSchema>

export const PlaceSchema = v.pipe(
  v.partial(
    v.object({
      address: AddressSchema,
      area: AreaSchema,
      city: CitySchema,
      country: CountrySchema,
      location: LocationSchema,
      name: v.pipe(v.string(), v.description('Name of the entity')),
      postalCode: v.pipe(v.string(), v.description('Postal code / zipcode of the place')),
      state: StateSchema,
    }),
  ),
  v.description('Place'),
)

export type Place = v.InferOutput<typeof PlaceSchema>

export const PriceRangeSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(v.string(), v.description('Currency')),
      max: v.pipe(v.number(), v.description('Maximum price')),
      min: v.pipe(v.number(), v.description('Minimum price')),
      type: v.pipe(v.literal('standard'), v.description('Type of price')),
    }),
  ),
  v.description('PriceRange'),
)

export type PriceRange = v.InferOutput<typeof PriceRangeSchema>

export const ProductSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description("Product's primary id")),
      name: v.pipe(v.string(), v.description('Name of the entity')),
      type: v.pipe(v.string(), v.description("Product's type")),
      url: v.pipe(v.string(), v.description("Product's url")),
    }),
  ),
  v.description('Product'),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const PromoterSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the promoter')),
      id: v.pipe(v.string(), v.description('Id of the promoter')),
      name: v.pipe(v.string(), v.description('Name of the promoter')),
    }),
  ),
  v.description('Promoter'),
)

export type Promoter = v.InferOutput<typeof PromoterSchema>

export const PresaleSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the presame')),
      endDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Presale's end dates. The date and time when the presale will end"),
      ),
      name: v.pipe(v.string(), v.description('Name of the presale')),
      startDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Presale's start dates. The date and time when the presale will start"),
      ),
      url: v.pipe(v.string(), v.description('Presale link URL')),
    }),
  ),
  v.description("Event's Presale Info"),
)

export type Presale = v.InferOutput<typeof PresaleSchema>

export const PublicSaleDatesSchema = v.pipe(
  v.object({
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Public sale's end dates. The date and time when the public sale will end"),
      ),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "Public sale's start dates. The date and time when the public sale will start",
        ),
      ),
    ),
    startTBD: v.pipe(
      v.optional(v.boolean(), false),
      v.description("True if the public sale's date is to be determined"),
    ),
  }),
  v.description("Event's Public Onsales Dates"),
)

export type PublicSaleDates = v.InferOutput<typeof PublicSaleDatesSchema>

export const EventSalesDatesSchema = v.pipe(
  v.partial(
    v.object({
      presales: v.pipe(v.array(PresaleSchema), v.description('Presale information on this event')),
      public: PublicSaleDatesSchema,
    }),
  ),
  v.description("Event's Sales Dates"),
)

export type EventSalesDates = v.InferOutput<typeof EventSalesDatesSchema>

export const SeatMapSchema = v.pipe(
  v.partial(v.object({ staticUrl: v.pipe(v.string(), v.description('Static Seatmap Url')) })),
  v.description('Seatmap'),
)

export type SeatMap = v.InferOutput<typeof SeatMapSchema>

export const EventSchema = v.pipe(
  v.object({
    accessibility: v.optional(AccessibilitySchema),
    additionalInfo: v.optional(
      v.pipe(v.string(), v.description('Additional information of the entity')),
    ),
    classifications: v.optional(
      v.pipe(v.array(ClassificationSchema), v.description("Event's classifications")),
    ),
    dates: v.optional(EventDatesSchema),
    description: v.optional(v.pipe(v.string(), v.description("Description's of the entity"))),
    distance: v.optional(v.number()),
    externalLinks: v.optional(
      v.pipe(
        v.record(v.string(), v.array(ExternalLinkSchema)),
        v.description('List of external links'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique id of the entity in the discovery API')),
    images: v.optional(
      v.pipe(
        v.pipe(
          v.array(ImageSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Images of the entity'),
      ),
    ),
    info: v.optional(v.pipe(v.string(), v.description('Any information related to the event'))),
    locale: v.optional(
      v.pipe(v.string(), v.description('Locale in which the content is returned')),
    ),
    location: v.optional(LocationSchema),
    name: v.optional(v.pipe(v.string(), v.description('Name of the entity'))),
    outlets: v.optional(
      v.pipe(v.array(OutletSchema), v.description('Related outlets informations')),
    ),
    place: v.optional(PlaceSchema),
    pleaseNote: v.optional(v.pipe(v.string(), v.description('Any notes related to the event'))),
    priceRanges: v.optional(
      v.pipe(
        v.pipe(
          v.array(PriceRangeSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Price ranges of this event'),
      ),
    ),
    products: v.optional(
      v.pipe(v.array(ProductSchema), v.description('Related products informations')),
    ),
    promoter: v.optional(PromoterSchema),
    promoters: v.optional(v.pipe(v.array(PromoterSchema), v.description("Event's promoters"))),
    sales: v.optional(EventSalesDatesSchema),
    seatmap: v.optional(SeatMapSchema),
    test: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      ),
    ),
    type: v.pipe(v.picklist(['event', 'venue', 'attraction']), v.description('Type of the entity')),
    units: v.optional(v.string()),
    url: v.optional(
      v.pipe(v.string(), v.description('URL of a web site detail page of the entity')),
    ),
  }),
  v.description('Event'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventExtensionsSchema = v.pipe(v.object({}), v.description("All Event's extensions"))

export type EventExtensions = v.InferOutput<typeof EventExtensionsSchema>

export const EventImagesSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique id of the entity in the discovery API')),
    images: v.optional(
      v.pipe(
        v.pipe(
          v.array(ImageSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Images of the entity'),
      ),
    ),
    type: v.pipe(v.literal('event'), v.description('Type of the entity')),
  }),
  v.description('This class defines an Event with only images view on the Discovery API'),
)

export type EventImages = v.InferOutput<typeof EventImagesSchema>

export const ExtensionSchema = v.object({})

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const GenreSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description("The ID of the classification's level")),
      name: v.pipe(v.string(), v.description("The Name of the classification's level")),
    }),
  ),
  v.description('Secondary Genre'),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const GeometrySchema = v.partial(v.object({ location: LocationSchema }))

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const GeocodeExtensionSchema = v.partial(
  v.object({
    city: v.string(),
    country: v.string(),
    county: v.string(),
    formattedAddress: v.string(),
    geometry: GeometrySchema,
    postalCode: v.string(),
    route: v.string(),
    state: v.string(),
    streetNumber: v.string(),
  }),
)

export type GeocodeExtension = v.InferOutput<typeof GeocodeExtensionSchema>

export const GeolocationVenueExtensionsSchema = v.pipe(
  v.partial(v.object({ geocode: GeocodeExtensionSchema })),
  v.description("Venue's geocode extension"),
)

export type GeolocationVenueExtensions = v.InferOutput<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = v.pipe(v.object({}), v.description("Event's Host extension"))

export type HostExtension = v.InferOutput<typeof HostExtensionSchema>

export const LocaleSchema = v.partial(
  v.object({
    country: v.string(),
    displayCountry: v.string(),
    displayLanguage: v.string(),
    displayName: v.string(),
    displayScript: v.string(),
    displayVariant: v.string(),
    extensionKeys: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    iso3Country: v.string(),
    iso3Language: v.string(),
    language: v.string(),
    script: v.string(),
    unicodeLocaleAttributes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    unicodeLocaleKeys: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    variant: v.string(),
  }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const MarketSchema = v.pipe(
  v.partial(v.object({ id: v.pipe(v.string(), v.description("Market's id")) })),
  v.description('Market'),
)

export type Market = v.InferOutput<typeof MarketSchema>

export const ParkingSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the entity')),
      url: v.pipe(v.string(), v.description('Url to the web page of the parking')),
    }),
  ),
  v.description('Parking'),
)

export type Parking = v.InferOutput<typeof ParkingSchema>

export const PublicVisibilitySchema = v.pipe(
  v.object({}),
  v.description('The class defines the public visibility period on the Discovery/Publish API.'),
)

export type PublicVisibility = v.InferOutput<typeof PublicVisibilitySchema>

export const RelationshipSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the related entity')),
      references: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'References of this relationship in another system. Reference is the exact same entity',
        ),
        v.metadata({ examples: ['sourceName: id'] }),
      ),
      source: v.pipe(v.string(), v.description('The source name of the related entity')),
      type: v.pipe(v.literal('duplicate'), v.description('The type of the relationship')),
    }),
  ),
  v.description('Relationship'),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const TwitterSchema = v.pipe(
  v.partial(
    v.object({
      handle: v.pipe(
        v.literal('@a Twitter handle'),
        v.description('Twitter handle'),
        v.metadata({ examples: ['@a Twitter handle exampe'] }),
      ),
      hashtags: v.pipe(
        v.array(v.string()),
        v.description('Twitter hashtags'),
        v.metadata({ examples: ['#hashtag example #hashtag another example'] }),
      ),
    }),
  ),
  v.description('Twitter data'),
)

export type Twitter = v.InferOutput<typeof TwitterSchema>

export const SocialSchema = v.pipe(
  v.partial(v.object({ twitter: TwitterSchema })),
  v.description('Social networks data'),
)

export type Social = v.InferOutput<typeof SocialSchema>

export const SourceSchema = v.pipe(v.object({}), v.description('Source'))

export type Source = v.InferOutput<typeof SourceSchema>

export const TatExtensionSchema = v.pipe(
  v.object({}),
  v.description('The Attraction Tool (TAT) extension'),
)

export type TatExtension = v.InferOutput<typeof TatExtensionSchema>

export const TicketmasterAttractionExtensionsSchema = v.pipe(
  v.object({}),
  v.description("Attraction's extension (ticketmaster source)"),
)

export type TicketmasterAttractionExtensions = v.InferOutput<
  typeof TicketmasterAttractionExtensionsSchema
>

export const TicketmasterEventExtensionsSchema = v.pipe(
  v.partial(v.object({ displaySettings: DisplaySettingExtensionSchema })),
  v.description("Event's extension (ticketmaster source)"),
)

export type TicketmasterEventExtensions = v.InferOutput<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = v.pipe(
  v.object({}),
  v.description("Venue's extension (ticketmaster source)"),
)

export type TicketmasterVenueExtensions = v.InferOutput<typeof TicketmasterVenueExtensionsSchema>

export const VenueBoxOfficeInfoSchema = v.pipe(
  v.partial(
    v.object({
      acceptedPaymentDetail: v.pipe(
        v.string(),
        v.description('Venue box office accepted payment details'),
      ),
      openHoursDetail: v.pipe(v.string(), v.description('Venue box office opening hours')),
      phoneNumberDetail: v.pipe(v.string(), v.description('Venue box office phone number')),
      willCallDetail: v.pipe(v.string(), v.description('Venue box office will call details')),
    }),
  ),
  v.description('Venue box office information'),
)

export type VenueBoxOfficeInfo = v.InferOutput<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = v.pipe(
  v.partial(
    v.object({
      childRule: v.pipe(v.string(), v.description('Venue children rule')),
      generalRule: v.pipe(v.string(), v.description('Venue general rules')),
    }),
  ),
  v.description('Venue general information'),
)

export type VenueGeneralInfo = v.InferOutput<typeof VenueGeneralInfoSchema>

export const VenueSchema = v.pipe(
  v.object({
    accessibleSeatingDetail: v.optional(
      v.pipe(v.string(), v.description('Venue accessible seating detail')),
    ),
    additionalInfo: v.optional(
      v.pipe(v.string(), v.description('Additional information of the entity')),
    ),
    address: v.optional(AddressSchema),
    boxOfficeInfo: v.optional(VenueBoxOfficeInfoSchema),
    city: v.optional(CitySchema),
    country: v.optional(CountrySchema),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description('Default currency of ticket prices for events in this venue'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description("Description's of the entity"))),
    distance: v.optional(v.number()),
    dma: v.optional(
      v.pipe(
        v.array(DmaSchema),
        v.description('The list of associated DMAs (Designated Market Areas) of the venue'),
      ),
    ),
    externalLinks: v.optional(
      v.pipe(
        v.record(v.string(), v.array(ExternalLinkSchema)),
        v.description('List of external links'),
      ),
    ),
    generalInfo: v.optional(VenueGeneralInfoSchema),
    id: v.pipe(v.string(), v.description('Unique id of the entity in the discovery API')),
    images: v.optional(
      v.pipe(
        v.pipe(
          v.array(ImageSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Images of the entity'),
      ),
    ),
    locale: v.optional(
      v.pipe(v.string(), v.description('Locale in which the content is returned')),
    ),
    location: v.optional(LocationSchema),
    markets: v.optional(v.pipe(v.array(MarketSchema), v.description('Markets of the venue'))),
    name: v.optional(v.pipe(v.string(), v.description('Name of the entity'))),
    parkingDetail: v.optional(v.pipe(v.string(), v.description('Venue parking info'))),
    postalCode: v.optional(v.pipe(v.string(), v.description('Postal code / zipcode of the venue'))),
    social: v.optional(SocialSchema),
    state: v.optional(StateSchema),
    test: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      ),
    ),
    timezone: v.optional(v.pipe(v.string(), v.description('Timezone of the venue'))),
    type: v.pipe(v.picklist(['event', 'venue', 'attraction']), v.description('Type of the entity')),
    units: v.optional(v.string()),
    upcomingEvents: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('number of upcoming events'),
      ),
    ),
    url: v.optional(
      v.pipe(v.string(), v.description('URL of a web site detail page of the entity')),
    ),
  }),
  v.description('Venue'),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const VenueExtensionsSchema = v.pipe(
  v.partial(v.object({ geolocation: GeolocationVenueExtensionsSchema })),
  v.description("All Venue's extensions"),
)

export type VenueExtensions = v.InferOutput<typeof VenueExtensionsSchema>

export const getDiscoveryV2AttractionsHandler = defineHandler({
  query: v.object({
    sort: v.optional(
      v.pipe(v.string(), v.regex(/^(name|relevance),(asc|desc)$/)),
      'relevance,desc',
    ),
    classificationName: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
    ),
    classificationId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
    ),
    keyword: v.optional(v.string(), ''),
    id: v.optional(v.string(), ''),
    source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
    includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
    page: v.optional(v.string(), '0'),
    size: v.optional(v.string(), '20'),
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2AttractionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2ClassificationsHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.pipe(v.string(), v.regex(/^name,asc|name,desc$/)), 'name,asc'),
    keyword: v.optional(v.string(), ''),
    id: v.optional(v.string(), ''),
    source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
    includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
    page: v.optional(v.string(), '0'),
    size: v.optional(v.string(), '20'),
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2ClassificationsGenresIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2ClassificationsSegmentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2ClassificationsSubgenresIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2ClassificationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2EventsHandler = defineHandler({
  query: v.object({
    sort: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
        ),
      ),
      'relevance,desc',
    ),
    startDateTime: v.optional(v.string(), ''),
    endDateTime: v.optional(v.string(), ''),
    onsaleStartDateTime: v.optional(v.string(), ''),
    onsaleOnStartDate: v.optional(v.string(), ''),
    onsaleOnAfterStartDate: v.optional(v.string(), ''),
    onsaleEndDateTime: v.optional(v.string(), ''),
    city: v.optional(v.string(), ''),
    countryCode: v.optional(v.string(), ''),
    stateCode: v.optional(v.string(), ''),
    postalCode: v.optional(v.string(), ''),
    venueId: v.optional(v.string(), ''),
    attractionId: v.optional(v.string(), ''),
    segmentId: v.optional(v.string(), ''),
    segmentName: v.optional(v.string(), ''),
    classificationName: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
    ),
    classificationId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
    ),
    marketId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
    promoterId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
    dmaId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
    includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
    includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
    clientVisibility: v.optional(v.string(), ''),
    latlong: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
      ),
      '',
    ),
    radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50'),
    unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
    geoPoint: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
      ),
      '',
    ),
    keyword: v.optional(v.string(), ''),
    id: v.optional(v.string(), ''),
    source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
    includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
    page: v.optional(v.string(), '0'),
    size: v.optional(v.string(), '20'),
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2EventsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2EventsIdImagesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2SuggestHandler = defineHandler({
  query: v.object({
    keyword: v.optional(v.string(), ''),
    source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
    latlong: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
      ),
      '',
    ),
    radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '100'),
    unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
    size: v.optional(v.string(), '5'),
    includeFuzzy: v.optional(v.picklist(['yes', ' no'])),
    clientVisibility: v.optional(v.string(), ''),
    countryCode: v.optional(v.string(), ''),
    includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
    includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
    segmentId: v.optional(v.string(), ''),
    geoPoint: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
      ),
      '',
    ),
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2VenuesHandler = defineHandler({
  query: v.object({
    sort: v.optional(
      v.pipe(v.string(), v.regex(/^(name|relevance|distance),(asc|desc)$/)),
      'relevance,desc',
    ),
    stateCode: v.optional(v.string(), ''),
    countryCode: v.optional(v.string(), ''),
    latlong: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
      ),
      '',
    ),
    radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50'),
    unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
    geoPoint: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
      ),
      '',
    ),
    keyword: v.optional(v.string(), ''),
    id: v.optional(v.string(), ''),
    source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
    includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
    page: v.optional(v.string(), '0'),
    size: v.optional(v.string(), '20'),
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
  }),
})

export const getDiscoveryV2VenuesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    locale: v.optional(v.string(), 'en'),
    includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
  }),
})
