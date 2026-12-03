import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UrlSchema = z
  .string()
  .meta({
    description: 'Url to the individual resource.',
    examples: ['https://brain.intellifi.nl/api/foobar'],
    readOnly: true,
  })

export type Url = z.infer<typeof UrlSchema>

export const IdReadOnlySchema = z
  .string()
  .meta({
    description: 'Unique identifier for resource.',
    examples: ['5b7d6cbd7503c445552a1664'],
    readOnly: true,
  })

export type IdReadOnly = z.infer<typeof IdReadOnlySchema>

export const TimeCreatedSchema = z
  .string()
  .meta({
    description:
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
    examples: ['2018-08-30T09:51:59.737Z'],
    readOnly: true,
  })

export type TimeCreated = z.infer<typeof TimeCreatedSchema>

export const TimeLastAccessedSchema = z
  .string()
  .meta({
    description:
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
    examples: ['2018-08-30T09:51:59.737Z'],
    readOnly: true,
  })

export type TimeLastAccessed = z.infer<typeof TimeLastAccessedSchema>

export const TimeUpdatedSchema = z
  .string()
  .meta({
    description:
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
    examples: ['2018-08-30T09:51:59.737Z'],
    readOnly: true,
  })

export type TimeUpdated = z.infer<typeof TimeUpdatedSchema>

export const BlobSchema = z
  .looseObject({
    blob_key: z
      .string()
      .meta({ description: 'Unique key to the blob', examples: ['foobar'] })
      .exactOptional(),
    content_type: z
      .string()
      .meta({
        description: 'Media type of the resource. Automatically detected when not given in a POST.',
        examples: ['image/png'],
      })
      .exactOptional(),
    download_url: UrlSchema.exactOptional(),
    filename: z
      .string()
      .meta({ description: 'Filename of the blob', examples: ['Foo bar'] })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description: 'Hash of the blob',
        examples: ['50df961c6c099f778fa50647572ef21f4ef416d52f7e00e311d7dbca1a735f6a'],
        readOnly: true,
      })
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_last_accessed: TimeLastAccessedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    upload_url: UrlSchema.exactOptional(),
    url: UrlSchema.exactOptional(),
  })
  .refine((val) => ['key'].every((key) => key in val))

export type Blob = z.infer<typeof BlobSchema>

export const BootCountSchema = z
  .int()
  .meta({
    description:
      'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
    examples: [22],
    readOnly: true,
  })

export type BootCount = z.infer<typeof BootCountSchema>

export const CodeHexSchema = z
  .string()
  .meta({
    description:
      'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
    examples: ['deadbeef'],
  })

export type CodeHex = z.infer<typeof CodeHexSchema>

export const ConfigSchema = z
  .object({})
  .meta({
    description:
      'JSON object with possible settings. Refer to individual service documentation for a good overview.',
    examples: [{ foo: 'bar' }],
    readOnly: true,
  })

export type Config = z.infer<typeof ConfigSchema>

export const ConfigRequestSchema = z
  .object({})
  .meta({
    description:
      'Object containing the new configuration. This will be applied automatically when the values are valid.',
    examples: [{ foo: 'bar' }],
  })

export type ConfigRequest = z.infer<typeof ConfigRequestSchema>

export const CustomSchema = z
  .any()
  .nullable()
  .meta({
    description:
      'The `custom` value is only for your custom references, you may use it to save additional attributes. The custom value is not used in any other place. This field may contain any datatype that you like: null (default), string, integer, boolean, object etc...',
    examples: [{ foo: 'bar' }],
  })

export type Custom = z.infer<typeof CustomSchema>

export const TimeEventSchema = z
  .string()
  .meta({
    description:
      "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
    examples: ['2018-08-30T09:51:59.737Z'],
    readOnly: true,
  })

export type TimeEvent = z.infer<typeof TimeEventSchema>

export const TimeExpireSchema = z
  .string()
  .meta({
    description:
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
    examples: ['2018-08-30T09:51:59.737Z'],
    readOnly: true,
  })

export type TimeExpire = z.infer<typeof TimeExpireSchema>

export const EventTopicActionSchema = z
  .enum(['created', 'updated', 'deleted', 'disappeared', 'connection-rssi-changed'])
  .meta({
    description:
      "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
    examples: ['created'],
  })

export type EventTopicAction = z.infer<typeof EventTopicActionSchema>

export const EventTopicArgumentSchema = z
  .any()
  .meta({
    description:
      'Extra arguments may be added to a topic string, it depends on the `resource_type` and the `action` what extra arguments are added.',
    examples: [{ foo: 'bar' }],
  })

export type EventTopicArgument = z.infer<typeof EventTopicArgumentSchema>

export const EventTopicResourceTypeSchema = z
  .enum([
    'blobs',
    'items',
    'keys',
    'kvpairs',
    'locations',
    'presences',
    'services',
    'spots',
    'subscriptions',
    'users',
  ])
  .meta({
    description:
      'The The available event topic resources types on the API. Is written in its plural form.',
    examples: ['items'],
  })

export type EventTopicResourceType = z.infer<typeof EventTopicResourceTypeSchema>

