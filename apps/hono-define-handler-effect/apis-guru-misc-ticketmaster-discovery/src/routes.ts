import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessDatesSchema = Schema.Struct({
  endApproximate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean flag to indicate whether or not the access end date is approximated',
    jsonSchemaExamples: ['yyyy-MM-ddThh-mm-ssZ'],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Event's end access time",
      jsonSchemaExamples: ['yyyy-MM-ddThh-mm-ssZ'],
    }),
  ),
  startApproximate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description: 'Boolean flag to indicate whether or not the access start date is approximated',
    },
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Event's start access time",
      jsonSchemaExamples: ['yyyy-MM-ddThh-mm-ssZ'],
    }),
  ),
}).annotate({ description: "Event's Access Date" })

export type AccessDates = Schema.Schema.Type<typeof AccessDatesSchema>

export const AccessibilitySchema = Schema.Struct({
  info: Schema.optionalKey(Schema.String.annotate({ description: "Accessibility's information" })),
}).annotate({ description: 'Additional information for people who experience disabilities' })

export type Accessibility = Schema.Schema.Type<typeof AccessibilitySchema>

export const AddressSchema = Schema.Struct({
  line1: Schema.optionalKey(Schema.String.annotate({ description: 'Address first line' })),
  line2: Schema.optionalKey(Schema.String.annotate({ description: 'Address second line' })),
  line3: Schema.optionalKey(Schema.String.annotate({ description: 'Address third line' })),
}).annotate({ description: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AreaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
}).annotate({ description: 'Area' })

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const LevelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the classification's level" }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The Name of the classification's level" }),
  ),
})

export type Level = Schema.Schema.Type<typeof LevelSchema>

export const SegmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the classification's level" }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The Name of the classification's level" }),
  ),
}).annotate({ description: 'Segment' })

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const ClassificationSchema = Schema.Struct({
  genre: Schema.optionalKey(LevelSchema),
  primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "True if this is the entity's primary classification",
  }),
  segment: Schema.optionalKey(SegmentSchema),
  subGenre: Schema.optionalKey(LevelSchema),
  subType: Schema.optionalKey(LevelSchema),
  type: Schema.optionalKey(LevelSchema),
}).annotate({ description: 'Classification' })

export type Classification = Schema.Schema.Type<typeof ClassificationSchema>

export const ExternalLinkSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An external link id is the unique identifier of a resource on a different domain or api',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An external link url is a url that goes to a different domain or api',
    }),
  ),
}).annotate({ description: 'ExternalLink' })

export type ExternalLink = Schema.Schema.Type<typeof ExternalLinkSchema>

export const ImageSchema = Schema.Struct({
  attribution: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attribution of the image' }),
  ),
  fallback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "true if the image is not the event's image but a fallbak image",
  }),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Height of the image' }),
  ),
  ratio: Schema.optionalKey(
    Schema.Literals(['16_9', '3_2', '4_3']).annotate({ description: 'Aspect ratio of the image' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Public URL of the image' })),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Width of the image' }),
  ),
}).annotate({ description: 'Image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const AttractionSchema = Schema.Struct({
  additionalInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information of the entity' }),
  ),
  classifications: Schema.optionalKey(
    Schema.Array(ClassificationSchema).annotate({ description: "Attraction's classifications" }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description's of the entity" }),
  ),
  externalLinks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(ExternalLinkSchema)).annotate({
      description: 'List of external links',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique id of the entity in the discovery API' }),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Images of the entity' }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'Locale in which the content is returned' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
  test: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  }),
  type: Schema.Literals(['event', 'venue', 'attraction']).annotate({
    description: 'Type of the entity',
  }),
  upcomingEvents: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description: 'number of upcoming events',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a web site detail page of the entity' }),
  ),
}).annotate({ description: 'Attraction' })

export type Attraction = Schema.Schema.Type<typeof AttractionSchema>

export const AttractionExtensionsSchema = Schema.Struct({}).annotate({
  description: "All Attraction's extensions",
})

export type AttractionExtensions = Schema.Schema.Type<typeof AttractionExtensionsSchema>

export const AttributionSchema = Schema.Struct({
  licenceName: Schema.optionalKey(Schema.String.annotate({ description: 'LicenceName' })),
  licenceUrl: Schema.optionalKey(Schema.String.annotate({ description: 'LicenceUrl' })),
  sourceName: Schema.optionalKey(Schema.String.annotate({ description: 'SourceName' })),
  sourceUrl: Schema.optionalKey(Schema.String.annotate({ description: 'SourceUrl' })),
}).annotate({ description: 'Attribution' })

