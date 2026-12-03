import { resolver } from 'hono-openapi'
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

export const AddressSchema = z
  .object({
    line1s: z
      .record(z.string(), z.string())
      .meta({
        description: 'Aaddress first line - multi-lingual fields',
        examples: ['en-us: line1'],
      })
      .exactOptional(),
    line2s: z
      .record(z.string(), z.string())
      .meta({
        description: 'Address second line - multi-lingual fields',
        examples: ['en-us:line2'],
      })
      .exactOptional(),
    line3s: z
      .record(z.string(), z.string())
      .meta({ description: 'Address third line - multi-lingual fields', examples: ['en-us:line3'] })
      .exactOptional(),
  })
  .meta({ description: 'Address' })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AreaSchema = z
  .object({
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Area' })
  .meta({ ref: 'Area' })

export type Area = z.infer<typeof AreaSchema>

export const LevelSchema = z
  .object({
    id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({ description: "The Name of the classification's level - multi-lingual fields" })
      .exactOptional(),
  })
  .meta({ ref: 'Level' })

export type Level = z.infer<typeof LevelSchema>

export const SegmentSchema = z
  .object({
    id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({ description: "The Name of the classification's level - multi-lingual fields" })
      .exactOptional(),
  })
  .meta({ description: 'Segment' })
  .meta({ ref: 'Segment' })

export type Segment = z.infer<typeof SegmentSchema>

export const ClassificationSchema = z
  .object({
    genre: LevelSchema.exactOptional(),
    primary: z.boolean().default(false).exactOptional(),
    segment: SegmentSchema.exactOptional(),
    subGenre: LevelSchema.exactOptional(),
    subType: LevelSchema.exactOptional(),
    type: LevelSchema.exactOptional(),
  })
  .meta({ description: 'Classification' })
  .meta({ ref: 'Classification' })

export type Classification = z.infer<typeof ClassificationSchema>

export const ImageSchema = z
  .object({
    attribution: z.string().meta({ description: 'Attribution of the image' }).exactOptional(),
    domains: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Domains on which this image should be displayed' })
      .exactOptional(),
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

export const RelationshipSchema = z
  .object({})
  .meta({ description: 'Relationship' })
  .meta({ ref: 'Relationship' })

export type Relationship = z.infer<typeof RelationshipSchema>

export const SourceSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]*$/)
      .meta({ description: "ID of the entity in the source's system" })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9_-]*$/)
      .meta({ description: "Source's name" })
      .exactOptional(),
  })
  .meta({ description: 'Source' })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const AttractionSchema = z
  .object({
    active: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
      })
      .exactOptional(),
    additionalInfos: z
      .record(z.string(), z.string())
      .meta({
        description: 'Additional informations of the entity - multi-lingual fields',
        examples: ['en-us: additionalInfo'],
      })
      .exactOptional(),
    classifications: z
      .array(ClassificationSchema)
      .meta({ description: "Attraction's classifications" })
      .exactOptional(),
    descriptions: z
      .record(z.string(), z.string())
      .meta({
        description: 'Descriptions of the entity - multi-lingual fields',
        examples: ['en-us: description'],
      })
      .exactOptional(),
    discoverable: z
      .boolean()
      .default(false)
      .meta({ description: 'True if the entity is dicoverable in discovery API' })
      .exactOptional(),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
    references: z
      .record(z.string(), z.string())
      .meta({
        description:
          'References of this entity in an other system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      })
      .exactOptional(),
    relationships: z
      .array(RelationshipSchema)
      .meta({
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      })
      .exactOptional(),
    source: SourceSchema.exactOptional(),
    test: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      })
      .exactOptional(),
    type: z.enum(['event', 'venue', 'attraction']).meta({ description: 'Type of the entity' }),
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      })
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

