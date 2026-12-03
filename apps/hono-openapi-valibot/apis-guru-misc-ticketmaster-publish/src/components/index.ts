import { resolver } from 'hono-openapi'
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

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        line1s: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Aaddress first line - multi-lingual fields'),
          v.metadata({ examples: ['en-us: line1'] }),
        ),
        line2s: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Address second line - multi-lingual fields'),
          v.metadata({ examples: ['en-us:line2'] }),
        ),
        line3s: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Address third line - multi-lingual fields'),
          v.metadata({ examples: ['en-us:line3'] }),
        ),
      }),
    ),
    v.description('Address'),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AreaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
      }),
    ),
    v.description('Area'),
  ),
  v.metadata({ ref: 'Area' }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const LevelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description("The ID of the classification's level")),
      names: v.pipe(
        v.record(v.string(), v.string()),
        v.description("The Name of the classification's level - multi-lingual fields"),
      ),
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
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description("The Name of the classification's level - multi-lingual fields"),
        ),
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
      primary: v.optional(v.boolean(), false),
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

export const ImageSchema = v.pipe(
  v.pipe(
    v.object({
      attribution: v.optional(v.pipe(v.string(), v.description('Attribution of the image'))),
      domains: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Domains on which this image should be displayed'),
        ),
      ),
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

export const RelationshipSchema = v.pipe(
  v.pipe(v.object({}), v.description('Relationship')),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/)),
          v.description("ID of the entity in the source's system"),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/)),
          v.description("Source's name"),
        ),
      }),
    ),
    v.description('Source'),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const AttractionSchema = v.pipe(
  v.pipe(
    v.object({
      active: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        ),
      ),
      additionalInfos: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Additional informations of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: additionalInfo'] }),
        ),
      ),
      classifications: v.optional(
        v.pipe(v.array(ClassificationSchema), v.description("Attraction's classifications")),
      ),
      descriptions: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Descriptions of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: description'] }),
        ),
      ),
      discoverable: v.pipe(
        v.optional(v.boolean(), false),
        v.description('True if the entity is dicoverable in discovery API'),
      ),
      images: v.optional(
        v.pipe(
          v.pipe(
            v.array(ImageSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Images of the entity'),
        ),
      ),
      names: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
      ),
      references: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'References of this entity in an other system. Reference is the exact same entity',
          ),
          v.metadata({ examples: ['sourceName: id'] }),
        ),
      ),
      relationships: v.optional(
        v.pipe(
          v.array(RelationshipSchema),
          v.description(
            'Relationships on the entity, like if the entity is a duplicate of another one',
          ),
        ),
      ),
      source: v.optional(SourceSchema),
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
      url: v.optional(
        v.pipe(v.string(), v.description('URL of a web site detail page of the entity')),
      ),
      version: v.optional(
        v.pipe(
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
          v.description(
            'Version of the entity. Version is to avoid updated an entity with an older version',
          ),
        ),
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

export const ChangeSchema = v.pipe(
  v.pipe(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description('Json path of the source entity when using the move operation.'),
        ),
      ),
      op: v.pipe(
        v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
        v.description('Operation to apply on the entity.'),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          'Json path from the root of the document to the place where the change should be applied.',
        ),
      ),
      value: v.optional(
        v.pipe(v.object({}), v.description('Data to change. MUST be a valid json object.')),
      ),
    }),
    v.description('This class defines the Changes on the Publish API'),
  ),
  v.metadata({ ref: 'Change' }),
)

export type Change = v.InferOutput<typeof ChangeSchema>

export const AugmentationDataSchema = v.pipe(
  v.pipe(
    v.object({
      changes: v.pipe(
        v.array(ChangeSchema),
        v.description('List of changes to apply to the related entity'),
      ),
      relatedEntityId: v.pipe(
        v.string(),
        v.description('Id of the entity to apply the augmentation data.'),
      ),
      relatedEntityType: v.pipe(
        v.picklist(['event', 'attraction', 'venue']),
        v.description('The type of the entity to apply the augmentation data.'),
      ),
      score: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          ),
        ),
      ),
      source: v.pipe(
        v.string(),
        v.description('The source where the augementation data came from'),
      ),
      versionNumber: v.pipe(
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
        v.description(
          'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
        ),
      ),
    }),
    v.description('This class defines the Augmentation Data on the Publish API'),
  ),
  v.metadata({ ref: 'AugmentationData' }),
)

