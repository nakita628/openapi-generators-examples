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

export const AddressSchema = Schema.Struct({
  line1s: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Aaddress first line - multi-lingual fields',
      jsonSchemaExamples: ['en-us: line1'],
    }),
  ),
  line2s: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Address second line - multi-lingual fields',
      jsonSchemaExamples: ['en-us:line2'],
    }),
  ),
  line3s: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Address third line - multi-lingual fields',
      jsonSchemaExamples: ['en-us:line3'],
    }),
  ),
}).annotate({ description: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AreaSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
}).annotate({ description: 'Area' })

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const LevelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the classification's level" }),
  ),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: "The Name of the classification's level - multi-lingual fields",
    }),
  ),
})

export type Level = Schema.Schema.Type<typeof LevelSchema>

export const SegmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the classification's level" }),
  ),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: "The Name of the classification's level - multi-lingual fields",
    }),
  ),
}).annotate({ description: 'Segment' })

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const ClassificationSchema = Schema.Struct({
  genre: Schema.optionalKey(LevelSchema),
  primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  segment: Schema.optionalKey(SegmentSchema),
  subGenre: Schema.optionalKey(LevelSchema),
  subType: Schema.optionalKey(LevelSchema),
  type: Schema.optionalKey(LevelSchema),
}).annotate({ description: 'Classification' })

export type Classification = Schema.Schema.Type<typeof ClassificationSchema>

export const ImageSchema = Schema.Struct({
  attribution: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attribution of the image' }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({ description: 'Domains on which this image should be displayed' }),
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

export const RelationshipSchema = Schema.Struct({}).annotate({ description: 'Relationship' })

export type Relationship = Schema.Schema.Type<typeof RelationshipSchema>

export const SourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]*$/)).annotate({
      description: "ID of the entity in the source's system",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]*$/)).annotate({
      description: "Source's name",
    }),
  ),
}).annotate({ description: 'Source' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const AttractionSchema = Schema.Struct({
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "Indicate if the entity is active, inactive entity won't appear in Discovery API",
  }),
  additionalInfos: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional informations of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: additionalInfo'],
    }),
  ),
  classifications: Schema.optionalKey(
    Schema.Array(ClassificationSchema).annotate({ description: "Attraction's classifications" }),
  ),
  descriptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Descriptions of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: description'],
    }),
  ),
  discoverable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'True if the entity is dicoverable in discovery API',
  }),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Images of the entity' }),
  ),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
  references: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'References of this entity in an other system. Reference is the exact same entity',
      jsonSchemaExamples: ['sourceName: id'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Array(RelationshipSchema).annotate({
      description: 'Relationships on the entity, like if the entity is a duplicate of another one',
    }),
  ),
  source: Schema.optionalKey(SourceSchema),
  test: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Indicate if this is a test entity, by default test entities won't appear in discovery API",
  }),
  type: Schema.Literals(['event', 'venue', 'attraction']).annotate({
    description: 'Type of the entity',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a web site detail page of the entity' }),
  ),
  version: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
  ),
}).annotate({ description: 'Attraction' })

export type Attraction = Schema.Schema.Type<typeof AttractionSchema>

export const AttractionExtensionsSchema = Schema.Struct({}).annotate({
  description: "All Attraction's extensions",
})

export type AttractionExtensions = Schema.Schema.Type<typeof AttractionExtensionsSchema>

export const ChangeSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Json path of the source entity when using the move operation.',
    }),
  ),
  op: Schema.Literals(['add', 'remove', 'replace', 'move', 'copy', 'test']).annotate({
    description: 'Operation to apply on the entity.',
  }),
  path: Schema.String.annotate({
    description:
      'Json path from the root of the document to the place where the change should be applied.',
  }),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Data to change. MUST be a valid json object.' }),
  ),
}).annotate({ description: 'This class defines the Changes on the Publish API' })

export type Change = Schema.Schema.Type<typeof ChangeSchema>

export const AugmentationDataSchema = Schema.Struct({
  changes: Schema.Array(ChangeSchema).annotate({
    description: 'List of changes to apply to the related entity',
  }),
  relatedEntityId: Schema.String.annotate({
    description: 'Id of the entity to apply the augmentation data.',
  }),
  relatedEntityType: Schema.Literals(['event', 'attraction', 'venue']).annotate({
    description: 'The type of the entity to apply the augmentation data.',
  }),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
    }),
  ),
  source: Schema.String.annotate({
    description: 'The source where the augementation data came from',
  }),
  versionNumber: Schema.Union([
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
    )
    .annotate({
      description:
        'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
    }),
}).annotate({ description: 'This class defines the Augmentation Data on the Publish API' })

