import * as v from 'valibot'

export const AccessDatesSchema = v.pipe(
  v.pipe(
    v.object({
      endApproximate: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Boolean flag to indicate whether or not the access end date is approximated',
        ),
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
  ),
  v.metadata({ ref: 'AccessDates' }),
)

export type AccessDates = v.InferOutput<typeof AccessDatesSchema>

export const AccessibilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ info: v.pipe(v.string(), v.description("Accessibility's information")) })),
    v.description('Additional information for people who experience disabilities'),
  ),
  v.metadata({ ref: 'Accessibility' }),
)

export type Accessibility = v.InferOutput<typeof AccessibilitySchema>

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        line1: v.pipe(v.string(), v.description('Address first line')),
        line2: v.pipe(v.string(), v.description('Address second line')),
        line3: v.pipe(v.string(), v.description('Address third line')),
      }),
    ),
    v.description('Address'),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AreaSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ name: v.pipe(v.string(), v.description('Name of the entity')) })),
    v.description('Area'),
  ),
  v.metadata({ ref: 'Area' }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const LevelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description("The ID of the classification's level")),
      name: v.pipe(v.string(), v.description("The Name of the classification's level")),
    }),
  ),
  v.metadata({ ref: 'Level' }),
)

export type Level = v.InferOutput<typeof LevelSchema>

export const SegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description("The ID of the classification's level")),
        name: v.pipe(v.string(), v.description("The Name of the classification's level")),
      }),
    ),
    v.description('Segment'),
  ),
  v.metadata({ ref: 'Segment' }),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const ClassificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Classification' }),
)

export type Classification = v.InferOutput<typeof ClassificationSchema>

export const ExternalLinkSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExternalLink' }),
)

export type ExternalLink = v.InferOutput<typeof ExternalLinkSchema>

export const ImageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const AttractionSchema = v.pipe(
  v.pipe(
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
      type: v.pipe(
        v.picklist(['event', 'venue', 'attraction']),
        v.description('Type of the entity'),
      ),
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
  ),
  v.metadata({ ref: 'Attraction' }),
)

export type Attraction = v.InferOutput<typeof AttractionSchema>

export const AttractionExtensionsSchema = v.pipe(
  v.pipe(v.object({}), v.description("All Attraction's extensions")),
  v.metadata({ ref: 'AttractionExtensions' }),
)

export type AttractionExtensions = v.InferOutput<typeof AttractionExtensionsSchema>

export const AttributionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        licenceName: v.pipe(v.string(), v.description('LicenceName')),
        licenceUrl: v.pipe(v.string(), v.description('LicenceUrl')),
        sourceName: v.pipe(v.string(), v.description('SourceName')),
        sourceUrl: v.pipe(v.string(), v.description('SourceUrl')),
      }),
    ),
    v.description('Attribution'),
  ),
  v.metadata({ ref: 'Attribution' }),
)

export type Attribution = v.InferOutput<typeof AttributionSchema>

export const AttributionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Attributions' }),
)

export type Attributions = v.InferOutput<typeof AttributionsSchema>

export const DateTimeZoneSchema = v.pipe(
  v.object({ fixed: v.optional(v.boolean(), false), id: v.optional(v.string()) }),
  v.metadata({ ref: 'DateTimeZone' }),
)

export type DateTimeZone = v.InferOutput<typeof DateTimeZoneSchema>

export const ChronologySchema = v.pipe(
  v.partial(v.object({ zone: DateTimeZoneSchema })),
  v.metadata({ ref: 'Chronology' }),
)

export type Chronology = v.InferOutput<typeof ChronologySchema>

export const CitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ name: v.pipe(v.string(), v.description('Name of the entity')) })),
    v.description('City'),
  ),
  v.metadata({ ref: 'City' }),
)

export type City = v.InferOutput<typeof CitySchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        countryCode: v.pipe(v.string(), v.description('Country code (ISO 3166)')),
        name: v.pipe(v.string(), v.description('Name of the entity')),
      }),
    ),
    v.description('Country'),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const DurationFieldTypeSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.metadata({ ref: 'DurationFieldType' }),
)

export type DurationFieldType = v.InferOutput<typeof DurationFieldTypeSchema>

export const DurationFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DurationField' }),
)

export type DurationField = v.InferOutput<typeof DurationFieldSchema>

export const DateTimeFieldTypeSchema = v.pipe(
  v.partial(
    v.object({
      durationType: DurationFieldTypeSchema,
      name: v.string(),
      rangeDurationType: DurationFieldTypeSchema,
    }),
  ),
  v.metadata({ ref: 'DateTimeFieldType' }),
)

export type DateTimeFieldType = v.InferOutput<typeof DateTimeFieldTypeSchema>

export const DateTimeFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DateTimeField' }),
)

export type DateTimeField = v.InferOutput<typeof DateTimeFieldSchema>

export const DisplaySettingExtensionSchema = v.pipe(
  v.pipe(
    v.object({
      softLanding: v.pipe(
        v.optional(v.boolean(), false),
        v.description("True the landing is Soft otherwise it's Comingled"),
      ),
    }),
    v.description("Event's display settings extension"),
  ),
  v.metadata({ ref: 'DisplaySettingExtension' }),
)