export const ChangeSchema = z
  .object({
    from: z
      .string()
      .meta({ description: 'Json path of the source entity when using the move operation.' })
      .exactOptional(),
    op: z
      .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
      .meta({ description: 'Operation to apply on the entity.' }),
    path: z
      .string()
      .meta({
        description:
          'Json path from the root of the document to the place where the change should be applied.',
      }),
    value: z
      .object({})
      .meta({ description: 'Data to change. MUST be a valid json object.' })
      .exactOptional(),
  })
  .meta({ description: 'This class defines the Changes on the Publish API' })
  .meta({ ref: 'Change' })

export type Change = z.infer<typeof ChangeSchema>

export const AugmentationDataSchema = z
  .object({
    changes: z
      .array(ChangeSchema)
      .meta({ description: 'List of changes to apply to the related entity' }),
    relatedEntityId: z
      .string()
      .meta({ description: 'Id of the entity to apply the augmentation data.' }),
    relatedEntityType: z
      .enum(['event', 'attraction', 'venue'])
      .meta({ description: 'The type of the entity to apply the augmentation data.' }),
    score: z
      .float32()
      .meta({
        description:
          'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
      })
      .exactOptional(),
    source: z.string().meta({ description: 'The source where the augementation data came from' }),
    versionNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
      }),
  })
  .meta({ description: 'This class defines the Augmentation Data on the Publish API' })
  .meta({ ref: 'AugmentationData' })

export type AugmentationData = z.infer<typeof AugmentationDataSchema>

export const DateTimeZoneSchema = z
  .object({ fixed: z.boolean().default(false).exactOptional(), id: z.string().exactOptional() })
  .meta({ ref: 'DateTimeZone' })

export type DateTimeZone = z.infer<typeof DateTimeZoneSchema>

export const ChronologySchema = z
  .object({ zone: DateTimeZoneSchema.exactOptional() })
  .meta({ ref: 'Chronology' })

export type Chronology = z.infer<typeof ChronologySchema>

export const CitySchema = z
  .object({
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
  })
  .meta({ description: 'City' })
  .meta({ ref: 'City' })

export type City = z.infer<typeof CitySchema>

export const CountrySchema = z
  .object({
    countryCode: z.string().meta({ description: 'Country code (ISO 3166)' }).exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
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
  .object({})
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
    localTime: LocalTimeSchema.exactOptional(),
  })
  .meta({ description: "Event's End Dates" })
  .meta({ ref: 'EndDates' })

export type EndDates = z.infer<typeof EndDatesSchema>

export const EntitlementSchema = z
  .object({
    data: z
      .object({})
      .meta({ description: 'The actual entitlements information to add to the entity' }),
    relatedEntityId: z
      .string()
      .meta({
        description:
          'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
      })
      .exactOptional(),
    relatedEntitySource: SourceSchema.exactOptional(),
    relatedEntityType: z
      .enum(['event', 'venue', 'attraction'])
      .meta({ description: 'The type of the entity to add this entitlement to' }),
    source: z
      .literal('ticketmaster')
      .meta({ description: 'Source of the extension, where it came from' }),
    versionNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Version of the entitlements. Version is to prevent to override an entitlements with an older one',
      })
      .exactOptional(),
  })
  .meta({ description: 'This class defines an entitlement data on the Publish API' })
  .meta({ ref: 'Entitlement' })

export type Entitlement = z.infer<typeof EntitlementSchema>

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
        description: 'Boolean flag to indicate whether or not the event has no specific time',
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