export type AugmentationData = Schema.Schema.Type<typeof AugmentationDataSchema>

export const DateTimeZoneSchema = Schema.Struct({
  fixed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.optionalKey(Schema.String),
})

export type DateTimeZone = Schema.Schema.Type<typeof DateTimeZoneSchema>

export const ChronologySchema = Schema.Struct({ zone: Schema.optionalKey(DateTimeZoneSchema) })

export type Chronology = Schema.Schema.Type<typeof ChronologySchema>

export const CitySchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
}).annotate({ description: 'City' })

export type City = Schema.Schema.Type<typeof CitySchema>

export const CountrySchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country code (ISO 3166)' }),
  ),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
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

export const DisplaySettingExtensionSchema = Schema.Struct({}).annotate({
  description: "Event's display settings extension",
})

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
  localTime: Schema.optionalKey(LocalTimeSchema),
}).annotate({ description: "Event's End Dates" })

export type EndDates = Schema.Schema.Type<typeof EndDatesSchema>

export const EntitlementSchema = Schema.Struct({
  data: Schema.Struct({}).annotate({
    description: 'The actual entitlements information to add to the entity',
  }),
  relatedEntityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
    }),
  ),
  relatedEntitySource: Schema.optionalKey(SourceSchema),
  relatedEntityType: Schema.Literals(['event', 'venue', 'attraction']).annotate({
    description: 'The type of the entity to add this entitlement to',
  }),
  source: Schema.Literal('ticketmaster').annotate({
    description: 'Source of the extension, where it came from',
  }),
  versionNumber: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Version of the entitlements. Version is to prevent to override an entitlements with an older one',
      }),
  ),
}).annotate({ description: 'This class defines an entitlement data on the Publish API' })

export type Entitlement = Schema.Schema.Type<typeof EntitlementSchema>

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
    description: 'Boolean flag to indicate whether or not the event has no specific time',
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

export const StateSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
  stateCode: Schema.optionalKey(Schema.String.annotate({ description: 'State code' })),
}).annotate({ description: 'State' })

export type State = Schema.Schema.Type<typeof StateSchema>

export const PlaceSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  area: Schema.optionalKey(AreaSchema),
  city: Schema.optionalKey(CitySchema),
  country: Schema.optionalKey(CountrySchema),
  location: Schema.optionalKey(LocationSchema),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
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

export const PromoterSchema = Schema.Struct({
  descriptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Description of the promoter - multi-lingual fields',
      jsonSchemaExamples: ['en-us: description'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the promoter' })),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Name of the promoter - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
}).annotate({ description: 'Promoter' })

export type Promoter = Schema.Schema.Type<typeof PromoterSchema>

export const PublicVisibilitySchema = Schema.Struct({
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The end of the public visibility. The date and time when the event will be public visible',
    }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The start of the public visibility. The date and time when the event will be public visible',
    }),
  ),
  visible: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'True if you want to have the event visible in the discovery API',
  }),
}).annotate({
  description: 'The class defines the public visibility period on the Discovery/Publish API.',
})

export type PublicVisibility = Schema.Schema.Type<typeof PublicVisibilitySchema>

export const PresaleSchema = Schema.Struct({
  descriptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Description of the presale - multi-lingual fields',
      jsonSchemaExamples: ['en-us: description'],
    }),
  ),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "Presale's end dates. The date and time when the presale will end" }),
  ),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Name of the presale - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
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

export const VenueBoxOfficeInfoSchema = Schema.Struct({
  acceptedPaymentDetails: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue box office accepted payment details - multi-lingual fields',
      jsonSchemaExamples: ['en-us:paymentDetails'],
    }),
  ),
  openHoursDetails: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue box office opening hours - multi-lingual fields',
      jsonSchemaExamples: ['en-us:openHours'],
    }),
  ),
  phoneNumberDetails: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue box office phone number - multi-lingual fields',
      jsonSchemaExamples: ['en-us:phoneNumbers'],
    }),
  ),
  willCallDetails: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue box office will call details - multi-lingual fields',
      jsonSchemaExamples: ['en-us:willCall'],
    }),
  ),
}).annotate({ description: 'Venue box office information' })

export type VenueBoxOfficeInfo = Schema.Schema.Type<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = Schema.Struct({
  childRules: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue children rules - multi-lingual fields',
      jsonSchemaExamples: ['en-us: rule'],
    }),
  ),
  generalRules: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue general rules - multi-lingual fields',
      jsonSchemaExamples: ['en-us: rule'],
    }),
  ),
}).annotate({ description: 'Venue general information' })