export type DisplaySettingExtension = v.InferOutput<typeof DisplaySettingExtensionSchema>

export const DmaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description("DMS's id"),
        ),
      }),
    ),
    v.description('DMA (Designated Market Area)'),
  ),
  v.metadata({ ref: 'Dma' }),
)

export type Dma = v.InferOutput<typeof DmaSchema>

export const LocalTimeSchema = v.pipe(
  v.partial(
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
      minuteOfHour: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'LocalTime' }),
)

export type LocalTime = v.InferOutput<typeof LocalTimeSchema>

export const EndDatesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EndDates' }),
)

export type EndDates = v.InferOutput<typeof EndDatesSchema>

export const EntityChangesSchema = v.pipe(
  v.object({
    changes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    newlyCreated: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'EntityChanges' }),
)

export type EntityChanges = v.InferOutput<typeof EntityChangesSchema>

export const StartDatesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StartDates' }),
)

export type StartDates = v.InferOutput<typeof StartDatesSchema>

export const EventStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.picklist(['onsale', 'offsale', 'canceled', 'postponed', 'rescheduled']),
          v.description("The event's status code"),
        ),
      }),
    ),
    v.description("Event's Status"),
  ),
  v.metadata({ ref: 'EventStatus' }),
)

export type EventStatus = v.InferOutput<typeof EventStatusSchema>

export const EventDatesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EventDates' }),
)

export type EventDates = v.InferOutput<typeof EventDatesSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latitude: v.pipe(v.number(), v.description('Latitude')),
        longitude: v.pipe(v.number(), v.description('Longitude')),
      }),
    ),
    v.description('Location'),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const OutletSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(v.string(), v.description("Outlet's type")),
        url: v.pipe(v.string(), v.description("Outlet's url")),
      }),
    ),
    v.description('A selling point for tickets.'),
  ),
  v.metadata({ ref: 'Outlet' }),
)

export type Outlet = v.InferOutput<typeof OutletSchema>

export const StateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the entity')),
        stateCode: v.pipe(v.string(), v.description('State code')),
      }),
    ),
    v.description('State'),
  ),
  v.metadata({ ref: 'State' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const PlaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Place' }),
)

export type Place = v.InferOutput<typeof PlaceSchema>

export const PriceRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.pipe(v.string(), v.description('Currency')),
        max: v.pipe(v.number(), v.description('Maximum price')),
        min: v.pipe(v.number(), v.description('Minimum price')),
        type: v.pipe(v.literal('standard'), v.description('Type of price')),
      }),
    ),
    v.description('PriceRange'),
  ),
  v.metadata({ ref: 'PriceRange' }),
)

export type PriceRange = v.InferOutput<typeof PriceRangeSchema>

export const ProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description("Product's primary id")),
        name: v.pipe(v.string(), v.description('Name of the entity')),
        type: v.pipe(v.string(), v.description("Product's type")),
        url: v.pipe(v.string(), v.description("Product's url")),
      }),
    ),
    v.description('Product'),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const PromoterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the promoter')),
        id: v.pipe(v.string(), v.description('Id of the promoter')),
        name: v.pipe(v.string(), v.description('Name of the promoter')),
      }),
    ),
    v.description('Promoter'),
  ),
  v.metadata({ ref: 'Promoter' }),
)

export type Promoter = v.InferOutput<typeof PromoterSchema>

export const PresaleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Presale' }),
)

export type Presale = v.InferOutput<typeof PresaleSchema>

export const PublicSaleDatesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PublicSaleDates' }),
)

export type PublicSaleDates = v.InferOutput<typeof PublicSaleDatesSchema>

export const EventSalesDatesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        presales: v.pipe(
          v.array(PresaleSchema),
          v.description('Presale information on this event'),
        ),
        public: PublicSaleDatesSchema,
      }),
    ),
    v.description("Event's Sales Dates"),
  ),
  v.metadata({ ref: 'EventSalesDates' }),
)

export type EventSalesDates = v.InferOutput<typeof EventSalesDatesSchema>

export const SeatMapSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ staticUrl: v.pipe(v.string(), v.description('Static Seatmap Url')) })),
    v.description('Seatmap'),
  ),
  v.metadata({ ref: 'SeatMap' }),
)

export type SeatMap = v.InferOutput<typeof SeatMapSchema>

export const EventSchema = v.pipe(
  v.pipe(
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
      type: v.pipe(
        v.picklist(['event', 'venue', 'attraction']),
        v.description('Type of the entity'),
      ),
      units: v.optional(v.string()),
      url: v.optional(
        v.pipe(v.string(), v.description('URL of a web site detail page of the entity')),
      ),
    }),
    v.description('Event'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventExtensionsSchema = v.pipe(
  v.pipe(v.object({}), v.description("All Event's extensions")),
  v.metadata({ ref: 'EventExtensions' }),
)

export type EventExtensions = v.InferOutput<typeof EventExtensionsSchema>

export const EventImagesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EventImages' }),
)