export type AugmentationData = v.InferOutput<typeof AugmentationDataSchema>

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
    v.partial(
      v.object({
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
      }),
    ),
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
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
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
  v.pipe(v.object({}), v.description("Event's display settings extension")),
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
      localTime: v.optional(LocalTimeSchema),
    }),
    v.description("Event's End Dates"),
  ),
  v.metadata({ ref: 'EndDates' }),
)

export type EndDates = v.InferOutput<typeof EndDatesSchema>

export const EntitlementSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.object({}),
        v.description('The actual entitlements information to add to the entity'),
      ),
      relatedEntityId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
          ),
        ),
      ),
      relatedEntitySource: v.optional(SourceSchema),
      relatedEntityType: v.pipe(
        v.picklist(['event', 'venue', 'attraction']),
        v.description('The type of the entity to add this entitlement to'),
      ),
      source: v.pipe(
        v.literal('ticketmaster'),
        v.description('Source of the extension, where it came from'),
      ),
      versionNumber: v.optional(
        v.pipe(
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
          v.description(
            'Version of the entitlements. Version is to prevent to override an entitlements with an older one',
          ),
        ),
      ),
    }),
    v.description('This class defines an entitlement data on the Publish API'),
  ),
  v.metadata({ ref: 'Entitlement' }),
)

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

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
        v.description('Boolean flag to indicate whether or not the event has no specific time'),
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
    v.partial(
      v.object({
        access: AccessDatesSchema,
        end: EndDatesSchema,
        start: StartDatesSchema,
        status: EventStatusSchema,
        timezone: v.pipe(v.string(), v.description("Event's timezone")),
      }),
    ),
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

export const StateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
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
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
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

export const PromoterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        descriptions: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Description of the promoter - multi-lingual fields'),
          v.metadata({ examples: ['en-us: description'] }),
        ),
        id: v.pipe(v.string(), v.description('Id of the promoter')),
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Name of the promoter - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
      }),
    ),
    v.description('Promoter'),
  ),
  v.metadata({ ref: 'Promoter' }),
)

export type Promoter = v.InferOutput<typeof PromoterSchema>

export const PublicVisibilitySchema = v.pipe(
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
          v.description(
            'The end of the public visibility. The date and time when the event will be public visible',
          ),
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
            'The start of the public visibility. The date and time when the event will be public visible',
          ),
        ),
      ),
      visible: v.pipe(
        v.optional(v.boolean(), false),
        v.description('True if you want to have the event visible in the discovery API'),
      ),
    }),
    v.description('The class defines the public visibility period on the Discovery/Publish API.'),
  ),
  v.metadata({ ref: 'PublicVisibility' }),
)

export type PublicVisibility = v.InferOutput<typeof PublicVisibilitySchema>

export const PresaleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        descriptions: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Description of the presale - multi-lingual fields'),
          v.metadata({ examples: ['en-us: description'] }),
        ),
        endDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("Presale's end dates. The date and time when the presale will end"),
        ),
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Name of the presale - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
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

export const VenueBoxOfficeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acceptedPaymentDetails: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue box office accepted payment details - multi-lingual fields'),
          v.metadata({ examples: ['en-us:paymentDetails'] }),
        ),
        openHoursDetails: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue box office opening hours - multi-lingual fields'),
          v.metadata({ examples: ['en-us:openHours'] }),
        ),
        phoneNumberDetails: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue box office phone number - multi-lingual fields'),
          v.metadata({ examples: ['en-us:phoneNumbers'] }),
        ),
        willCallDetails: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue box office will call details - multi-lingual fields'),
          v.metadata({ examples: ['en-us:willCall'] }),
        ),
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
        childRules: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue children rules - multi-lingual fields'),
          v.metadata({ examples: ['en-us: rule'] }),
        ),
        generalRules: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue general rules - multi-lingual fields'),
          v.metadata({ examples: ['en-us: rule'] }),
        ),
      }),
    ),
    v.description('Venue general information'),
  ),
  v.metadata({ ref: 'VenueGeneralInfo' }),
)

export type VenueGeneralInfo = v.InferOutput<typeof VenueGeneralInfoSchema>

export const MarketSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id: v.pipe(v.string(), v.description("Market's id")) })),
    v.description('Market'),
  ),
  v.metadata({ ref: 'Market' }),
)

export type Market = v.InferOutput<typeof MarketSchema>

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