export type VenueGeneralInfo = Schema.Schema.Type<typeof VenueGeneralInfoSchema>

export const MarketSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: "Market's id" })),
}).annotate({ description: 'Market' })

export type Market = Schema.Schema.Type<typeof MarketSchema>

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

export const VenueSchema = Schema.Struct({
  accessibleSeatingDetails: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue accessible seating details - multi-lingual fields',
      jsonSchemaExamples: ['en-us:seatingDetails'],
    }),
  ),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "Indicate if the entity is active, inactive entity won't appear in Discovery API",
  }),
  additionalInfos: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional informations of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: additionalInfo'],
    }),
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
  descriptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Descriptions of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: description'],
    }),
  ),
  discoverable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'True if the entity is dicoverable in discovery API',
  }),
  distance: Schema.optionalKey(Schema.Number),
  dma: Schema.optionalKey(
    Schema.Array(DmaSchema).annotate({
      description: 'The list of associated DMAs (Designated Market Areas) of the venue',
    }),
  ),
  generalInfo: Schema.optionalKey(VenueGeneralInfoSchema),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Images of the entity' }),
  ),
  location: Schema.optionalKey(LocationSchema),
  markets: Schema.optionalKey(
    Schema.Array(MarketSchema).annotate({ description: 'Markets of the venue' }),
  ),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
  parkingDetails: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Venue parking info - multi-lingual fields',
      jsonSchemaExamples: ['en-us:parkingDetails'],
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code / zipcode of the venue' }),
  ),
  references: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'References of this entity in an other system. Reference is the exact same entity',
      jsonSchemaExamples: ['sourceName: id'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Array(RelationshipSchema).annotate({
      description: 'Relationships on the entity, like if the entity is a duplicate of another one',
    }),
  ),
  social: Schema.optionalKey(SocialSchema),
  source: Schema.optionalKey(SourceSchema),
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
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a web site detail page of the entity' }),
  ),
  version: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
  ),
}).annotate({ description: 'Venue' })

export type Venue = Schema.Schema.Type<typeof VenueSchema>

export const EventSchema = Schema.Struct({
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "Indicate if the entity is active, inactive entity won't appear in Discovery API",
  }),
  additionalInfos: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional informations of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: additionalInfo'],
    }),
  ),
  attractions: Schema.optionalKey(
    Schema.Array(AttractionSchema).annotate({
      description: 'Ordered Attraction related to the event',
    }),
  ),
  classifications: Schema.optionalKey(
    Schema.Array(ClassificationSchema).annotate({ description: "Event's classifications" }),
  ),
  dates: Schema.optionalKey(EventDatesSchema),
  descriptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Descriptions of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: description'],
    }),
  ),
  discoverable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'True if the entity is dicoverable in discovery API',
  }),
  distance: Schema.optionalKey(Schema.Number),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Images of the entity' }),
  ),
  infos: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Any information related to the event - multi-lingual fields',
      jsonSchemaExamples: ['en-us: info'],
    }),
  ),
  location: Schema.optionalKey(LocationSchema),
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
  place: Schema.optionalKey(PlaceSchema),
  pleaseNotes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Any notes related to the event - multi-lingual fields',
      jsonSchemaExamples: ['en-us: note'],
    }),
  ),
  priceRanges: Schema.optionalKey(
    Schema.Array(PriceRangeSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Price ranges of this event' }),
  ),
  promoter: Schema.optionalKey(PromoterSchema),
  publicVisibility: Schema.optionalKey(PublicVisibilitySchema),
  references: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'References of this entity in an other system. Reference is the exact same entity',
      jsonSchemaExamples: ['sourceName: id'],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Array(RelationshipSchema).annotate({
      description: 'Relationships on the entity, like if the entity is a duplicate of another one',
    }),
  ),
  sales: Schema.optionalKey(EventSalesDatesSchema),
  source: Schema.optionalKey(SourceSchema),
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
  venue: Schema.optionalKey(VenueSchema),
  version: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      }),
  ),
}).annotate({ description: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventExtensionsSchema = Schema.Struct({}).annotate({
  description: "All Event's extensions",
})

export type EventExtensions = Schema.Schema.Type<typeof EventExtensionsSchema>

export const ExtensionSchema = Schema.Struct({})

export type Extension = Schema.Schema.Type<typeof ExtensionSchema>

export const ExtensionDataSchema = Schema.Struct({
  data: Schema.Struct({}).annotate({ description: 'The actual information to add to the entity' }),
  relatedEntityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
    }),
  ),
  relatedEntitySource: Schema.optionalKey(SourceSchema),
  relatedEntityType: Schema.Literals(['event', 'venue', 'attraction']).annotate({
    description: 'The type of the entity to add this extensions to',
  }),
  source: Schema.String.annotate({ description: 'Source of the extension, where it came from' }),
  type: Schema.String.annotate({
    description: 'The type of the extension. This represent the data sent',
  }),
  versionNumber: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Version of the extensions. Version is to prevent to override an extension with an older one',
      }),
  ),
}).annotate({ description: 'This class defines an extenstion data on the Publish API' })