export const EventSchema = z.object({
  id: IdReadOnlySchema.exactOptional(),
  payload: z
    .any()
    .meta({
      description: 'An object containing the payload, if any, of the event.',
      examples: [{ foo: 'bar' }],
    })
    .exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_event: TimeEventSchema.exactOptional(),
  time_expire: TimeExpireSchema.exactOptional(),
  topic: z
    .object({
      action: EventTopicActionSchema.exactOptional(),
      arguments: EventTopicArgumentSchema.exactOptional(),
      resource_id: IdReadOnlySchema.exactOptional(),
      resource_type: EventTopicResourceTypeSchema.exactOptional(),
      resource_url: UrlSchema.exactOptional(),
    })
    .exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const GeoCoordsSchema = z
  .object({
    lat: z.number().meta({ description: 'Latitude angle in degrees' }).exactOptional(),
    lng: z.number().meta({ description: 'Longitude angle in degrees' }).exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
  })
  .meta({
    description:
      'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  })

export type GeoCoords = z.infer<typeof GeoCoordsSchema>

export const GeoCoordsReadOnlySchema = z
  .object({
    lat: z
      .number()
      .meta({ description: 'Latitude angle in degrees', readOnly: true })
      .exactOptional(),
    lng: z
      .number()
      .meta({ description: 'Longitude angle in degrees', readOnly: true })
      .exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
  })
  .meta({
    description:
      'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
    readOnly: true,
  })

export type GeoCoordsReadOnly = z.infer<typeof GeoCoordsReadOnlySchema>

export const IdSchema = z
  .string()
  .meta({ description: 'Unique identifier for resource.', examples: ['5b7d6cbd7503c445552a1664'] })

export type Id = z.infer<typeof IdSchema>

export const IsOnlineSchema = z
  .boolean()
  .meta({
    description: 'Whether or not this resource is actively connected to the Brain.',
    examples: [true],
    readOnly: true,
  })

export type IsOnline = z.infer<typeof IsOnlineSchema>

export const LabelSchema = z
  .string()
  .meta({
    description:
      'A name or a label for this resource. This is used in the user interface, may be empty.',
    examples: ['Foo Bar'],
  })

export type Label = z.infer<typeof LabelSchema>

export const LocationRequestSchema = z
  .string()
  .meta({
    description:
      'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
    examples: ['5b7d6cbd7503c445552a1664'],
  })

export type LocationRequest = z.infer<typeof LocationRequestSchema>

export const MetadataSchema = z
  .object({})
  .meta({
    description:
      'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
    examples: [{ foo: 'bar' }],
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const ItemUpdateSchema = z.object({
  config_request: ConfigRequestSchema.exactOptional(),
  custom: CustomSchema.exactOptional(),
  label: LabelSchema.exactOptional(),
  location_request: LocationRequestSchema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
})

export type ItemUpdate = z.infer<typeof ItemUpdateSchema>

export const MoveCountSchema = z
  .int()
  .meta({
    description:
      "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
    examples: [4523],
    readOnly: true,
  })

export type MoveCount = z.infer<typeof MoveCountSchema>

export const ItemProtocolSchema = z
  .enum(['altbeacon', 'uniwear', 'nfc', 'generic', 'eddystone', 'epcgen2', 'ibeacon', 'nanoble'])
  .meta({
    description: 'Type of protocol that was used to decode this item.',
    examples: ['epcgen2'],
  })

export type ItemProtocol = z.infer<typeof ItemProtocolSchema>

export const ListOfSetIdsSchema = z
  .array(IdReadOnlySchema)
  .meta({ description: 'List of set ids', readOnly: true })

export type ListOfSetIds = z.infer<typeof ListOfSetIdsSchema>

export const TechnologySchema = z
  .enum(['bluetooth', 'optical', 'rfid'])
  .meta({
    description: 'Type of technology that was used to detect this item.',
    examples: ['rfid'],
  })

export type Technology = z.infer<typeof TechnologySchema>

export const TimeMovedSchema = z
  .string()
  .meta({
    description:
      'Last time this item moved. This is the last time that the location for this item was changed.',
    examples: ['2018-08-30T09:51:59.737Z'],
    readOnly: true,
  })

export type TimeMoved = z.infer<typeof TimeMovedSchema>

export const ItemTypeSchema = z
  .enum(['barcode', 'bluetitan', 'gbtag', 'relay', 'smarttag', 'tag'])
  .meta({ description: 'Type of item.', examples: ['tag'] })

export type ItemType = z.infer<typeof ItemTypeSchema>

export const LocationSchema = z
  .object({
    custom: CustomSchema.exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    label: LabelSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    url: UrlSchema.exactOptional(),
  })
  .meta({ readOnly: true })

export type Location = z.infer<typeof LocationSchema>

export const ItemSchema = z.intersection(
  z.intersection(
    ItemUpdateSchema,
    z.object({
      code_hex: CodeHexSchema.exactOptional(),
      geo_coords: GeoCoordsReadOnlySchema.exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      is_present: z
        .boolean()
        .meta({
          description:
            "Is this item actively detected in one of the zones at this moment? True when it is, false if it's not.",
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      move_count: MoveCountSchema.exactOptional(),
      protocol: ItemProtocolSchema.exactOptional(),
      sets: ListOfSetIdsSchema.exactOptional(),
      technology: TechnologySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_last_present: z
        .string()
        .meta({
          description: 'Last time the item was present.',
          examples: ['2018-08-30T09:51:59.737Z'],
          readOnly: true,
        })
        .exactOptional(),
      time_moved: TimeMovedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      type: ItemTypeSchema.exactOptional(),
      url: UrlSchema.exactOptional(),
    }),
  ),
  z.xor([
    z.object({
      location: LocationSchema.meta({
        description:
          "Reference to the location resource where the item is located. Or, if the item is out of reach, the last known location. Only returned when populate is set to 'location'",
      }).exactOptional(),
    }),
    z.object({ location_id: IdReadOnlySchema.exactOptional() }),
    z.object({ location_url: UrlSchema.exactOptional() }),
  ]),
)

export type Item = z.infer<typeof ItemSchema>

export const ItemListSchema = z.object({
  custom: CustomSchema.exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  label: LabelSchema.exactOptional(),
  list: UrlSchema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  sha1: z
    .string()
    .meta({
      description: 'The sha1 checksum of the list. This will change when the list is mutated.',
      readOnly: true,
    })
    .exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  total: z
    .int()
    .meta({ description: 'Total amount of items in this set', examples: [2], readOnly: true })
    .exactOptional(),
})

export type ItemList = z.infer<typeof ItemListSchema>

export const KeySchema = z.object({
  id: IdReadOnlySchema.exactOptional(),
  is_read_only: z
    .boolean()
    .meta({ description: 'Whether or not this key can only read and not write.' })
    .exactOptional(),
  label: z.string().meta({ description: 'Custom label for this API key.' }).exactOptional(),
  secret: z
    .string()
    .meta({
      description: 'The secret token for authentication.',
      examples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'],
      readOnly: true,
    })
    .exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type Key = z.infer<typeof KeySchema>

export const KeyValuePairUpdateSchema = z.object({
  kv_value: z
    .any()
    .nullable()
    .meta({ description: 'The value of the key value pair.', examples: ['all the bars'] })
    .exactOptional(),
})

export type KeyValuePairUpdate = z.infer<typeof KeyValuePairUpdateSchema>

export const KeyValuePairSchema = z.intersection(
  KeyValuePairUpdateSchema,
  z.object({
    id: IdReadOnlySchema.exactOptional(),
    kv_key: z
      .string()
      .meta({ description: 'Unique identifier for the value.', examples: ['foo'] })
      .exactOptional(),
    kv_value: z
      .any()
      .nullable()
      .meta({ description: 'The value of the key value pair.', examples: ['all the bars'] })
      .exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    url: UrlSchema.exactOptional(),
  }),
)

export type KeyValuePair = z.infer<typeof KeyValuePairSchema>

export const ListOfItemIdsSchema = z
  .array(IdReadOnlySchema)
  .meta({ description: 'List of item ids' })

export type ListOfItemIds = z.infer<typeof ListOfItemIdsSchema>

export const RuleEnabledSchema = z
  .boolean()
  .meta({
    description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
    examples: [true],
  })

export type RuleEnabled = z.infer<typeof RuleEnabledSchema>

export const LocationRuleParametersSchema = z
  .object({})
  .meta({
    description:
      'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
  })

export type LocationRuleParameters = z.infer<typeof LocationRuleParametersSchema>

export const LocationRuleTypeSchema = z
  .enum(['allow', 'disallow', 'disappeared', 'debounce'])
  .meta({
    description:
      'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
  })

export type LocationRuleType = z.infer<typeof LocationRuleTypeSchema>

export const LocationRuleSchema = z.object({
  conditions: z
    .union([
      z.xor([
        z.object({
          from_location: LocationSchema.meta({
            description: 'Rule applies to moves at or away from this location.',
          }).exactOptional(),
        }),
        z.object({ from_location_id: IdReadOnlySchema.exactOptional() }),
        z.object({ from_location_url: UrlSchema.exactOptional() }),
      ]),
      z.xor([
        z.object({
          to_location: LocationSchema.meta({
            description: 'Rule applies to moves towards this location.',
          }).exactOptional(),
        }),
        z.object({ to_location_id: IdReadOnlySchema.exactOptional() }),
        z.object({ to_location_url: UrlSchema.exactOptional() }),
      ]),
    ])
    .meta({
      description:
        'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location.',
    })
    .exactOptional(),
  enabled: RuleEnabledSchema.exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  label: LabelSchema.exactOptional(),
  parameters: LocationRuleParametersSchema.exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  type: LocationRuleTypeSchema.exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type LocationRule = z.infer<typeof LocationRuleSchema>

export const LocationRuleUpdateSchema = z.object({
  conditions: z
    .object({ from_location: IdSchema.exactOptional(), to_location: IdSchema.exactOptional() })
    .meta({
      description:
        'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
    })
    .exactOptional(),
  enabled: RuleEnabledSchema.exactOptional(),
  label: LabelSchema.exactOptional(),
  parameters: LocationRuleParametersSchema.exactOptional(),
  type: LocationRuleTypeSchema.exactOptional(),
})

export type LocationRuleUpdate = z.infer<typeof LocationRuleUpdateSchema>

export const NameSchema = z
  .string()
  .meta({
    description: 'Human readable name for the resource.',
    examples: ['Foo Bar'],
    readOnly: true,
  })

export type Name = z.infer<typeof NameSchema>

export const ProximitySchema = z
  .enum(['far', 'near', 'immediate'])
  .meta({
    description:
      "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
    examples: ['immediate'],
  })

export type Proximity = z.infer<typeof ProximitySchema>

export const PresenceSchema = z.object({
  id: IdReadOnlySchema.exactOptional(),
  item: ItemSchema.exactOptional(),
  item_id: IdReadOnlySchema.exactOptional(),
  item_url: UrlSchema.exactOptional(),
  location: LocationSchema.exactOptional(),
  location_id: IdReadOnlySchema.exactOptional(),
  location_url: UrlSchema.exactOptional(),
  proximity: ProximitySchema.exactOptional(),
  technology: TechnologySchema.exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type Presence = z.infer<typeof PresenceSchema>

export const RequestCounterSchema = z
  .int()
  .meta({
    description: 'The total number of HTTP requests that this resource has done.',
    examples: [73807],
    readOnly: true,
  })

export type RequestCounter = z.infer<typeof RequestCounterSchema>

export const ResponseDefaultResourceSchema = z.object({
  resource: z
    .object({ id: IdReadOnlySchema.exactOptional(), url: UrlSchema.exactOptional() })
    .exactOptional(),
  status: z
    .int()
    .meta({ description: 'Status code', examples: [200] })
    .exactOptional(),
})

export type ResponseDefaultResource = z.infer<typeof ResponseDefaultResourceSchema>

export const ResponseEnvelopeSchema = z.object({
  count: z
    .int()
    .meta({
      description:
        'The maximum number of items in the response (as set in the query or by default).',
      examples: [293401],
    })
    .exactOptional(),
  count_current: z
    .int()
    .meta({ description: 'The maximum number of items available to return.', examples: [100] })
    .exactOptional(),
  is_limited: z
    .boolean()
    .meta({
      description: 'Becomes false when the number of results is smaller than limit.',
      examples: [true],
    })
    .exactOptional(),
  next_url: z
    .string()
    .meta({
      description: 'URL to the next page of items. ( null if none)',
      examples: ['https://brain.intellifi.nl/api/items?before_id=5b599c427503c44239cf0399'],
    })
    .exactOptional(),
  query_duration_ms: z
    .int()
    .meta({
      description: 'Amount of time, in milliseconds, the request needed to complete.',
      examples: [42],
    })
    .exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type ResponseEnvelope = z.infer<typeof ResponseEnvelopeSchema>

export const ResponseListResourceSchema = z.object({
  status: z
    .int()
    .meta({ description: 'Status code', examples: [200] })
    .exactOptional(),
  total: z
    .int()
    .meta({ description: 'Total items in the list', examples: [2] })
    .exactOptional(),
})

export type ResponseListResource = z.infer<typeof ResponseListResourceSchema>

export const RestartRequestSchema = z
  .boolean()
  .meta({
    description: 'Set this to `true` to send a reset request for the specific resource.',
    examples: [true],
  })

export type RestartRequest = z.infer<typeof RestartRequestSchema>

export const SensesSchema = z
  .object({})
  .meta({
    description:
      'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
    examples: [{ foo: 'bar' }],
    readOnly: true,
  })

export type Senses = z.infer<typeof SensesSchema>

export const SensesRequestSchema = z
  .object({})
  .meta({
    description:
      'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
    examples: [{ foo: 'bar' }],
  })

export type SensesRequest = z.infer<typeof SensesRequestSchema>

export const SerialNumberSchema = z
  .int()
  .meta({
    description:
      "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
    examples: [1337],
    readOnly: true,
  })

export type SerialNumber = z.infer<typeof SerialNumberSchema>

export const VersionSchema = z
  .string()
  .meta({
    description: 'Current running version of the resource.',
    examples: ['1.2.3'],
    readOnly: true,
  })

export type Version = z.infer<typeof VersionSchema>

export const ServiceSchema = z.object({
  boot_count: BootCountSchema.exactOptional(),
  config: ConfigSchema.exactOptional(),
  config_request: ConfigRequestSchema.exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  name: NameSchema.exactOptional(),
  restart_request: RestartRequestSchema.exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  url: UrlSchema.exactOptional(),
  version: VersionSchema.exactOptional(),
})

export type Service = z.infer<typeof ServiceSchema>

export const SpotBaseSchema = z.object({
  antenna_report_locations: z
    .array(
      z.object({
        antenna_number: z
          .int()
          .meta({ description: 'Antenna number', examples: [1] })
          .exactOptional(),
        report_location: LocationSchema.exactOptional(),
        report_location_id: IdReadOnlySchema.exactOptional(),
        report_location_url: UrlSchema.exactOptional(),
      }),
    )
    .meta({
      description:
        'You may configure this field to an object which couples individual antenna ports to locations.',
    })
    .exactOptional(),
  config: ConfigSchema.exactOptional(),
  config_request: ConfigRequestSchema.exactOptional(),
  geo_coords: GeoCoordsSchema.exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  is_online: IsOnlineSchema.exactOptional(),
  request_counter: RequestCounterSchema.exactOptional(),
  senses: SensesSchema.exactOptional(),
  senses_request: SensesRequestSchema.exactOptional(),
  serial_number: SerialNumberSchema.exactOptional(),
  status: z
    .any()
    .meta({
      description:
        'An object with specific information about the spot, directly send by the spot itself when the connection is created.',
      examples: [{ foo: 'bar' }],
      readOnly: true,
    })
    .exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type SpotBase = z.infer<typeof SpotBaseSchema>

export const SpotGetSchema = z.intersection(
  SpotBaseSchema,
  z.xor([
    z.object({ report_location: LocationSchema.exactOptional() }),
    z.object({ report_location_id: IdReadOnlySchema.exactOptional() }),
    z.object({ report_location_url: UrlSchema.exactOptional() }),
  ]),
)

export type SpotGet = z.infer<typeof SpotGetSchema>

export const SpotListSchema = z.object({
  custom: CustomSchema.exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  label: LabelSchema.exactOptional(),
  list: UrlSchema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  total: z
    .int()
    .meta({ description: 'Total amount of spots in this set', examples: [2], readOnly: true })
    .exactOptional(),
})

export type SpotList = z.infer<typeof SpotListSchema>

export const SpotSetBaseSchema = z.object({
  created_by: z
    .string()
    .meta({
      description:
        "Who was responsible for the creation of this spot list. Value determines who's allowed to manages this object.",
      readOnly: true,
    })
    .exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  setid: z
    .int()
    .min(0)
    .max(255)
    .meta({ description: 'Spot set unique identifier. Must be unique within a single device' })
    .exactOptional(),
  spot_id: IdReadOnlySchema.exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
})

export type SpotSetBase = z.infer<typeof SpotSetBaseSchema>

export const SpotSetTypeAnySchema = z.object({
  type: z
    .literal('any')
    .meta({ description: 'Spot set type `any`; A wildcard that matches all type of items' })
    .exactOptional(),
})

export type SpotSetTypeAny = z.infer<typeof SpotSetTypeAnySchema>

export const SpotSetTypeAreacodeSchema = z.object({
  area_code: z.int32().min(1).meta({ description: 'Area Code' }).exactOptional(),
  type: z
    .literal('areacode')
    .meta({
      description:
        'Spot set type `areacode`; Matches Item with the same Area Code as specified by this set',
    })
    .exactOptional(),
})

export type SpotSetTypeAreacode = z.infer<typeof SpotSetTypeAreacodeSchema>

export const SpotSetTypeCodelengthSchema = z.object({
  length_bits: z
    .int32()
    .min(1)
    .meta({ description: 'The length of the item code in bits' })
    .exactOptional(),
  type: z
    .literal('codelength')
    .meta({
      description:
        'Spot set type `codelength`; Matches all Item codes that have the exact same length in bits as specified by this value',
    })
    .exactOptional(),
})

export type SpotSetTypeCodelength = z.infer<typeof SpotSetTypeCodelengthSchema>

export const SpotSetTypeCodemaskSchema = z.object({
  code: z.string().min(2).max(84).meta({ description: 'Item code' }).exactOptional(),
  mask: z
    .string()
    .min(2)
    .max(84)
    .meta({ description: 'Mask which part of the code should match.' })
    .exactOptional(),
  type: z
    .literal('codemask')
    .meta({
      description:
        'Spot set type `codemask`; Matches all Items that return true as a result of using the following equation ((Item.code & Item.mask) == (Set.code & Set.mask)).',
    })
    .exactOptional(),
})

export type SpotSetTypeCodemask = z.infer<typeof SpotSetTypeCodemaskSchema>

export const SpotSetTypeCoderangeSchema = z.object({
  end: z.string().min(2).max(84).meta({ description: 'End of the code range' }).exactOptional(),
  start: z.string().min(2).max(84).meta({ description: 'Start of the code range' }).exactOptional(),
  type: z
    .literal('coderange')
    .meta({
      description:
        'Spot set type `coderange`; Matches all Items codes if within specified range as specified by this set',
    })
    .exactOptional(),
})

export type SpotSetTypeCoderange = z.infer<typeof SpotSetTypeCoderangeSchema>

export const SpotSetTypeExtendedSchema = z.object({
  key: z
    .string()
    .min(1)
    .max(32)
    .meta({ description: 'Extended data property key' })
    .exactOptional(),
  operator: z
    .enum(['gt', 'gte', 'eq', 'in', 'ne', 'lt', 'lte', 'starts', 'ends'])
    .meta({ description: 'Operator' })
    .exactOptional(),
  type: z
    .literal('extended')
    .meta({
      description:
        'Spot set type `extended`; Items that have the extended property (key) and match the requirement for value using the specified operator, as specified by this set',
    })
    .exactOptional(),
  value: z
    .xor([
      z.string().min(2).max(100),
      z.string().min(1).max(100),
      z.float32(),
      z.int32(),
      z.boolean(),
    ])
    .meta({ description: 'Extended data property value.' })
    .exactOptional(),
})

export type SpotSetTypeExtended = z.infer<typeof SpotSetTypeExtendedSchema>

export const SpotSetTypeListSchema = z.object({
  itemlist_id: IdSchema.exactOptional(),
  limit: z
    .int32()
    .min(1)
    .max(2000)
    .meta({ description: 'Number, list limit, default `1000` if not specified.' })
    .exactOptional(),
  mutation: z
    .string()
    .meta({
      description:
        'Last mutation that was synchronized to the device. This is used for internal synchronization between the device and the server.',
      readOnly: true,
    })
    .exactOptional(),
  restrictions: z
    .object({
      allow_server_edit: z
        .boolean()
        .meta({ description: 'Server can change this set.' })
        .exactOptional(),
      allow_spot_edit: z
        .boolean()
        .meta({
          description:
            'Spots can change set, differences from the brain server will be merged with the device',
        })
        .exactOptional(),
    })
    .meta({ description: 'Restrict changes spot and brain.' })
    .exactOptional(),
  sha1: z
    .string()
    .meta({
      description: 'The sha1 checksum of the list. This will change when the list is mutated.',
      readOnly: true,
    })
    .exactOptional(),
  total: z
    .int()
    .meta({ description: 'Total amount of items in this set', examples: [2], readOnly: true })
    .exactOptional(),
  type: z
    .literal('list')
    .meta({
      description:
        'Spot set type `list`; List of items. Matches this set if Item is part of this list.',
    })
    .exactOptional(),
})

export type SpotSetTypeList = z.infer<typeof SpotSetTypeListSchema>

export const SpotSetTypeProtocolSchema = z.object({
  item_protocol: ItemProtocolSchema.exactOptional(),
  type: z
    .literal('protocol')
    .meta({
      description:
        'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
    })
    .exactOptional(),
})

export type SpotSetTypeProtocol = z.infer<typeof SpotSetTypeProtocolSchema>

export const SpotSetTypeTechnologySchema = z.object({
  item_technology: TechnologySchema.exactOptional(),
  type: z
    .literal('technology')
    .meta({
      description:
        'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
    })
    .exactOptional(),
})

export type SpotSetTypeTechnology = z.infer<typeof SpotSetTypeTechnologySchema>

export const SpotSetTypeTypeSchema = z.object({
  item_type: ItemTypeSchema.exactOptional(),
  type: z
    .literal('type')
    .meta({
      description:
        'Spot set type `type`; Matches Items with the same Type as specified by this set.',
    })
    .exactOptional(),
})

export type SpotSetTypeType = z.infer<typeof SpotSetTypeTypeSchema>

export const SpotSetSchema = z.intersection(
  SpotSetBaseSchema,
  z.xor([
    SpotSetTypeAnySchema,
    SpotSetTypeAreacodeSchema,
    SpotSetTypeCodelengthSchema,
    SpotSetTypeCodemaskSchema,
    SpotSetTypeCoderangeSchema,
    SpotSetTypeExtendedSchema,
    SpotSetTypeListSchema,
    SpotSetTypeProtocolSchema,
    SpotSetTypeTechnologySchema,
    SpotSetTypeTypeSchema,
  ]),
)

export type SpotSet = z.infer<typeof SpotSetSchema>

export const SpotSetCreateSchema = z.intersection(
  SpotSetBaseSchema,
  z.xor([
    SpotSetTypeAreacodeSchema,
    SpotSetTypeCodelengthSchema,
    SpotSetTypeCodemaskSchema,
    SpotSetTypeCoderangeSchema,
    SpotSetTypeExtendedSchema,
    SpotSetTypeListSchema,
    SpotSetTypeProtocolSchema,
    SpotSetTypeTechnologySchema,
    SpotSetTypeTypeSchema,
  ]),
)

export type SpotSetCreate = z.infer<typeof SpotSetCreateSchema>

export const SpotSetUpdateSchema = z.object({
  delete: z
    .boolean()
    .meta({
      description:
        'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
    })
    .exactOptional(),
})

export type SpotSetUpdate = z.infer<typeof SpotSetUpdateSchema>

export const SpotUpdateSchema = z.intersection(
  SpotBaseSchema,
  z.object({ report_location: IdSchema.exactOptional() }),
)

export type SpotUpdate = z.infer<typeof SpotUpdateSchema>

export const SubscriptionSchema = z.object({
  custom: CustomSchema.exactOptional(),
  database_hold_time_h: z
    .int()
    .meta({
      description:
        'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
      examples: [2],
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Additional field to add some notes about this subscription.',
      examples: ['Item events'],
    })
    .exactOptional(),
  events_url: UrlSchema.exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  populate_events: z
    .boolean()
    .meta({
      description:
        'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
    })
    .exactOptional(),
  target_delivery_last_failure: z
    .object({})
    .meta({
      description:
        'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
      readOnly: true,
    })
    .exactOptional(),
  target_delivery_status: z
    .object({})
    .meta({
      description:
        'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
      readOnly: true,
    })
    .exactOptional(),
  target_retry: z
    .boolean()
    .meta({
      description:
        'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
    })
    .exactOptional(),
  target_url: z
    .string()
    .meta({
      description:
        "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
    })
    .exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeUpdatedSchema.exactOptional(),
  topic_filter: z
    .string()
    .meta({
      description:
        'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
      examples: ['items/#'],
    })
    .exactOptional(),
  url: UrlSchema.exactOptional(),
  verify_target_certificate: z
    .boolean()
    .meta({
      description:
        'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
    })
    .exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const UserSchema = z.object({
  email: z
    .string()
    .meta({ description: 'Email address', examples: ['user@intellifi.nl'] })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ description: 'First name', examples: ['Foo'] })
    .exactOptional(),
  id: IdReadOnlySchema.exactOptional(),
  is_admin: z
    .boolean()
    .meta({ description: 'Whether or not this is an administrator.' })
    .exactOptional(),
  is_locked: z
    .boolean()
    .meta({ description: "Whether or not this user is locked and can't change the password." })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'Last name', examples: ['Bar'] })
    .exactOptional(),
  password: z
    .string()
    .meta({ description: 'Password of the user', examples: ['password1'], writeOnly: true })
    .exactOptional(),
  time_created: TimeCreatedSchema.exactOptional(),
  time_updated: TimeCreatedSchema.exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AfterParamsSchema = z.iso.datetime({ offset: true })
export const AfterCodeParamsSchema = z.string()
export const AfterIdParamsSchema = z.string()
export const BeforeParamsSchema = z.string()
export const BeforeCodeParamsSchema = z.string()
export const BeforeIdParamsSchema = z.string()
export const CodeHexParamsSchema = CodeHexSchema
export const FromParamsSchema = z.string()
export const FromCodeParamsSchema = z.string()
export const FromIdParamsSchema = z.string()
export const IdParamsSchema = IdReadOnlySchema
export const IdOnlyParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.stringbool().default(false),
)
export const IsOnlineParamsSchema = IsOnlineSchema
export const IsPresentParamsSchema = z.stringbool()
export const ItemParamsSchema = IdReadOnlySchema
export const LabelParamsSchema = LabelSchema
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(100)
export const LocationParamsSchema = IdReadOnlySchema
export const LocationRuleTypeParamsSchema = LocationRuleTypeSchema
export const MetadataParamsSchema = z.string()
export const MoveCountParamsSchema = MoveCountSchema
export const NameParamsSchema = NameSchema
export const PathIdParamsSchema = z.string()
export const PopulateParamsSchema = z.string()
export const ProtocolParamsSchema = ItemProtocolSchema
export const ProximityParamsSchema = ProximitySchema
export const RequestCounterParamsSchema = RequestCounterSchema
export const ResultsOnlyParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.stringbool().default(false),
)
export const RuleEnabledParamsSchema = RuleEnabledSchema
export const SelectParamsSchema = z.string()
export const SerialNumberParamsSchema = SerialNumberSchema
export const SetsParamsSchema = IdReadOnlySchema
export const SortParamsSchema = z.string().default('-id')
export const TechnologyParamsSchema = TechnologySchema
export const TextParamsSchema = z.string()
export const TimeCreatedParamsSchema = TimeCreatedSchema
export const TimeEventParamsSchema = TimeExpireSchema
export const TimeExpireParamsSchema = TimeExpireSchema
export const TimeLastPresentParamsSchema = z.string()
export const TimeMovedParamsSchema = TimeMovedSchema
export const TimeUpdatedParamsSchema = TimeUpdatedSchema
export const TimeoutSParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const TopicActionParamsSchema = EventTopicActionSchema
export const TopicResourceParamsSchema = IdReadOnlySchema
export const TopicResourceTypeParamsSchema = EventTopicResourceTypeSchema
export const TypeParamsSchema = ItemTypeSchema
export const UntilParamsSchema = z.string()
export const UntilCodeParamsSchema = z.string()
export const UntilIdParamsSchema = z.string()

export const CookieSidSecurityScheme = {
  description:
    "This [session cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)\nwill be set after a successful graphical front-end login into the Brain.\nAuthentication via this method is particularly useful for using the API manually via the\n'[tryitout](./tryitout)' tool or by browsing the API using some JSON viewer browser extension.\nA [same-origin policy](https://en.wikipedia.org/wiki/Same-origin_policy) is enforced for cookie authentication.\nTherefore applications accessing the API outside of the Brain, are not\nallowed to be authenticated via this cookie.\n\nSome endpoints, mainly `users` and `keys` can only be used when\nauthenticated via an administrative account using a Cookie. This means\nthat these endpoints can only be used when logged in into the Graphical\nfront-end of the Brain.\n",
  in: 'cookie',
  name: 'brain.sid',
  type: 'apiKey',
}
export const HeaderApiKeySecurityScheme = {
  description:
    'Applications are required to provide an API key with every HTTP request\nto the Web API.\n',
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
}
export const QueryApiKeySecurityScheme = {
  description:
    'Applications are required to provide an API key with every HTTP request\nto the Web API.\n',
  in: 'query',
  name: 'key',
  type: 'apiKey',
}

export const ItemListRequestBody = {
  content: { 'application/json': { schema: ItemListSchema } },
  description: 'A JSON object containing item list information',
  required: true,
}
export const KeyRequestBody = {
  content: { 'application/json': { schema: KeySchema } },
  description: 'A JSON object containing key information',
  required: true,
}
export const LocationRequestBody = {
  content: { 'application/json': { schema: LocationSchema } },
  description: 'A JSON object containing location information',
  required: true,
}
export const SpotListRequestBody = {
  content: { 'application/json': { schema: SpotListSchema } },
  description: 'A JSON object containing spot list information',
  required: true,
}
export const SpotSetRequestBody = {
  content: { 'application/json': { schema: SpotSetCreateSchema } },
  description: 'A JSON object containing spot set information',
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: SubscriptionSchema } },
  description: 'A JSON object containing sibscription information',
  required: true,
}
export const UserRequestBody = {
  content: { 'application/json': { schema: UserSchema } },
  description: 'A JSON object containing user information',
  required: true,
}

export const _200OkDeleteResponse = {
  content: { 'application/json': { schema: ResponseDefaultResourceSchema } },
  description: 'A JSON object containing the deleted resource',
}
export const _200OkDeleteListResponse = {
  content: { 'application/json': { schema: ResponseListResourceSchema } },
  description: 'A JSON object containing the status and the total amount of items in the list',
}
export const _200OkPutResponse = {
  content: { 'application/json': { schema: ResponseDefaultResourceSchema } },
  description: 'A JSON object containing the modified resource',
}
export const OkPostResponse = {
  content: { 'application/json': { schema: ResponseDefaultResourceSchema } },
  description: 'A JSON object containing the newly added resource',
}
export const OkPostListResponse = {
  content: { 'application/json': { schema: ResponseListResourceSchema } },
  description:
    'A JSON object containing the status and the total amount of items in the newly added list',
}

export const getAuthinfoHandler = defineHandler({
  response: z.object({
    api_key_id: z
      .string()
      .meta({
        description:
          'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
        examples: ['5b7d6cbd7503c445552a1664'],
      })
      .exactOptional(),
    auth_method: z
      .enum(['user_session', 'internal', 'static_api_key'])
      .meta({ description: 'What kind of authentication was used' })
      .exactOptional(),
    authenticated: z
      .boolean()
      .meta({ description: 'Whether or not you are authenticated' })
      .exactOptional(),
    permissions: z
      .object({
        mutate: z
          .boolean()
          .meta({ description: 'Whether or not this session can mutate resources' })
          .exactOptional(),
      })
      .exactOptional(),
    url: UrlSchema.exactOptional(),
    user_id: z
      .string()
      .meta({
        description:
          'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
        examples: ['5b7d6cbd7503c445552a1664'],
      })
      .exactOptional(),
  }),
})

export const getBlobsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    hash: z.string().exactOptional(),
    blob_key: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    filename: z.string().exactOptional(),
    time_last_accessed: z.string().exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(BlobSchema).exactOptional() }),
  ),
})

export const postBlobsHandler = defineHandler({
  json: BlobSchema,
  response: ResponseDefaultResourceSchema,
})

export const getBlobsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BlobSchema,
})

export const deleteBlobsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getBlobsIdDownloadFilenameHandler = defineHandler({
  param: z.object({ id: z.string(), filename: z.string() }),
})

export const postBlobsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({ file: z.file().exactOptional() }),
})

export const getEventsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    'topic.resource_type': EventTopicResourceTypeSchema.exactOptional(),
    'topic.action': EventTopicActionSchema.exactOptional(),
    'topic.resource': IdReadOnlySchema.exactOptional(),
    time_event: TimeExpireSchema.exactOptional(),
    time_expire: TimeExpireSchema.exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(EventSchema).exactOptional() }),
  ),
})