export type Attribution = Schema.Schema.Type<typeof AttributionSchema>

export const AttributionsSchema = Schema.Struct({
  description: Schema.optionalKey(AttributionSchema),
  descriptions: Schema.optionalKey(
    Schema.Record(Schema.String, AttributionSchema).annotate({
      description: 'Attribution descriptions - multi-lingual fields',
    }),
  ),
}).annotate({ description: 'Attributions' })

export type Attributions = Schema.Schema.Type<typeof AttributionsSchema>

export const DateTimeZoneSchema = Schema.Struct({
  fixed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.optionalKey(Schema.String),
})

export type DateTimeZone = Schema.Schema.Type<typeof DateTimeZoneSchema>

export const ChronologySchema = Schema.Struct({ zone: Schema.optionalKey(DateTimeZoneSchema) })

export type Chronology = Schema.Schema.Type<typeof ChronologySchema>

export const CitySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
}).annotate({ description: 'City' })

export type City = Schema.Schema.Type<typeof CitySchema>

export const CountrySchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country code (ISO 3166)' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
}).annotate({ description: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const DurationFieldTypeSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })

export type DurationFieldType = Schema.Schema.Type<typeof DurationFieldTypeSchema>

export const DurationFieldSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  precise: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  supported: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  type: Schema.optionalKey(DurationFieldTypeSchema),
  unitMillis: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type DurationField = Schema.Schema.Type<typeof DurationFieldSchema>

export const DateTimeFieldTypeSchema = Schema.Struct({
  durationType: Schema.optionalKey(DurationFieldTypeSchema),
  name: Schema.optionalKey(Schema.String),
  rangeDurationType: Schema.optionalKey(DurationFieldTypeSchema),
})

export type DateTimeFieldType = Schema.Schema.Type<typeof DateTimeFieldTypeSchema>

export const DateTimeFieldSchema = Schema.Struct({
  durationField: Schema.optionalKey(DurationFieldSchema),
  leapDurationField: Schema.optionalKey(DurationFieldSchema),
  lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  maximumValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  minimumValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
  rangeDurationField: Schema.optionalKey(DurationFieldSchema),
  supported: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  type: Schema.optionalKey(DateTimeFieldTypeSchema),
})

export type DateTimeField = Schema.Schema.Type<typeof DateTimeFieldSchema>

export const DisplaySettingExtensionSchema = Schema.Struct({
  softLanding: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "True the landing is Soft otherwise it's Comingled",
  }),
}).annotate({ description: "Event's display settings extension" })

export type DisplaySettingExtension = Schema.Schema.Type<typeof DisplaySettingExtensionSchema>

export const DmaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: "DMS's id" }),
  ),
}).annotate({ description: 'DMA (Designated Market Area)' })

export type Dma = Schema.Schema.Type<typeof DmaSchema>

export const LocalTimeSchema = Schema.Struct({
  chronology: Schema.optionalKey(ChronologySchema),
  fieldTypes: Schema.optionalKey(Schema.Array(DateTimeFieldTypeSchema)),
  fields: Schema.optionalKey(Schema.Array(DateTimeFieldSchema)),
  hourOfDay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  millisOfDay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  millisOfSecond: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  minuteOfHour: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  secondOfMinute: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  values: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export type LocalTime = Schema.Schema.Type<typeof LocalTimeSchema>

export const EndDatesSchema = Schema.Struct({
  approximate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean flag to indicate whether or not the end date is approximated',
  }),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The event end date time',
      jsonSchemaExamples: ['yyyy-MM-ddThh-mm-ssZ'],
    }),
  ),
  localDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The event end date in local date',
      jsonSchemaExamples: ['yyyy-MM-dd'],
    }),
  ),
  localTime: Schema.optionalKey(LocalTimeSchema),
  noSpecificTime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean flag to indicate whether or not the event end time has no specific time',
  }),
}).annotate({ description: "Event's End Dates" })

export type EndDates = Schema.Schema.Type<typeof EndDatesSchema>