export type ExtensionData = Schema.Schema.Type<typeof ExtensionDataSchema>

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

export const GeolocationVenueExtensionsSchema = Schema.Struct({}).annotate({
  description: "Venue's geocode extension",
})

export type GeolocationVenueExtensions = Schema.Schema.Type<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = Schema.Struct({}).annotate({
  description: "Venue's Host extension",
})

export type HostExtension = Schema.Schema.Type<typeof HostExtensionSchema>

export const IngestionResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the entity ingested in the discovery api' }),
  ),
  ignoredProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'List properties that are ignored in the validation',
    }),
  ),
  invalidProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'List of invalid properties',
    }),
  ),
  invalidValues: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'List of invalid values',
    }),
  ),
  missingProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'List of properties that should be present in your entity to ease its dicovery',
    }),
  ),
  status: Schema.Literals(['Error', 'SuccessWarning', 'Success']).annotate({
    description: 'Status of the result',
  }),
  unknownProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'List of unknown properties that will be dropped',
    }),
  ),
}).annotate({ description: 'This class defines the IngestionResult on the Publish API' })

export type IngestionResult = Schema.Schema.Type<typeof IngestionResultSchema>

export const RegionRestrictionsSchema = Schema.Struct({
  allowed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Restrictions based on regions' }),
  ),
}).annotate({ description: 'This class defines an entitlement data on the Publish API' })

export type RegionRestrictions = Schema.Schema.Type<typeof RegionRestrictionsSchema>

export const LicensingInformationSchema = Schema.Struct({
  license: Schema.String.annotate({ description: 'License name' }),
  regionRestriction: Schema.optionalKey(RegionRestrictionsSchema),
}).annotate({ description: 'This class defines an entitlement data on the Publish API' })

export type LicensingInformation = Schema.Schema.Type<typeof LicensingInformationSchema>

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

export const ParkingSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Names of the entity - multi-lingual fields',
      jsonSchemaExamples: ['en-us: name'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url to the web page of the parking' }),
  ),
}).annotate({ description: 'Parking' })

export type Parking = Schema.Schema.Type<typeof ParkingSchema>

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

export const TicketmasterEventExtensionsSchema = Schema.Struct({}).annotate({
  description: "Event's extension (ticketmaster source)",
})

export type TicketmasterEventExtensions = Schema.Schema.Type<
  typeof TicketmasterEventExtensionsSchema
>

export const TicketmasterVenueExtensionsSchema = Schema.Struct({}).annotate({
  description: "Venue's extension (ticketmaster source)",
})

export type TicketmasterVenueExtensions = Schema.Schema.Type<
  typeof TicketmasterVenueExtensionsSchema
>

export const VenueExtensionsSchema = Schema.Struct({}).annotate({
  description: "All Venue's extensions",
})

export type VenueExtensions = Schema.Schema.Type<typeof VenueExtensionsSchema>

export const VideoSchema = Schema.Struct({
  embedUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url of the embeded video' }),
  ),
  licensingInformation: LicensingInformationSchema,
  source: SourceSchema,
  url: Schema.String.annotate({ description: 'The url of the video' }),
}).annotate({ description: 'This class defines an entitlement data on the Publish API' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const AugmentationDataRequestBody = {
  content: { 'application/json': { schema: AugmentationDataSchema } },
  description: 'Patch to apply',
  required: true,
}
export const VideoRequestBody = {
  content: { 'application/json': { schema: VideoSchema } },
  description: 'Video data',
  required: true,
}

export const postPublishV2AttractionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(AttractionSchema),
})

export const patchPublishV2AttractionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(AugmentationDataSchema),
})

export const postPublishV2AttractionsIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoSchema),
})

export const postPublishV2EntitlementsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntitlementSchema),
})

export const postPublishV2EventsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventSchema),
})

export const patchPublishV2EventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(AugmentationDataSchema),
})

export const postPublishV2EventsIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoSchema),
})

export const postPublishV2ExtensionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExtensionDataSchema),
})

export const postPublishV2VenuesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(VenueSchema),
})

export const patchPublishV2VenuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'tmps-correlation-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  json: Schema.toStandardSchemaV1(AugmentationDataSchema),
})