export const getEventsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EventSchema,
})

export const getItemsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    after_code: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    before_code: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    from_code: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    until_code: z.string().exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    code_hex: CodeHexSchema.exactOptional(),
    is_present: z.stringbool().exactOptional(),
    label: LabelSchema.exactOptional(),
    location: IdReadOnlySchema.exactOptional(),
    metadata: z.string().exactOptional(),
    move_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
        examples: [4523],
        readOnly: true,
      })
      .exactOptional(),
    protocol: ItemProtocolSchema.exactOptional(),
    sets: IdReadOnlySchema.exactOptional(),
    technology: TechnologySchema.exactOptional(),
    text: z.string().exactOptional(),
    time_last_present: z.string().exactOptional(),
    time_moved: TimeMovedSchema.exactOptional(),
    type: ItemTypeSchema.exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(ItemSchema).exactOptional() }),
  ),
})

export const postItemsHandler = defineHandler({
  json: ItemSchema,
  response: ResponseDefaultResourceSchema,
})

export const getItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ItemSchema,
})

export const putItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ItemUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getKeysHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    secret: z.string().exactOptional(),
    label: z.string().exactOptional(),
    is_read_only: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(KeySchema).exactOptional() }),
  ),
})

export const postKeysHandler = defineHandler({
  json: KeySchema,
  response: ResponseDefaultResourceSchema,
})