export const EntityChangesSchema = Schema.Struct({
  changes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  newlyCreated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type EntityChanges = Schema.Schema.Type<typeof EntityChangesSchema>

export const StartDatesSchema = Schema.Struct({
  dateTBA: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean flag to indicate whether or not the start date is TBA',
  }),
  dateTBD: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean flag to indicate whether or not the start date is TBD',
  }),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The event start datetime',
      jsonSchemaExamples: ['yyyy-MM-ddThh:mm:ssZ'],
    }),
  ),
  localDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The event start date in local date',
      jsonSchemaExamples: ['yyyy-MM-dd'],
    }),
  ),
  localTime: Schema.optionalKey(LocalTimeSchema),
  noSpecificTime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Boolean flag to indicate whether or not the event start time has no specific time',
  }),
  timeTBA: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean flag to indicate whether or not the start time is TBA',
  }),
}).annotate({ description: "Event's Start Dates" })

export type StartDates = Schema.Schema.Type<typeof StartDatesSchema>

export const EventStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals(['onsale', 'offsale', 'canceled', 'postponed', 'rescheduled']).annotate({
      description: "The event's status code",
    }),
  ),
}).annotate({ description: "Event's Status" })

export type EventStatus = Schema.Schema.Type<typeof EventStatusSchema>

export const EventDatesSchema = Schema.Struct({
  access: Schema.optionalKey(AccessDatesSchema),
  end: Schema.optionalKey(EndDatesSchema),
  spanMultipleDays: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Flag indicating if date spans of multiple days' },
  ),
  start: Schema.optionalKey(StartDatesSchema),
  status: Schema.optionalKey(EventStatusSchema),
  timezone: Schema.optionalKey(Schema.String.annotate({ description: "Event's timezone" })),
}).annotate({ description: "Event's Dates" })

export type EventDates = Schema.Schema.Type<typeof EventDatesSchema>

export const LocationSchema = Schema.Struct({
  latitude: Schema.optionalKey(Schema.Number.annotate({ description: 'Latitude' })),
  longitude: Schema.optionalKey(Schema.Number.annotate({ description: 'Longitude' })),
}).annotate({ description: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const OutletSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ description: "Outlet's type" })),
  url: Schema.optionalKey(Schema.String.annotate({ description: "Outlet's url" })),
}).annotate({ description: 'A selling point for tickets.' })

export type Outlet = Schema.Schema.Type<typeof OutletSchema>

export const StateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
  stateCode: Schema.optionalKey(Schema.String.annotate({ description: 'State code' })),
}).annotate({ description: 'State' })

export type State = Schema.Schema.Type<typeof StateSchema>

export const PlaceSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  area: Schema.optionalKey(AreaSchema),
  city: Schema.optionalKey(CitySchema),
  country: Schema.optionalKey(CountrySchema),
  location: Schema.optionalKey(LocationSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code / zipcode of the place' }),
  ),
  state: Schema.optionalKey(StateSchema),
}).annotate({ description: 'Place' })

export type Place = Schema.Schema.Type<typeof PlaceSchema>

export const PriceRangeSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String.annotate({ description: 'Currency' })),
  max: Schema.optionalKey(Schema.Number.annotate({ description: 'Maximum price' })),
  min: Schema.optionalKey(Schema.Number.annotate({ description: 'Minimum price' })),
  type: Schema.optionalKey(Schema.Literal('standard').annotate({ description: 'Type of price' })),
}).annotate({ description: 'PriceRange' })

export type PriceRange = Schema.Schema.Type<typeof PriceRangeSchema>

export const ProductSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: "Product's primary id" })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: "Product's type" })),
  url: Schema.optionalKey(Schema.String.annotate({ description: "Product's url" })),
}).annotate({ description: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const PromoterSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the promoter' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the promoter' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the promoter' })),
}).annotate({ description: 'Promoter' })

export type Promoter = Schema.Schema.Type<typeof PromoterSchema>

export const PresaleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the presame' }),
  ),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "Presale's end dates. The date and time when the presale will end" }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the presale' })),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Presale's start dates. The date and time when the presale will start",
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Presale link URL' })),
}).annotate({ description: "Event's Presale Info" })

export type Presale = Schema.Schema.Type<typeof PresaleSchema>

export const PublicSaleDatesSchema = Schema.Struct({
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Public sale's end dates. The date and time when the public sale will end",
    }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Public sale's start dates. The date and time when the public sale will start",
    }),
  ),
  startTBD: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "True if the public sale's date is to be determined",
  }),
}).annotate({ description: "Event's Public Onsales Dates" })

export type PublicSaleDates = Schema.Schema.Type<typeof PublicSaleDatesSchema>