export const StateSchema = z
  .object({
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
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
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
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

export const PromoterSchema = z
  .object({
    descriptions: z
      .record(z.string(), z.string())
      .meta({
        description: 'Description of the promoter - multi-lingual fields',
        examples: ['en-us: description'],
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Id of the promoter' }).exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Name of the promoter - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Promoter' })
  .meta({ ref: 'Promoter' })

export type Promoter = z.infer<typeof PromoterSchema>

export const PublicVisibilitySchema = z
  .object({
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The end of the public visibility. The date and time when the event will be public visible',
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start of the public visibility. The date and time when the event will be public visible',
      })
      .exactOptional(),
    visible: z
      .boolean()
      .default(false)
      .meta({ description: 'True if you want to have the event visible in the discovery API' })
      .exactOptional(),
  })
  .meta({
    description: 'The class defines the public visibility period on the Discovery/Publish API.',
  })
  .meta({ ref: 'PublicVisibility' })

export type PublicVisibility = z.infer<typeof PublicVisibilitySchema>

export const PresaleSchema = z
  .object({
    descriptions: z
      .record(z.string(), z.string())
      .meta({
        description: 'Description of the presale - multi-lingual fields',
        examples: ['en-us: description'],
      })
      .exactOptional(),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Presale's end dates. The date and time when the presale will end" })
      .exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Name of the presale - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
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

export const VenueBoxOfficeInfoSchema = z
  .object({
    acceptedPaymentDetails: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue box office accepted payment details - multi-lingual fields',
        examples: ['en-us:paymentDetails'],
      })
      .exactOptional(),
    openHoursDetails: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue box office opening hours - multi-lingual fields',
        examples: ['en-us:openHours'],
      })
      .exactOptional(),
    phoneNumberDetails: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue box office phone number - multi-lingual fields',
        examples: ['en-us:phoneNumbers'],
      })
      .exactOptional(),
    willCallDetails: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue box office will call details - multi-lingual fields',
        examples: ['en-us:willCall'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Venue box office information' })
  .meta({ ref: 'VenueBoxOfficeInfo' })

export type VenueBoxOfficeInfo = z.infer<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = z
  .object({
    childRules: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue children rules - multi-lingual fields',
        examples: ['en-us: rule'],
      })
      .exactOptional(),
    generalRules: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue general rules - multi-lingual fields',
        examples: ['en-us: rule'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Venue general information' })
  .meta({ ref: 'VenueGeneralInfo' })

export type VenueGeneralInfo = z.infer<typeof VenueGeneralInfoSchema>

export const MarketSchema = z
  .object({ id: z.string().meta({ description: "Market's id" }).exactOptional() })
  .meta({ description: 'Market' })
  .meta({ ref: 'Market' })

export type Market = z.infer<typeof MarketSchema>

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

export const VenueSchema = z
  .object({
    accessibleSeatingDetails: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue accessible seating details - multi-lingual fields',
        examples: ['en-us:seatingDetails'],
      })
      .exactOptional(),
    active: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
      })
      .exactOptional(),
    additionalInfos: z
      .record(z.string(), z.string())
      .meta({
        description: 'Additional informations of the entity - multi-lingual fields',
        examples: ['en-us: additionalInfo'],
      })
      .exactOptional(),
    address: AddressSchema.exactOptional(),
    boxOfficeInfo: VenueBoxOfficeInfoSchema.exactOptional(),
    city: CitySchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Default currency of ticket prices for events in this venue' })
      .exactOptional(),
    descriptions: z
      .record(z.string(), z.string())
      .meta({
        description: 'Descriptions of the entity - multi-lingual fields',
        examples: ['en-us: description'],
      })
      .exactOptional(),
    discoverable: z
      .boolean()
      .default(false)
      .meta({ description: 'True if the entity is dicoverable in discovery API' })
      .exactOptional(),
    distance: z.number().exactOptional(),
    dma: z
      .array(DmaSchema)
      .meta({ description: 'The list of associated DMAs (Designated Market Areas) of the venue' })
      .exactOptional(),
    generalInfo: VenueGeneralInfoSchema.exactOptional(),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
    markets: z.array(MarketSchema).meta({ description: 'Markets of the venue' }).exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
    parkingDetails: z
      .record(z.string(), z.string())
      .meta({
        description: 'Venue parking info - multi-lingual fields',
        examples: ['en-us:parkingDetails'],
      })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Postal code / zipcode of the venue' })
      .exactOptional(),
    references: z
      .record(z.string(), z.string())
      .meta({
        description:
          'References of this entity in an other system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      })
      .exactOptional(),
    relationships: z
      .array(RelationshipSchema)
      .meta({
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      })
      .exactOptional(),
    social: SocialSchema.exactOptional(),
    source: SourceSchema.exactOptional(),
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
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      })
      .exactOptional(),
  })
  .meta({ description: 'Venue' })
  .meta({ ref: 'Venue' })