export const getKeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: KeySchema,
})

export const putKeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: KeySchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteKeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getKvpairsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    kv_key: z.string().exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(KeyValuePairSchema).exactOptional() }),
  ),
})

export const postKvpairsHandler = defineHandler({
  json: KeyValuePairSchema,
  response: ResponseDefaultResourceSchema,
})

export const getKvpairsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: KeyValuePairSchema,
})

export const putKvpairsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: KeyValuePairUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteKvpairsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getLocationrulesHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    label: LabelSchema.exactOptional(),
    type: LocationRuleTypeSchema.exactOptional(),
    enabled: z
      .stringbool()
      .meta({
        description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(LocationRuleSchema).exactOptional() }),
  ),
})

export const postLocationrulesHandler = defineHandler({
  json: LocationRuleUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getLocationrulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationRuleSchema,
})

export const putLocationrulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: LocationRuleUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteLocationrulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getLocationsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    label: LabelSchema.exactOptional(),
    metadata: z.string().exactOptional(),
    text: z.string().exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(LocationSchema).exactOptional() }),
  ),
})

export const postLocationsHandler = defineHandler({
  json: LocationSchema,
  response: ResponseDefaultResourceSchema,
})

export const getLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationSchema,
})

export const putLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: LocationSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getPresencesHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    item: IdReadOnlySchema.exactOptional(),
    location: IdReadOnlySchema.exactOptional(),
    proximity: ProximitySchema.exactOptional(),
    technology: TechnologySchema.exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(PresenceSchema).exactOptional() }),
  ),
})