export const VenueSchema = v.pipe(
  v.pipe(
    v.object({
      accessibleSeatingDetails: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue accessible seating details - multi-lingual fields'),
          v.metadata({ examples: ['en-us:seatingDetails'] }),
        ),
      ),
      active: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        ),
      ),
      additionalInfos: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Additional informations of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: additionalInfo'] }),
        ),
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
      descriptions: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Descriptions of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: description'] }),
        ),
      ),
      discoverable: v.pipe(
        v.optional(v.boolean(), false),
        v.description('True if the entity is dicoverable in discovery API'),
      ),
      distance: v.optional(v.number()),
      dma: v.optional(
        v.pipe(
          v.array(DmaSchema),
          v.description('The list of associated DMAs (Designated Market Areas) of the venue'),
        ),
      ),
      generalInfo: v.optional(VenueGeneralInfoSchema),
      images: v.optional(
        v.pipe(
          v.pipe(
            v.array(ImageSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Images of the entity'),
        ),
      ),
      location: v.optional(LocationSchema),
      markets: v.optional(v.pipe(v.array(MarketSchema), v.description('Markets of the venue'))),
      names: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
      ),
      parkingDetails: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Venue parking info - multi-lingual fields'),
          v.metadata({ examples: ['en-us:parkingDetails'] }),
        ),
      ),
      postalCode: v.optional(
        v.pipe(v.string(), v.description('Postal code / zipcode of the venue')),
      ),
      references: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'References of this entity in an other system. Reference is the exact same entity',
          ),
          v.metadata({ examples: ['sourceName: id'] }),
        ),
      ),
      relationships: v.optional(
        v.pipe(
          v.array(RelationshipSchema),
          v.description(
            'Relationships on the entity, like if the entity is a duplicate of another one',
          ),
        ),
      ),
      social: v.optional(SocialSchema),
      source: v.optional(SourceSchema),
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
      url: v.optional(
        v.pipe(v.string(), v.description('URL of a web site detail page of the entity')),
      ),
      version: v.optional(
        v.pipe(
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
          v.description(
            'Version of the entity. Version is to avoid updated an entity with an older version',
          ),
        ),
      ),
    }),
    v.description('Venue'),
  ),
  v.metadata({ ref: 'Venue' }),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.object({
      active: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
        ),
      ),
      additionalInfos: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Additional informations of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: additionalInfo'] }),
        ),
      ),
      attractions: v.optional(
        v.pipe(v.array(AttractionSchema), v.description('Ordered Attraction related to the event')),
      ),
      classifications: v.optional(
        v.pipe(v.array(ClassificationSchema), v.description("Event's classifications")),
      ),
      dates: v.optional(EventDatesSchema),
      descriptions: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Descriptions of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: description'] }),
        ),
      ),
      discoverable: v.pipe(
        v.optional(v.boolean(), false),
        v.description('True if the entity is dicoverable in discovery API'),
      ),
      distance: v.optional(v.number()),
      images: v.optional(
        v.pipe(
          v.pipe(
            v.array(ImageSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Images of the entity'),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Any information related to the event - multi-lingual fields'),
          v.metadata({ examples: ['en-us: info'] }),
        ),
      ),
      location: v.optional(LocationSchema),
      names: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
      ),
      place: v.optional(PlaceSchema),
      pleaseNotes: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Any notes related to the event - multi-lingual fields'),
          v.metadata({ examples: ['en-us: note'] }),
        ),
      ),
      priceRanges: v.optional(
        v.pipe(
          v.pipe(
            v.array(PriceRangeSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Price ranges of this event'),
        ),
      ),
      promoter: v.optional(PromoterSchema),
      publicVisibility: v.optional(PublicVisibilitySchema),
      references: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'References of this entity in an other system. Reference is the exact same entity',
          ),
          v.metadata({ examples: ['sourceName: id'] }),
        ),
      ),
      relationships: v.optional(
        v.pipe(
          v.array(RelationshipSchema),
          v.description(
            'Relationships on the entity, like if the entity is a duplicate of another one',
          ),
        ),
      ),
      sales: v.optional(EventSalesDatesSchema),
      source: v.optional(SourceSchema),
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
      venue: v.optional(VenueSchema),
      version: v.optional(
        v.pipe(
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
          v.description(
            'Version of the entity. Version is to avoid updated an entity with an older version',
          ),
        ),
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

export const ExtensionSchema = v.pipe(v.object({}), v.metadata({ ref: 'Extension' }))

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const ExtensionDataSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(v.object({}), v.description('The actual information to add to the entity')),
      relatedEntityId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
          ),
        ),
      ),
      relatedEntitySource: v.optional(SourceSchema),
      relatedEntityType: v.pipe(
        v.picklist(['event', 'venue', 'attraction']),
        v.description('The type of the entity to add this extensions to'),
      ),
      source: v.pipe(v.string(), v.description('Source of the extension, where it came from')),
      type: v.pipe(
        v.string(),
        v.description('The type of the extension. This represent the data sent'),
      ),
      versionNumber: v.optional(
        v.pipe(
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
          v.description(
            'Version of the extensions. Version is to prevent to override an extension with an older one',
          ),
        ),
      ),
    }),
    v.description('This class defines an extenstion data on the Publish API'),
  ),
  v.metadata({ ref: 'ExtensionData' }),
)