export type Venue = z.infer<typeof VenueSchema>

export const EventSchema = z
  .object({
    active: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if the entity is active, inactive entity won't appear in Discovery API",
      })
      .exactOptional(),
    additionalInfos: z
      .record(z.string(), z.string())
      .meta({
        description: 'Additional informations of the entity - multi-lingual fields',
        examples: ['en-us: additionalInfo'],
      })
      .exactOptional(),
    attractions: z
      .array(AttractionSchema)
      .meta({ description: 'Ordered Attraction related to the event' })
      .exactOptional(),
    classifications: z
      .array(ClassificationSchema)
      .meta({ description: "Event's classifications" })
      .exactOptional(),
    dates: EventDatesSchema.exactOptional(),
    descriptions: z
      .record(z.string(), z.string())
      .meta({
        description: 'Descriptions of the entity - multi-lingual fields',
        examples: ['en-us: description'],
      })
      .exactOptional(),
    discoverable: z
      .boolean()
      .default(false)
      .meta({ description: 'True if the entity is dicoverable in discovery API' })
      .exactOptional(),
    distance: z.number().exactOptional(),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    infos: z
      .record(z.string(), z.string())
      .meta({
        description: 'Any information related to the event - multi-lingual fields',
        examples: ['en-us: info'],
      })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
    place: PlaceSchema.exactOptional(),
    pleaseNotes: z
      .record(z.string(), z.string())
      .meta({
        description: 'Any notes related to the event - multi-lingual fields',
        examples: ['en-us: note'],
      })
      .exactOptional(),
    priceRanges: z
      .array(PriceRangeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Price ranges of this event' })
      .exactOptional(),
    promoter: PromoterSchema.exactOptional(),
    publicVisibility: PublicVisibilitySchema.exactOptional(),
    references: z
      .record(z.string(), z.string())
      .meta({
        description:
          'References of this entity in an other system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      })
      .exactOptional(),
    relationships: z
      .array(RelationshipSchema)
      .meta({
        description:
          'Relationships on the entity, like if the entity is a duplicate of another one',
      })
      .exactOptional(),
    sales: EventSalesDatesSchema.exactOptional(),
    source: SourceSchema.exactOptional(),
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
    venue: VenueSchema.exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Version of the entity. Version is to avoid updated an entity with an older version',
      })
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

export const ExtensionSchema = z.object({}).meta({ ref: 'Extension' })

export type Extension = z.infer<typeof ExtensionSchema>

export const ExtensionDataSchema = z
  .object({
    data: z.object({}).meta({ description: 'The actual information to add to the entity' }),
    relatedEntityId: z
      .string()
      .meta({
        description:
          'Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided',
      })
      .exactOptional(),
    relatedEntitySource: SourceSchema.exactOptional(),
    relatedEntityType: z
      .enum(['event', 'venue', 'attraction'])
      .meta({ description: 'The type of the entity to add this extensions to' }),
    source: z.string().meta({ description: 'Source of the extension, where it came from' }),
    type: z
      .string()
      .meta({ description: 'The type of the extension. This represent the data sent' }),
    versionNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Version of the extensions. Version is to prevent to override an extension with an older one',
      })
      .exactOptional(),
  })
  .meta({ description: 'This class defines an extenstion data on the Publish API' })
  .meta({ ref: 'ExtensionData' })

export type ExtensionData = z.infer<typeof ExtensionDataSchema>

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
  .object({})
  .meta({ description: "Venue's geocode extension" })
  .meta({ ref: 'GeolocationVenueExtensions' })