export type EventImages = v.InferOutput<typeof EventImagesSchema>

export const ExtensionSchema = v.pipe(v.object({}), v.metadata({ ref: 'Extension' }))

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const GenreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description("The ID of the classification's level")),
        name: v.pipe(v.string(), v.description("The Name of the classification's level")),
      }),
    ),
    v.description('Secondary Genre'),
  ),
  v.metadata({ ref: 'Genre' }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const GeometrySchema = v.pipe(
  v.partial(v.object({ location: LocationSchema })),
  v.metadata({ ref: 'Geometry' }),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const GeocodeExtensionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GeocodeExtension' }),
)

export type GeocodeExtension = v.InferOutput<typeof GeocodeExtensionSchema>

export const GeolocationVenueExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ geocode: GeocodeExtensionSchema })),
    v.description("Venue's geocode extension"),
  ),
  v.metadata({ ref: 'GeolocationVenueExtensions' }),
)

export type GeolocationVenueExtensions = v.InferOutput<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = v.pipe(
  v.pipe(v.object({}), v.description("Event's Host extension")),
  v.metadata({ ref: 'HostExtension' }),
)

export type HostExtension = v.InferOutput<typeof HostExtensionSchema>

export const LocaleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Locale' }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const MarketSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id: v.pipe(v.string(), v.description("Market's id")) })),
    v.description('Market'),
  ),
  v.metadata({ ref: 'Market' }),
)

export type Market = v.InferOutput<typeof MarketSchema>

export const ParkingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the entity')),
        url: v.pipe(v.string(), v.description('Url to the web page of the parking')),
      }),
    ),
    v.description('Parking'),
  ),
  v.metadata({ ref: 'Parking' }),
)

export type Parking = v.InferOutput<typeof ParkingSchema>

export const PublicVisibilitySchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('The class defines the public visibility period on the Discovery/Publish API.'),
  ),
  v.metadata({ ref: 'PublicVisibility' }),
)

export type PublicVisibility = v.InferOutput<typeof PublicVisibilitySchema>

export const RelationshipSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const TwitterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Twitter' }),
)

export type Twitter = v.InferOutput<typeof TwitterSchema>

export const SocialSchema = v.pipe(
  v.pipe(v.partial(v.object({ twitter: TwitterSchema })), v.description('Social networks data')),
  v.metadata({ ref: 'Social' }),
)

export type Social = v.InferOutput<typeof SocialSchema>

export const SourceSchema = v.pipe(
  v.pipe(v.object({}), v.description('Source')),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const TatExtensionSchema = v.pipe(
  v.pipe(v.object({}), v.description('The Attraction Tool (TAT) extension')),
  v.metadata({ ref: 'TatExtension' }),
)

export type TatExtension = v.InferOutput<typeof TatExtensionSchema>

export const TicketmasterAttractionExtensionsSchema = v.pipe(
  v.pipe(v.object({}), v.description("Attraction's extension (ticketmaster source)")),
  v.metadata({ ref: 'TicketmasterAttractionExtensions' }),
)

export type TicketmasterAttractionExtensions = v.InferOutput<
  typeof TicketmasterAttractionExtensionsSchema
>

export const TicketmasterEventExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ displaySettings: DisplaySettingExtensionSchema })),
    v.description("Event's extension (ticketmaster source)"),
  ),
  v.metadata({ ref: 'TicketmasterEventExtensions' }),
)

export type TicketmasterEventExtensions = v.InferOutput<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = v.pipe(
  v.pipe(v.object({}), v.description("Venue's extension (ticketmaster source)")),
  v.metadata({ ref: 'TicketmasterVenueExtensions' }),
)

export type TicketmasterVenueExtensions = v.InferOutput<typeof TicketmasterVenueExtensionsSchema>

export const VenueBoxOfficeInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VenueBoxOfficeInfo' }),
)

export type VenueBoxOfficeInfo = v.InferOutput<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        childRule: v.pipe(v.string(), v.description('Venue children rule')),
        generalRule: v.pipe(v.string(), v.description('Venue general rules')),
      }),
    ),
    v.description('Venue general information'),
  ),
  v.metadata({ ref: 'VenueGeneralInfo' }),
)

export type VenueGeneralInfo = v.InferOutput<typeof VenueGeneralInfoSchema>

export const VenueSchema = v.pipe(
  v.pipe(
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
      postalCode: v.optional(
        v.pipe(v.string(), v.description('Postal code / zipcode of the venue')),
      ),
      social: v.optional(SocialSchema),
      state: v.optional(StateSchema),
      test: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
        ),
      ),
      timezone: v.optional(v.pipe(v.string(), v.description('Timezone of the venue'))),
      type: v.pipe(
        v.picklist(['event', 'venue', 'attraction']),
        v.description('Type of the entity'),
      ),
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
  ),
  v.metadata({ ref: 'Venue' }),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const VenueExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ geolocation: GeolocationVenueExtensionsSchema })),
    v.description("All Venue's extensions"),
  ),
  v.metadata({ ref: 'VenueExtensions' }),
)

export type VenueExtensions = v.InferOutput<typeof VenueExtensionsSchema>