export const getPresencesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PresenceSchema,
})

export const getServicesHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    name: NameSchema.exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(ServiceSchema).exactOptional() }),
  ),
})

export const getServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ServiceSchema,
})

export const putServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ServiceSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSetsItemlistsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    label: LabelSchema.exactOptional(),
    metadata: z.string().exactOptional(),
    text: z.string().exactOptional(),
    total: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sha1: z.string().exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(ItemListSchema).exactOptional() }),
  ),
})

export const postSetsItemlistsHandler = defineHandler({
  json: ItemListSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSetsItemlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ItemListSchema,
})

export const putSetsItemlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ItemListSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteSetsItemlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getSetsItemlistsIdIdsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ListOfItemIdsSchema,
})

export const postSetsItemlistsIdIdsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ListOfItemIdsSchema,
  response: ResponseListResourceSchema,
})

export const deleteSetsItemlistsIdIdsItemIdHandler = defineHandler({
  param: z.object({ id: z.string(), itemId: z.string() }),
  response: ResponseListResourceSchema,
})

export const getSetsSpotlistsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    label: LabelSchema.exactOptional(),
    metadata: z.string().exactOptional(),
    text: z.string().exactOptional(),
    total: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(SpotListSchema).exactOptional() }),
  ),
})

export const postSetsSpotlistsHandler = defineHandler({
  json: ItemListSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSetsSpotlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SpotListSchema,
})