export type ExtensionData = v.InferOutput<typeof ExtensionDataSchema>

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
  v.pipe(v.object({}), v.description("Venue's geocode extension")),
  v.metadata({ ref: 'GeolocationVenueExtensions' }),
)

export type GeolocationVenueExtensions = v.InferOutput<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = v.pipe(
  v.pipe(v.object({}), v.description("Venue's Host extension")),
  v.metadata({ ref: 'HostExtension' }),
)

export type HostExtension = v.InferOutput<typeof HostExtensionSchema>

export const IngestionResultSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(v.string(), v.description('Id of the entity ingested in the discovery api')),
      ),
      ignoredProperties: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('List properties that are ignored in the validation'),
        ),
      ),
      invalidProperties: v.optional(
        v.pipe(v.record(v.string(), v.object({})), v.description('List of invalid properties')),
      ),
      invalidValues: v.optional(
        v.pipe(v.record(v.string(), v.object({})), v.description('List of invalid values')),
      ),
      missingProperties: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'List of properties that should be present in your entity to ease its dicovery',
          ),
        ),
      ),
      status: v.pipe(
        v.picklist(['Error', 'SuccessWarning', 'Success']),
        v.description('Status of the result'),
      ),
      unknownProperties: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('List of unknown properties that will be dropped'),
        ),
      ),
    }),
    v.description('This class defines the IngestionResult on the Publish API'),
  ),
  v.metadata({ ref: 'IngestionResult' }),
)

export type IngestionResult = v.InferOutput<typeof IngestionResultSchema>

export const RegionRestrictionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowed: v.pipe(v.array(v.string()), v.description('Restrictions based on regions')),
      }),
    ),
    v.description('This class defines an entitlement data on the Publish API'),
  ),
  v.metadata({ ref: 'RegionRestrictions' }),
)

export type RegionRestrictions = v.InferOutput<typeof RegionRestrictionsSchema>

export const LicensingInformationSchema = v.pipe(
  v.pipe(
    v.object({
      license: v.pipe(v.string(), v.description('License name')),
      regionRestriction: v.optional(RegionRestrictionsSchema),
    }),
    v.description('This class defines an entitlement data on the Publish API'),
  ),
  v.metadata({ ref: 'LicensingInformation' }),
)

export type LicensingInformation = v.InferOutput<typeof LicensingInformationSchema>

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

export const ParkingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        names: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Names of the entity - multi-lingual fields'),
          v.metadata({ examples: ['en-us: name'] }),
        ),
        url: v.pipe(v.string(), v.description('Url to the web page of the parking')),
      }),
    ),
    v.description('Parking'),
  ),
  v.metadata({ ref: 'Parking' }),
)

export type Parking = v.InferOutput<typeof ParkingSchema>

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
  v.pipe(v.object({}), v.description("Event's extension (ticketmaster source)")),
  v.metadata({ ref: 'TicketmasterEventExtensions' }),
)

export type TicketmasterEventExtensions = v.InferOutput<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = v.pipe(
  v.pipe(v.object({}), v.description("Venue's extension (ticketmaster source)")),
  v.metadata({ ref: 'TicketmasterVenueExtensions' }),
)

export type TicketmasterVenueExtensions = v.InferOutput<typeof TicketmasterVenueExtensionsSchema>

export const VenueExtensionsSchema = v.pipe(
  v.pipe(v.object({}), v.description("All Venue's extensions")),
  v.metadata({ ref: 'VenueExtensions' }),
)

export type VenueExtensions = v.InferOutput<typeof VenueExtensionsSchema>

export const VideoSchema = v.pipe(
  v.pipe(
    v.object({
      embedUrl: v.optional(v.pipe(v.string(), v.description('The url of the embeded video'))),
      licensingInformation: LicensingInformationSchema,
      source: SourceSchema,
      url: v.pipe(v.string(), v.description('The url of the video')),
    }),
    v.description('This class defines an entitlement data on the Publish API'),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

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