export const EventSalesDatesSchema = Schema.Struct({
  presales: Schema.optionalKey(
    Schema.Array(PresaleSchema).annotate({ description: 'Presale information on this event' }),
  ),
  public: Schema.optionalKey(PublicSaleDatesSchema),
}).annotate({ description: "Event's Sales Dates" })

export type EventSalesDates = Schema.Schema.Type<typeof EventSalesDatesSchema>

export const SeatMapSchema = Schema.Struct({
  staticUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Static Seatmap Url' })),
}).annotate({ description: 'Seatmap' })

export type SeatMap = Schema.Schema.Type<typeof SeatMapSchema>

export const EventSchema = Schema.Struct({
  accessibility: Schema.optionalKey(AccessibilitySchema),
  additionalInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information of the entity' }),
  ),
  classifications: Schema.optionalKey(
    Schema.Array(ClassificationSchema).annotate({ description: "Event's classifications" }),
  ),
  dates: Schema.optionalKey(EventDatesSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description's of the entity" }),
  ),
  distance: Schema.optionalKey(Schema.Number),
  externalLinks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(ExternalLinkSchema)).annotate({
      description: 'List of external links',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique id of the entity in the discovery API' }),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Images of the entity' }),
  ),
  info: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any information related to the event' }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'Locale in which the content is returned' }),
  ),
  location: Schema.optionalKey(LocationSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
  outlets: Schema.optionalKey(
    Schema.Array(OutletSchema).annotate({ description: 'Related outlets informations' }),
  ),
  place: Schema.optionalKey(PlaceSchema),
  pleaseNote: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any notes related to the event' }),
  ),
  priceRanges: Schema.optionalKey(
    Schema.Array(PriceRangeSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Price ranges of this event' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(ProductSchema).annotate({ description: 'Related products informations' }),
  ),
  promoter: Schema.optionalKey(PromoterSchema),
  promoters: Schema.optionalKey(
    Schema.Array(PromoterSchema).annotate({ description: "Event's promoters" }),
  ),
  sales: Schema.optionalKey(EventSalesDatesSchema),
  seatmap: Schema.optionalKey(SeatMapSchema),
  test: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  }),
  type: Schema.Literals(['event', 'venue', 'attraction']).annotate({
    description: 'Type of the entity',
  }),
  units: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a web site detail page of the entity' }),
  ),
}).annotate({ description: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventExtensionsSchema = Schema.Struct({}).annotate({
  description: "All Event's extensions",
})

export type EventExtensions = Schema.Schema.Type<typeof EventExtensionsSchema>

export const EventImagesSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique id of the entity in the discovery API' }),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Images of the entity' }),
  ),
  type: Schema.Literal('event').annotate({ description: 'Type of the entity' }),
}).annotate({
  description: 'This class defines an Event with only images view on the Discovery API',
})

export type EventImages = Schema.Schema.Type<typeof EventImagesSchema>

export const ExtensionSchema = Schema.Struct({})

export type Extension = Schema.Schema.Type<typeof ExtensionSchema>

export const GenreSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the classification's level" }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The Name of the classification's level" }),
  ),
}).annotate({ description: 'Secondary Genre' })

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const GeometrySchema = Schema.Struct({ location: Schema.optionalKey(LocationSchema) })

export type Geometry = Schema.Schema.Type<typeof GeometrySchema>

export const GeocodeExtensionSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  county: Schema.optionalKey(Schema.String),
  formattedAddress: Schema.optionalKey(Schema.String),
  geometry: Schema.optionalKey(GeometrySchema),
  postalCode: Schema.optionalKey(Schema.String),
  route: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  streetNumber: Schema.optionalKey(Schema.String),
})

export type GeocodeExtension = Schema.Schema.Type<typeof GeocodeExtensionSchema>

export const GeolocationVenueExtensionsSchema = Schema.Struct({
  geocode: Schema.optionalKey(GeocodeExtensionSchema),
}).annotate({ description: "Venue's geocode extension" })

export type GeolocationVenueExtensions = Schema.Schema.Type<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = Schema.Struct({}).annotate({
  description: "Event's Host extension",
})

export type HostExtension = Schema.Schema.Type<typeof HostExtensionSchema>