export const putSetsSpotlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SpotListSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteSetsSpotlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getSetsSpotlistsIdIdsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ListOfItemIdsSchema,
})

export const postSetsSpotlistsIdIdsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ListOfItemIdsSchema,
  response: ResponseListResourceSchema,
})

export const deleteSetsSpotlistsIdIdsItemIdHandler = defineHandler({
  param: z.object({ id: z.string(), itemId: z.string() }),
  response: ResponseListResourceSchema,
})

export const getSpotsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    is_online: z
      .stringbool()
      .meta({
        description: 'Whether or not this resource is actively connected to the Brain.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    request_counter: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'The total number of HTTP requests that this resource has done.',
        examples: [73807],
        readOnly: true,
      })
      .exactOptional(),
    serial_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
        examples: [1337],
        readOnly: true,
      })
      .exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(SpotGetSchema).exactOptional() }),
  ),
})

export const getSpotsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SpotGetSchema,
})

export const putSpotsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SpotUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsIdSetsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SpotSetSchema,
})

export const postSpotsIdSetsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SpotSetCreateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsIdSetsSetIdHandler = defineHandler({
  param: z.object({ id: z.string(), setId: z.string() }),
  response: SpotSetSchema,
})

export const putSpotsIdSetsSetIdHandler = defineHandler({
  param: z.object({ id: z.string(), setId: z.string() }),
  json: SpotSetUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsetsHandler = defineHandler({ response: SpotSetSchema })

export const postSpotsetsHandler = defineHandler({
  json: SpotSetCreateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SpotSetSchema,
})

export const putSpotsetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SpotSetUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    topic_filter: z.string().exactOptional(),
    description: z.string().exactOptional(),
    database_hold_time_h: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    populate_events: z.stringbool().exactOptional(),
    verify_target_certificate: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(SubscriptionSchema).exactOptional() }),
  ),
})