export type GeolocationVenueExtensions = z.infer<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = z
  .object({})
  .meta({ description: "Venue's Host extension" })
  .meta({ ref: 'HostExtension' })

export type HostExtension = z.infer<typeof HostExtensionSchema>

export const IngestionResultSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Id of the entity ingested in the discovery api' })
      .exactOptional(),
    ignoredProperties: z
      .record(z.string(), z.object({}))
      .meta({ description: 'List properties that are ignored in the validation' })
      .exactOptional(),
    invalidProperties: z
      .record(z.string(), z.object({}))
      .meta({ description: 'List of invalid properties' })
      .exactOptional(),
    invalidValues: z
      .record(z.string(), z.object({}))
      .meta({ description: 'List of invalid values' })
      .exactOptional(),
    missingProperties: z
      .record(z.string(), z.object({}))
      .meta({
        description:
          'List of properties that should be present in your entity to ease its dicovery',
      })
      .exactOptional(),
    status: z
      .enum(['Error', 'SuccessWarning', 'Success'])
      .meta({ description: 'Status of the result' }),
    unknownProperties: z
      .record(z.string(), z.object({}))
      .meta({ description: 'List of unknown properties that will be dropped' })
      .exactOptional(),
  })
  .meta({ description: 'This class defines the IngestionResult on the Publish API' })
  .meta({ ref: 'IngestionResult' })

export type IngestionResult = z.infer<typeof IngestionResultSchema>

export const RegionRestrictionsSchema = z
  .object({
    allowed: z
      .array(z.string())
      .meta({ description: 'Restrictions based on regions' })
      .exactOptional(),
  })
  .meta({ description: 'This class defines an entitlement data on the Publish API' })
  .meta({ ref: 'RegionRestrictions' })

export type RegionRestrictions = z.infer<typeof RegionRestrictionsSchema>

export const LicensingInformationSchema = z
  .object({
    license: z.string().meta({ description: 'License name' }),
    regionRestriction: RegionRestrictionsSchema.exactOptional(),
  })
  .meta({ description: 'This class defines an entitlement data on the Publish API' })
  .meta({ ref: 'LicensingInformation' })

export type LicensingInformation = z.infer<typeof LicensingInformationSchema>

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

export const ParkingSchema = z
  .object({
    names: z
      .record(z.string(), z.string())
      .meta({
        description: 'Names of the entity - multi-lingual fields',
        examples: ['en-us: name'],
      })
      .exactOptional(),
    url: z.string().meta({ description: 'Url to the web page of the parking' }).exactOptional(),
  })
  .meta({ description: 'Parking' })
  .meta({ ref: 'Parking' })

export type Parking = z.infer<typeof ParkingSchema>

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
  .object({})
  .meta({ description: "Event's extension (ticketmaster source)" })
  .meta({ ref: 'TicketmasterEventExtensions' })

export type TicketmasterEventExtensions = z.infer<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = z
  .object({})
  .meta({ description: "Venue's extension (ticketmaster source)" })
  .meta({ ref: 'TicketmasterVenueExtensions' })

export type TicketmasterVenueExtensions = z.infer<typeof TicketmasterVenueExtensionsSchema>

export const VenueExtensionsSchema = z
  .object({})
  .meta({ description: "All Venue's extensions" })
  .meta({ ref: 'VenueExtensions' })

export type VenueExtensions = z.infer<typeof VenueExtensionsSchema>

export const VideoSchema = z
  .object({
    embedUrl: z.string().meta({ description: 'The url of the embeded video' }).exactOptional(),
    licensingInformation: LicensingInformationSchema,
    source: SourceSchema,
    url: z.string().meta({ description: 'The url of the video' }),
  })
  .meta({ description: 'This class defines an entitlement data on the Publish API' })
  .meta({ ref: 'Video' })

export type Video = z.infer<typeof VideoSchema>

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