export const LocaleSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  displayCountry: Schema.optionalKey(Schema.String),
  displayLanguage: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  displayScript: Schema.optionalKey(Schema.String),
  displayVariant: Schema.optionalKey(Schema.String),
  extensionKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  iso3Country: Schema.optionalKey(Schema.String),
  iso3Language: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  script: Schema.optionalKey(Schema.String),
  unicodeLocaleAttributes: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  unicodeLocaleKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  variant: Schema.optionalKey(Schema.String),
})

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const MarketSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: "Market's id" })),
}).annotate({ description: 'Market' })

export type Market = Schema.Schema.Type<typeof MarketSchema>

export const ParkingSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url to the web page of the parking' }),
  ),
}).annotate({ description: 'Parking' })

export type Parking = Schema.Schema.Type<typeof ParkingSchema>

export const PublicVisibilitySchema = Schema.Struct({}).annotate({
  description: 'The class defines the public visibility period on the Discovery/Publish API.',
})

export type PublicVisibility = Schema.Schema.Type<typeof PublicVisibilitySchema>

export const RelationshipSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the related entity' })),
  references: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'References of this relationship in another system. Reference is the exact same entity',
      jsonSchemaExamples: ['sourceName: id'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'The source name of the related entity' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('duplicate').annotate({ description: 'The type of the relationship' }),
  ),
}).annotate({ description: 'Relationship' })

export type Relationship = Schema.Schema.Type<typeof RelationshipSchema>

export const TwitterSchema = Schema.Struct({
  handle: Schema.optionalKey(
    Schema.Literal('@a Twitter handle').annotate({
      description: 'Twitter handle',
      jsonSchemaExamples: ['@a Twitter handle exampe'],
    }),
  ),
  hashtags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Twitter hashtags',
      jsonSchemaExamples: ['#hashtag example #hashtag another example'],
    }),
  ),
}).annotate({ description: 'Twitter data' })

export type Twitter = Schema.Schema.Type<typeof TwitterSchema>

export const SocialSchema = Schema.Struct({ twitter: Schema.optionalKey(TwitterSchema) }).annotate({
  description: 'Social networks data',
})

export type Social = Schema.Schema.Type<typeof SocialSchema>

export const SourceSchema = Schema.Struct({}).annotate({ description: 'Source' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const TatExtensionSchema = Schema.Struct({}).annotate({
  description: 'The Attraction Tool (TAT) extension',
})

export type TatExtension = Schema.Schema.Type<typeof TatExtensionSchema>

export const TicketmasterAttractionExtensionsSchema = Schema.Struct({}).annotate({
  description: "Attraction's extension (ticketmaster source)",
})

export type TicketmasterAttractionExtensions = Schema.Schema.Type<
  typeof TicketmasterAttractionExtensionsSchema
>

export const TicketmasterEventExtensionsSchema = Schema.Struct({
  displaySettings: Schema.optionalKey(DisplaySettingExtensionSchema),
}).annotate({ description: "Event's extension (ticketmaster source)" })

export type TicketmasterEventExtensions = Schema.Schema.Type<
  typeof TicketmasterEventExtensionsSchema
>

export const TicketmasterVenueExtensionsSchema = Schema.Struct({}).annotate({
  description: "Venue's extension (ticketmaster source)",
})

export type TicketmasterVenueExtensions = Schema.Schema.Type<
  typeof TicketmasterVenueExtensionsSchema
>

export const VenueBoxOfficeInfoSchema = Schema.Struct({
  acceptedPaymentDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Venue box office accepted payment details' }),
  ),
  openHoursDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Venue box office opening hours' }),
  ),
  phoneNumberDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Venue box office phone number' }),
  ),
  willCallDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Venue box office will call details' }),
  ),
}).annotate({ description: 'Venue box office information' })

export type VenueBoxOfficeInfo = Schema.Schema.Type<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = Schema.Struct({
  childRule: Schema.optionalKey(Schema.String.annotate({ description: 'Venue children rule' })),
  generalRule: Schema.optionalKey(Schema.String.annotate({ description: 'Venue general rules' })),
}).annotate({ description: 'Venue general information' })

export type VenueGeneralInfo = Schema.Schema.Type<typeof VenueGeneralInfoSchema>