export const postSubscriptionsHandler = defineHandler({
  json: SubscriptionSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SubscriptionSchema,
})

export const putSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SubscriptionSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getSubscriptionsIdEventsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    'topic.resource_type': EventTopicResourceTypeSchema.exactOptional(),
    'topic.action': EventTopicActionSchema.exactOptional(),
    'topic.resource': IdReadOnlySchema.exactOptional(),
    time_event: TimeExpireSchema.exactOptional(),
    time_expire: TimeExpireSchema.exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(EventSchema).exactOptional() }),
  ),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    after: z.iso.datetime({ offset: true }).exactOptional(),
    after_id: z.string().exactOptional(),
    before: z.string().exactOptional(),
    before_id: z.string().exactOptional(),
    from: z.string().exactOptional(),
    from_id: z.string().exactOptional(),
    id_only: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    populate: z.string().exactOptional(),
    results_only: z.stringbool().default(false).exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().default('-id').exactOptional(),
    until: z.string().exactOptional(),
    until_id: z.string().exactOptional(),
    timeout_s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: IdReadOnlySchema.exactOptional(),
    time_created: TimeCreatedSchema.exactOptional(),
    time_updated: TimeUpdatedSchema.exactOptional(),
    email: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    is_admin: z.stringbool().exactOptional(),
    is_locked: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    ResponseEnvelopeSchema,
    z.object({ results: z.array(UserSchema).exactOptional() }),
  ),
})

export const postUsersHandler = defineHandler({
  json: UserSchema,
  response: ResponseDefaultResourceSchema,
})

export const getUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: UserSchema,
})

export const putUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UserSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseDefaultResourceSchema,
})