export const VenueSchema = Schema.Struct({
  accessibleSeatingDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Venue accessible seating detail' }),
  ),
  additionalInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information of the entity' }),
  ),
  address: Schema.optionalKey(AddressSchema),
  boxOfficeInfo: Schema.optionalKey(VenueBoxOfficeInfoSchema),
  city: Schema.optionalKey(CitySchema),
  country: Schema.optionalKey(CountrySchema),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default currency of ticket prices for events in this venue',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description's of the entity" }),
  ),
  distance: Schema.optionalKey(Schema.Number),
  dma: Schema.optionalKey(
    Schema.Array(DmaSchema).annotate({
      description: 'The list of associated DMAs (Designated Market Areas) of the venue',
    }),
  ),
  externalLinks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(ExternalLinkSchema)).annotate({
      description: 'List of external links',
    }),
  ),
  generalInfo: Schema.optionalKey(VenueGeneralInfoSchema),
  id: Schema.String.annotate({ description: 'Unique id of the entity in the discovery API' }),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Images of the entity' }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'Locale in which the content is returned' }),
  ),
  location: Schema.optionalKey(LocationSchema),
  markets: Schema.optionalKey(
    Schema.Array(MarketSchema).annotate({ description: 'Markets of the venue' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity' })),
  parkingDetail: Schema.optionalKey(Schema.String.annotate({ description: 'Venue parking info' })),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code / zipcode of the venue' }),
  ),
  social: Schema.optionalKey(SocialSchema),
  state: Schema.optionalKey(StateSchema),
  test: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  }),
  timezone: Schema.optionalKey(Schema.String.annotate({ description: 'Timezone of the venue' })),
  type: Schema.Literals(['event', 'venue', 'attraction']).annotate({
    description: 'Type of the entity',
  }),
  units: Schema.optionalKey(Schema.String),
  upcomingEvents: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description: 'number of upcoming events',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a web site detail page of the entity' }),
  ),
}).annotate({ description: 'Venue' })

export type Venue = Schema.Schema.Type<typeof VenueSchema>

export const VenueExtensionsSchema = Schema.Struct({
  geolocation: Schema.optionalKey(GeolocationVenueExtensionsSchema),
}).annotate({ description: "All Venue's extensions" })

export type VenueExtensions = Schema.Schema.Type<typeof VenueExtensionsSchema>

export const getDiscoveryV2AttractionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.String.check(Schema.isPattern(/^(name|relevance),(asc|desc)$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevance,desc')),
      ),
      classificationName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      classificationId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      source: Schema.optionalKey(
        Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
      ),
      includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
      includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2AttractionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2ClassificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.String.check(Schema.isPattern(/^name,asc|name,desc$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name,asc')),
      ),
      keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      source: Schema.optionalKey(
        Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
      ),
      includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
      includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2ClassificationsGenresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2ClassificationsSegmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2ClassificationsSubgenresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2ClassificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2EventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.String.check(
        Schema.isPattern(
          /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance,desc'))),
      startDateTime: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      endDateTime: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      onsaleStartDateTime: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      onsaleOnStartDate: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      onsaleOnAfterStartDate: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('')),
      ),
      onsaleEndDateTime: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      city: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      stateCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      postalCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      venueId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      attractionId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      segmentId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      segmentName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      classificationName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      classificationId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      marketId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('')),
      ),
      promoterId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('')),
      ),
      dmaId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('')),
      ),
      includeTBA: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      includeTBD: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      clientVisibility: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      latlong: Schema.String.check(
        Schema.isPattern(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('50')),
      ),
      unit: Schema.Literals(['miles', 'km']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('miles')),
      ),
      geoPoint: Schema.String.check(
        Schema.isPattern(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      source: Schema.optionalKey(
        Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
      ),
      includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
      includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2EventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2EventsIdImagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2SuggestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      source: Schema.optionalKey(
        Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
      ),
      latlong: Schema.String.check(
        Schema.isPattern(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('100')),
      ),
      unit: Schema.Literals(['miles', 'km']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('miles')),
      ),
      size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5'))),
      includeFuzzy: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
      clientVisibility: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      includeTBA: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      includeTBD: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      segmentId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      geoPoint: Schema.String.check(
        Schema.isPattern(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
      includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2VenuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.String.check(Schema.isPattern(/^(name|relevance|distance),(asc|desc)$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevance,desc')),
      ),
      stateCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      latlong: Schema.String.check(
        Schema.isPattern(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('50')),
      ),
      unit: Schema.Literals(['miles', 'km']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('miles')),
      ),
      geoPoint: Schema.String.check(
        Schema.isPattern(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      source: Schema.optionalKey(
        Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
      ),
      includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
      includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})

export const getDiscoveryV2VenuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
    }),
  ),
})
