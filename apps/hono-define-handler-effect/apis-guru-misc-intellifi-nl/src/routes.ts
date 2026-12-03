import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UrlSchema = Schema.String.annotate({
  description: 'Url to the individual resource.',
  jsonSchemaExamples: ['https://brain.intellifi.nl/api/foobar'],
  readOnly: true,
})

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const IdReadOnlySchema = Schema.String.annotate({
  description: 'Unique identifier for resource.',
  jsonSchemaExamples: ['5b7d6cbd7503c445552a1664'],
  readOnly: true,
})

export type IdReadOnly = Schema.Schema.Type<typeof IdReadOnlySchema>

export const TimeCreatedSchema = Schema.String.annotate({
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
  jsonSchemaExamples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeCreated = Schema.Schema.Type<typeof TimeCreatedSchema>

export const TimeLastAccessedSchema = Schema.String.annotate({
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
  jsonSchemaExamples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeLastAccessed = Schema.Schema.Type<typeof TimeLastAccessedSchema>

export const TimeUpdatedSchema = Schema.String.annotate({
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
  jsonSchemaExamples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeUpdated = Schema.Schema.Type<typeof TimeUpdatedSchema>

export const BlobSchema = Schema.StructWithRest(
  Schema.Struct({
    blob_key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique key to the blob',
        jsonSchemaExamples: ['foobar'],
      }),
    ),
    content_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Media type of the resource. Automatically detected when not given in a POST.',
        jsonSchemaExamples: ['image/png'],
      }),
    ),
    download_url: Schema.optionalKey(UrlSchema),
    filename: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Filename of the blob',
        jsonSchemaExamples: ['Foo bar'],
      }),
    ),
    hash: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Hash of the blob',
        jsonSchemaExamples: ['50df961c6c099f778fa50647572ef21f4ef416d52f7e00e311d7dbca1a735f6a'],
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(IdReadOnlySchema),
    time_created: Schema.optionalKey(TimeCreatedSchema),
    time_last_accessed: Schema.optionalKey(TimeLastAccessedSchema),
    time_updated: Schema.optionalKey(TimeUpdatedSchema),
    upload_url: Schema.optionalKey(UrlSchema),
    url: Schema.optionalKey(UrlSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['key'].every((key) => key in input)))

export type Blob = Schema.Schema.Type<typeof BlobSchema>

export const BootCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
  jsonSchemaExamples: [22],
  readOnly: true,
})

export type BootCount = Schema.Schema.Type<typeof BootCountSchema>

export const CodeHexSchema = Schema.String.annotate({
  description:
    'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
  jsonSchemaExamples: ['deadbeef'],
})

export type CodeHex = Schema.Schema.Type<typeof CodeHexSchema>

export const ConfigSchema = Schema.Struct({}).annotate({
  description:
    'JSON object with possible settings. Refer to individual service documentation for a good overview.',
  jsonSchemaExamples: [{ foo: 'bar' }],
  readOnly: true,
})

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const ConfigRequestSchema = Schema.Struct({}).annotate({
  description:
    'Object containing the new configuration. This will be applied automatically when the values are valid.',
  jsonSchemaExamples: [{ foo: 'bar' }],
})

export type ConfigRequest = Schema.Schema.Type<typeof ConfigRequestSchema>

export const CustomSchema = Schema.NullOr(Schema.Unknown).annotate({
  description:
    'The `custom` value is only for your custom references, you may use it to save additional attributes. The custom value is not used in any other place. This field may contain any datatype that you like: null (default), string, integer, boolean, object etc...',
  jsonSchemaExamples: [{ foo: 'bar' }],
})

export type Custom = Schema.Schema.Type<typeof CustomSchema>

export const TimeEventSchema = Schema.String.annotate({
  description:
    "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
  jsonSchemaExamples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeEvent = Schema.Schema.Type<typeof TimeEventSchema>

export const TimeExpireSchema = Schema.String.annotate({
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
  jsonSchemaExamples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeExpire = Schema.Schema.Type<typeof TimeExpireSchema>

export const EventTopicActionSchema = Schema.Literals([
  'created',
  'updated',
  'deleted',
  'disappeared',
  'connection-rssi-changed',
]).annotate({
  description:
    "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
  jsonSchemaExamples: ['created'],
})

export type EventTopicAction = Schema.Schema.Type<typeof EventTopicActionSchema>

export const EventTopicArgumentSchema = Schema.Unknown.annotate({
  description:
    'Extra arguments may be added to a topic string, it depends on the `resource_type` and the `action` what extra arguments are added.',
  jsonSchemaExamples: [{ foo: 'bar' }],
})

export type EventTopicArgument = Schema.Schema.Type<typeof EventTopicArgumentSchema>

export const EventTopicResourceTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    'The The available event topic resources types on the API. Is written in its plural form.',
  jsonSchemaExamples: ['items'],
})

export type EventTopicResourceType = Schema.Schema.Type<typeof EventTopicResourceTypeSchema>

export const EventSchema = Schema.Struct({
  id: Schema.optionalKey(IdReadOnlySchema),
  payload: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'An object containing the payload, if any, of the event.',
      jsonSchemaExamples: [{ foo: 'bar' }],
    }),
  ),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_event: Schema.optionalKey(TimeEventSchema),
  time_expire: Schema.optionalKey(TimeExpireSchema),
  topic: Schema.optionalKey(
    Schema.Struct({
      action: Schema.optionalKey(EventTopicActionSchema),
      arguments: Schema.optionalKey(EventTopicArgumentSchema),
      resource_id: Schema.optionalKey(IdReadOnlySchema),
      resource_type: Schema.optionalKey(EventTopicResourceTypeSchema),
      resource_url: Schema.optionalKey(UrlSchema),
    }),
  ),
  url: Schema.optionalKey(UrlSchema),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const GeoCoordsSchema = Schema.Struct({
  lat: Schema.optionalKey(Schema.Number.annotate({ description: 'Latitude angle in degrees' })),
  lng: Schema.optionalKey(Schema.Number.annotate({ description: 'Longitude angle in degrees' })),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
}).annotate({
  description:
    'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
})

export type GeoCoords = Schema.Schema.Type<typeof GeoCoordsSchema>

export const GeoCoordsReadOnlySchema = Schema.Struct({
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude angle in degrees', readOnly: true }),
  ),
  lng: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude angle in degrees', readOnly: true }),
  ),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
}).annotate({
  description:
    'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  readOnly: true,
})

export type GeoCoordsReadOnly = Schema.Schema.Type<typeof GeoCoordsReadOnlySchema>

export const IdSchema = Schema.String.annotate({
  description: 'Unique identifier for resource.',
  jsonSchemaExamples: ['5b7d6cbd7503c445552a1664'],
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const IsOnlineSchema = Schema.Boolean.annotate({
  description: 'Whether or not this resource is actively connected to the Brain.',
  jsonSchemaExamples: [true],
  readOnly: true,
})

export type IsOnline = Schema.Schema.Type<typeof IsOnlineSchema>

export const LabelSchema = Schema.String.annotate({
  description:
    'A name or a label for this resource. This is used in the user interface, may be empty.',
  jsonSchemaExamples: ['Foo Bar'],
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LocationRequestSchema = Schema.String.annotate({
  description:
    'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
  jsonSchemaExamples: ['5b7d6cbd7503c445552a1664'],
})

export type LocationRequest = Schema.Schema.Type<typeof LocationRequestSchema>

export const MetadataSchema = Schema.Struct({}).annotate({
  description:
    'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
  jsonSchemaExamples: [{ foo: 'bar' }],
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const ItemUpdateSchema = Schema.Struct({
  config_request: Schema.optionalKey(ConfigRequestSchema),
  custom: Schema.optionalKey(CustomSchema),
  label: Schema.optionalKey(LabelSchema),
  location_request: Schema.optionalKey(LocationRequestSchema),
  metadata: Schema.optionalKey(MetadataSchema),
})

export type ItemUpdate = Schema.Schema.Type<typeof ItemUpdateSchema>

export const MoveCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
  jsonSchemaExamples: [4523],
  readOnly: true,
})

export type MoveCount = Schema.Schema.Type<typeof MoveCountSchema>

export const ItemProtocolSchema = Schema.Literals([
  'altbeacon',
  'uniwear',
  'nfc',
  'generic',
  'eddystone',
  'epcgen2',
  'ibeacon',
  'nanoble',
]).annotate({
  description: 'Type of protocol that was used to decode this item.',
  jsonSchemaExamples: ['epcgen2'],
})

export type ItemProtocol = Schema.Schema.Type<typeof ItemProtocolSchema>

export const ListOfSetIdsSchema = Schema.Array(IdReadOnlySchema).annotate({
  description: 'List of set ids',
  readOnly: true,
})

export type ListOfSetIds = Schema.Schema.Type<typeof ListOfSetIdsSchema>

export const TechnologySchema = Schema.Literals(['bluetooth', 'optical', 'rfid']).annotate({
  description: 'Type of technology that was used to detect this item.',
  jsonSchemaExamples: ['rfid'],
})

export type Technology = Schema.Schema.Type<typeof TechnologySchema>

export const TimeMovedSchema = Schema.String.annotate({
  description:
    'Last time this item moved. This is the last time that the location for this item was changed.',
  jsonSchemaExamples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeMoved = Schema.Schema.Type<typeof TimeMovedSchema>

export const ItemTypeSchema = Schema.Literals([
  'barcode',
  'bluetitan',
  'gbtag',
  'relay',
  'smarttag',
  'tag',
]).annotate({ description: 'Type of item.', jsonSchemaExamples: ['tag'] })

export type ItemType = Schema.Schema.Type<typeof ItemTypeSchema>

export const LocationSchema = Schema.Struct({
  custom: Schema.optionalKey(CustomSchema),
  id: Schema.optionalKey(IdReadOnlySchema),
  label: Schema.optionalKey(LabelSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  url: Schema.optionalKey(UrlSchema),
}).annotate({ readOnly: true })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ItemSchema = (() => {
  const M0 = ItemUpdateSchema
  const M1 = Schema.Struct({
    code_hex: Schema.optionalKey(CodeHexSchema),
    geo_coords: Schema.optionalKey(GeoCoordsReadOnlySchema),
    id: Schema.optionalKey(IdReadOnlySchema),
    is_present: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Is this item actively detected in one of the zones at this moment? True when it is, false if it's not.",
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    move_count: Schema.optionalKey(MoveCountSchema),
    protocol: Schema.optionalKey(ItemProtocolSchema),
    sets: Schema.optionalKey(ListOfSetIdsSchema),
    technology: Schema.optionalKey(TechnologySchema),
    time_created: Schema.optionalKey(TimeCreatedSchema),
    time_last_present: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last time the item was present.',
        jsonSchemaExamples: ['2018-08-30T09:51:59.737Z'],
        readOnly: true,
      }),
    ),
    time_moved: Schema.optionalKey(TimeMovedSchema),
    time_updated: Schema.optionalKey(TimeUpdatedSchema),
    type: Schema.optionalKey(ItemTypeSchema),
    url: Schema.optionalKey(UrlSchema),
  })
  const M2 = Schema.Union([
    Schema.Struct({
      location: Schema.optionalKey(
        LocationSchema.annotate({
          description:
            "Reference to the location resource where the item is located. Or, if the item is out of reach, the last known location. Only returned when populate is set to 'location'",
        }),
      ),
    }),
    Schema.Struct({ location_id: Schema.optionalKey(IdReadOnlySchema) }),
    Schema.Struct({ location_url: Schema.optionalKey(UrlSchema) }),
  ])
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ItemListSchema = Schema.Struct({
  custom: Schema.optionalKey(CustomSchema),
  id: Schema.optionalKey(IdReadOnlySchema),
  label: Schema.optionalKey(LabelSchema),
  list: Schema.optionalKey(UrlSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  sha1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sha1 checksum of the list. This will change when the list is mutated.',
      readOnly: true,
    }),
  ),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total amount of items in this set',
      jsonSchemaExamples: [2],
      readOnly: true,
    }),
  ),
})

export type ItemList = Schema.Schema.Type<typeof ItemListSchema>

export const KeySchema = Schema.Struct({
  id: Schema.optionalKey(IdReadOnlySchema),
  is_read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this key can only read and not write.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom label for this API key.' }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secret token for authentication.',
      jsonSchemaExamples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'],
      readOnly: true,
    }),
  ),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  url: Schema.optionalKey(UrlSchema),
})

export type Key = Schema.Schema.Type<typeof KeySchema>

export const KeyValuePairUpdateSchema = Schema.Struct({
  kv_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The value of the key value pair.',
      jsonSchemaExamples: ['all the bars'],
    }),
  ),
})

export type KeyValuePairUpdate = Schema.Schema.Type<typeof KeyValuePairUpdateSchema>

export const KeyValuePairSchema = (() => {
  const M0 = KeyValuePairUpdateSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(IdReadOnlySchema),
    kv_key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for the value.',
        jsonSchemaExamples: ['foo'],
      }),
    ),
    kv_value: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description: 'The value of the key value pair.',
        jsonSchemaExamples: ['all the bars'],
      }),
    ),
    time_created: Schema.optionalKey(TimeCreatedSchema),
    time_updated: Schema.optionalKey(TimeUpdatedSchema),
    url: Schema.optionalKey(UrlSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type KeyValuePair = Schema.Schema.Type<typeof KeyValuePairSchema>

export const ListOfItemIdsSchema = Schema.Array(IdReadOnlySchema).annotate({
  description: 'List of item ids',
})

export type ListOfItemIds = Schema.Schema.Type<typeof ListOfItemIdsSchema>

export const RuleEnabledSchema = Schema.Boolean.annotate({
  description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
  jsonSchemaExamples: [true],
})

export type RuleEnabled = Schema.Schema.Type<typeof RuleEnabledSchema>

export const LocationRuleParametersSchema = Schema.Struct({}).annotate({
  description:
    'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
})

export type LocationRuleParameters = Schema.Schema.Type<typeof LocationRuleParametersSchema>

export const LocationRuleTypeSchema = Schema.Literals([
  'allow',
  'disallow',
  'disappeared',
  'debounce',
]).annotate({
  description:
    'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
})

export type LocationRuleType = Schema.Schema.Type<typeof LocationRuleTypeSchema>

export const LocationRuleSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.Struct({
          from_location: Schema.optionalKey(
            LocationSchema.annotate({
              description: 'Rule applies to moves at or away from this location.',
            }),
          ),
        }),
        Schema.Struct({ from_location_id: Schema.optionalKey(IdReadOnlySchema) }),
        Schema.Struct({ from_location_url: Schema.optionalKey(UrlSchema) }),
      ]),
      Schema.Union([
        Schema.Struct({
          to_location: Schema.optionalKey(
            LocationSchema.annotate({
              description: 'Rule applies to moves towards this location.',
            }),
          ),
        }),
        Schema.Struct({ to_location_id: Schema.optionalKey(IdReadOnlySchema) }),
        Schema.Struct({ to_location_url: Schema.optionalKey(UrlSchema) }),
      ]),
    ]).annotate({
      description:
        'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location.',
    }),
  ),
  enabled: Schema.optionalKey(RuleEnabledSchema),
  id: Schema.optionalKey(IdReadOnlySchema),
  label: Schema.optionalKey(LabelSchema),
  parameters: Schema.optionalKey(LocationRuleParametersSchema),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  type: Schema.optionalKey(LocationRuleTypeSchema),
  url: Schema.optionalKey(UrlSchema),
})

export type LocationRule = Schema.Schema.Type<typeof LocationRuleSchema>

export const LocationRuleUpdateSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Struct({
      from_location: Schema.optionalKey(IdSchema),
      to_location: Schema.optionalKey(IdSchema),
    }).annotate({
      description:
        'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
    }),
  ),
  enabled: Schema.optionalKey(RuleEnabledSchema),
  label: Schema.optionalKey(LabelSchema),
  parameters: Schema.optionalKey(LocationRuleParametersSchema),
  type: Schema.optionalKey(LocationRuleTypeSchema),
})

export type LocationRuleUpdate = Schema.Schema.Type<typeof LocationRuleUpdateSchema>

export const NameSchema = Schema.String.annotate({
  description: 'Human readable name for the resource.',
  jsonSchemaExamples: ['Foo Bar'],
  readOnly: true,
})

export type Name = Schema.Schema.Type<typeof NameSchema>

export const ProximitySchema = Schema.Literals(['far', 'near', 'immediate']).annotate({
  description:
    "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
  jsonSchemaExamples: ['immediate'],
})

export type Proximity = Schema.Schema.Type<typeof ProximitySchema>

export const PresenceSchema = Schema.Struct({
  id: Schema.optionalKey(IdReadOnlySchema),
  item: Schema.optionalKey(ItemSchema),
  item_id: Schema.optionalKey(IdReadOnlySchema),
  item_url: Schema.optionalKey(UrlSchema),
  location: Schema.optionalKey(LocationSchema),
  location_id: Schema.optionalKey(IdReadOnlySchema),
  location_url: Schema.optionalKey(UrlSchema),
  proximity: Schema.optionalKey(ProximitySchema),
  technology: Schema.optionalKey(TechnologySchema),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  url: Schema.optionalKey(UrlSchema),
})

export type Presence = Schema.Schema.Type<typeof PresenceSchema>

export const RequestCounterSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The total number of HTTP requests that this resource has done.',
  jsonSchemaExamples: [73807],
  readOnly: true,
})

export type RequestCounter = Schema.Schema.Type<typeof RequestCounterSchema>

export const ResponseDefaultResourceSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.Struct({ id: Schema.optionalKey(IdReadOnlySchema), url: Schema.optionalKey(UrlSchema) }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Status code',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type ResponseDefaultResource = Schema.Schema.Type<typeof ResponseDefaultResourceSchema>

export const ResponseEnvelopeSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of items in the response (as set in the query or by default).',
      jsonSchemaExamples: [293401],
    }),
  ),
  count_current: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of items available to return.',
      jsonSchemaExamples: [100],
    }),
  ),
  is_limited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Becomes false when the number of results is smaller than limit.',
      jsonSchemaExamples: [true],
    }),
  ),
  next_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to the next page of items. ( null if none)',
      jsonSchemaExamples: [
        'https://brain.intellifi.nl/api/items?before_id=5b599c427503c44239cf0399',
      ],
    }),
  ),
  query_duration_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount of time, in milliseconds, the request needed to complete.',
      jsonSchemaExamples: [42],
    }),
  ),
  url: Schema.optionalKey(UrlSchema),
})

export type ResponseEnvelope = Schema.Schema.Type<typeof ResponseEnvelopeSchema>

export const ResponseListResourceSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Status code',
      jsonSchemaExamples: [200],
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total items in the list',
      jsonSchemaExamples: [2],
    }),
  ),
})

export type ResponseListResource = Schema.Schema.Type<typeof ResponseListResourceSchema>

export const RestartRequestSchema = Schema.Boolean.annotate({
  description: 'Set this to `true` to send a reset request for the specific resource.',
  jsonSchemaExamples: [true],
})

export type RestartRequest = Schema.Schema.Type<typeof RestartRequestSchema>

export const SensesSchema = Schema.Struct({}).annotate({
  description:
    'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
  jsonSchemaExamples: [{ foo: 'bar' }],
  readOnly: true,
})

export type Senses = Schema.Schema.Type<typeof SensesSchema>

export const SensesRequestSchema = Schema.Struct({}).annotate({
  description:
    'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
  jsonSchemaExamples: [{ foo: 'bar' }],
})

export type SensesRequest = Schema.Schema.Type<typeof SensesRequestSchema>

export const SerialNumberSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
  jsonSchemaExamples: [1337],
  readOnly: true,
})

export type SerialNumber = Schema.Schema.Type<typeof SerialNumberSchema>

export const VersionSchema = Schema.String.annotate({
  description: 'Current running version of the resource.',
  jsonSchemaExamples: ['1.2.3'],
  readOnly: true,
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const ServiceSchema = Schema.Struct({
  boot_count: Schema.optionalKey(BootCountSchema),
  config: Schema.optionalKey(ConfigSchema),
  config_request: Schema.optionalKey(ConfigRequestSchema),
  id: Schema.optionalKey(IdReadOnlySchema),
  name: Schema.optionalKey(NameSchema),
  restart_request: Schema.optionalKey(RestartRequestSchema),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  url: Schema.optionalKey(UrlSchema),
  version: Schema.optionalKey(VersionSchema),
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const SpotBaseSchema = Schema.Struct({
  antenna_report_locations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        antenna_number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Antenna number',
            jsonSchemaExamples: [1],
          }),
        ),
        report_location: Schema.optionalKey(LocationSchema),
        report_location_id: Schema.optionalKey(IdReadOnlySchema),
        report_location_url: Schema.optionalKey(UrlSchema),
      }),
    ).annotate({
      description:
        'You may configure this field to an object which couples individual antenna ports to locations.',
    }),
  ),
  config: Schema.optionalKey(ConfigSchema),
  config_request: Schema.optionalKey(ConfigRequestSchema),
  geo_coords: Schema.optionalKey(GeoCoordsSchema),
  id: Schema.optionalKey(IdReadOnlySchema),
  is_online: Schema.optionalKey(IsOnlineSchema),
  request_counter: Schema.optionalKey(RequestCounterSchema),
  senses: Schema.optionalKey(SensesSchema),
  senses_request: Schema.optionalKey(SensesRequestSchema),
  serial_number: Schema.optionalKey(SerialNumberSchema),
  status: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'An object with specific information about the spot, directly send by the spot itself when the connection is created.',
      jsonSchemaExamples: [{ foo: 'bar' }],
      readOnly: true,
    }),
  ),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  url: Schema.optionalKey(UrlSchema),
})

export type SpotBase = Schema.Schema.Type<typeof SpotBaseSchema>

export const SpotGetSchema = (() => {
  const M0 = SpotBaseSchema
  const M1 = Schema.Union([
    Schema.Struct({ report_location: Schema.optionalKey(LocationSchema) }),
    Schema.Struct({ report_location_id: Schema.optionalKey(IdReadOnlySchema) }),
    Schema.Struct({ report_location_url: Schema.optionalKey(UrlSchema) }),
  ])
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SpotGet = Schema.Schema.Type<typeof SpotGetSchema>

export const SpotListSchema = Schema.Struct({
  custom: Schema.optionalKey(CustomSchema),
  id: Schema.optionalKey(IdReadOnlySchema),
  label: Schema.optionalKey(LabelSchema),
  list: Schema.optionalKey(UrlSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total amount of spots in this set',
      jsonSchemaExamples: [2],
      readOnly: true,
    }),
  ),
})

export type SpotList = Schema.Schema.Type<typeof SpotListSchema>

export const SpotSetBaseSchema = Schema.Struct({
  created_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Who was responsible for the creation of this spot list. Value determines who's allowed to manages this object.",
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(IdReadOnlySchema),
  setid: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(255),
    ).annotate({
      description: 'Spot set unique identifier. Must be unique within a single device',
    }),
  ),
  spot_id: Schema.optionalKey(IdReadOnlySchema),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
})

export type SpotSetBase = Schema.Schema.Type<typeof SpotSetBaseSchema>

export const SpotSetTypeAnySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('any').annotate({
      description: 'Spot set type `any`; A wildcard that matches all type of items',
    }),
  ),
})

export type SpotSetTypeAny = Schema.Schema.Type<typeof SpotSetTypeAnySchema>

export const SpotSetTypeAreacodeSchema = Schema.Struct({
  area_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Area Code',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('areacode').annotate({
      description:
        'Spot set type `areacode`; Matches Item with the same Area Code as specified by this set',
    }),
  ),
})

export type SpotSetTypeAreacode = Schema.Schema.Type<typeof SpotSetTypeAreacodeSchema>

export const SpotSetTypeCodelengthSchema = Schema.Struct({
  length_bits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The length of the item code in bits',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('codelength').annotate({
      description:
        'Spot set type `codelength`; Matches all Item codes that have the exact same length in bits as specified by this value',
    }),
  ),
})

export type SpotSetTypeCodelength = Schema.Schema.Type<typeof SpotSetTypeCodelengthSchema>

export const SpotSetTypeCodemaskSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 84, {
        expected: 'a string of at most 84 characters',
      }),
    ).annotate({ description: 'Item code' }),
  ),
  mask: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 84, {
        expected: 'a string of at most 84 characters',
      }),
    ).annotate({ description: 'Mask which part of the code should match.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('codemask').annotate({
      description:
        'Spot set type `codemask`; Matches all Items that return true as a result of using the following equation ((Item.code & Item.mask) == (Set.code & Set.mask)).',
    }),
  ),
})

export type SpotSetTypeCodemask = Schema.Schema.Type<typeof SpotSetTypeCodemaskSchema>

export const SpotSetTypeCoderangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 84, {
        expected: 'a string of at most 84 characters',
      }),
    ).annotate({ description: 'End of the code range' }),
  ),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 84, {
        expected: 'a string of at most 84 characters',
      }),
    ).annotate({ description: 'Start of the code range' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('coderange').annotate({
      description:
        'Spot set type `coderange`; Matches all Items codes if within specified range as specified by this set',
    }),
  ),
})

export type SpotSetTypeCoderange = Schema.Schema.Type<typeof SpotSetTypeCoderangeSchema>

export const SpotSetTypeExtendedSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'Extended data property key' }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals(['gt', 'gte', 'eq', 'in', 'ne', 'lt', 'lte', 'starts', 'ends']).annotate({
      description: 'Operator',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('extended').annotate({
      description:
        'Spot set type `extended`; Items that have the extended property (key) and match the requirement for value using the specified operator, as specified by this set',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
      Schema.Number.check(Schema.isInt32()),
      Schema.Boolean,
    ]).annotate({ description: 'Extended data property value.' }),
  ),
})

export type SpotSetTypeExtended = Schema.Schema.Type<typeof SpotSetTypeExtendedSchema>

export const SpotSetTypeListSchema = Schema.Struct({
  itemlist_id: Schema.optionalKey(IdSchema),
  limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2000),
    ).annotate({ description: 'Number, list limit, default `1000` if not specified.' }),
  ),
  mutation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last mutation that was synchronized to the device. This is used for internal synchronization between the device and the server.',
      readOnly: true,
    }),
  ),
  restrictions: Schema.optionalKey(
    Schema.Struct({
      allow_server_edit: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Server can change this set.' }),
      ),
      allow_spot_edit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Spots can change set, differences from the brain server will be merged with the device',
        }),
      ),
    }).annotate({ description: 'Restrict changes spot and brain.' }),
  ),
  sha1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sha1 checksum of the list. This will change when the list is mutated.',
      readOnly: true,
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total amount of items in this set',
      jsonSchemaExamples: [2],
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description:
        'Spot set type `list`; List of items. Matches this set if Item is part of this list.',
    }),
  ),
})

export type SpotSetTypeList = Schema.Schema.Type<typeof SpotSetTypeListSchema>

export const SpotSetTypeProtocolSchema = Schema.Struct({
  item_protocol: Schema.optionalKey(ItemProtocolSchema),
  type: Schema.optionalKey(
    Schema.Literal('protocol').annotate({
      description:
        'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
    }),
  ),
})

export type SpotSetTypeProtocol = Schema.Schema.Type<typeof SpotSetTypeProtocolSchema>

export const SpotSetTypeTechnologySchema = Schema.Struct({
  item_technology: Schema.optionalKey(TechnologySchema),
  type: Schema.optionalKey(
    Schema.Literal('technology').annotate({
      description:
        'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
    }),
  ),
})

export type SpotSetTypeTechnology = Schema.Schema.Type<typeof SpotSetTypeTechnologySchema>

export const SpotSetTypeTypeSchema = Schema.Struct({
  item_type: Schema.optionalKey(ItemTypeSchema),
  type: Schema.optionalKey(
    Schema.Literal('type').annotate({
      description:
        'Spot set type `type`; Matches Items with the same Type as specified by this set.',
    }),
  ),
})

export type SpotSetTypeType = Schema.Schema.Type<typeof SpotSetTypeTypeSchema>

export const SpotSetSchema = (() => {
  const M0 = SpotSetBaseSchema
  const M1 = Schema.Union([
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
  ])
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SpotSet = Schema.Schema.Type<typeof SpotSetSchema>

export const SpotSetCreateSchema = (() => {
  const M0 = SpotSetBaseSchema
  const M1 = Schema.Union([
    SpotSetTypeAreacodeSchema,
    SpotSetTypeCodelengthSchema,
    SpotSetTypeCodemaskSchema,
    SpotSetTypeCoderangeSchema,
    SpotSetTypeExtendedSchema,
    SpotSetTypeListSchema,
    SpotSetTypeProtocolSchema,
    SpotSetTypeTechnologySchema,
    SpotSetTypeTypeSchema,
  ])
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SpotSetCreate = Schema.Schema.Type<typeof SpotSetCreateSchema>

export const SpotSetUpdateSchema = Schema.Struct({
  delete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
    }),
  ),
})

export type SpotSetUpdate = Schema.Schema.Type<typeof SpotSetUpdateSchema>

export const SpotUpdateSchema = (() => {
  const M0 = SpotBaseSchema
  const M1 = Schema.Struct({ report_location: Schema.optionalKey(IdSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SpotUpdate = Schema.Schema.Type<typeof SpotUpdateSchema>

export const SubscriptionSchema = Schema.Struct({
  custom: Schema.optionalKey(CustomSchema),
  database_hold_time_h: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
      jsonSchemaExamples: [2],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional field to add some notes about this subscription.',
      jsonSchemaExamples: ['Item events'],
    }),
  ),
  events_url: Schema.optionalKey(UrlSchema),
  id: Schema.optionalKey(IdReadOnlySchema),
  populate_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
    }),
  ),
  target_delivery_last_failure: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
      readOnly: true,
    }),
  ),
  target_delivery_status: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
      readOnly: true,
    }),
  ),
  target_retry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
    }),
  ),
  target_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
    }),
  ),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeUpdatedSchema),
  topic_filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
      jsonSchemaExamples: ['items/#'],
    }),
  ),
  url: Schema.optionalKey(UrlSchema),
  verify_target_certificate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
    }),
  ),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const UserSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address',
      jsonSchemaExamples: ['user@intellifi.nl'],
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'First name', jsonSchemaExamples: ['Foo'] }),
  ),
  id: Schema.optionalKey(IdReadOnlySchema),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this is an administrator.' }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether or not this user is locked and can't change the password.",
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name', jsonSchemaExamples: ['Bar'] }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Password of the user',
      jsonSchemaExamples: ['password1'],
      writeOnly: true,
    }),
  ),
  time_created: Schema.optionalKey(TimeCreatedSchema),
  time_updated: Schema.optionalKey(TimeCreatedSchema),
  url: Schema.optionalKey(UrlSchema),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const AfterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const AfterCodeParamsSchema = Schema.String
export const AfterIdParamsSchema = Schema.String
export const BeforeParamsSchema = Schema.String
export const BeforeCodeParamsSchema = Schema.String
export const BeforeIdParamsSchema = Schema.String
export const CodeHexParamsSchema = CodeHexSchema
export const FromParamsSchema = Schema.String
export const FromCodeParamsSchema = Schema.String
export const FromIdParamsSchema = Schema.String
export const IdParamsSchema = IdReadOnlySchema
export const IdOnlyParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const IsOnlineParamsSchema = IsOnlineSchema
export const IsPresentParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ItemParamsSchema = IdReadOnlySchema
export const LabelParamsSchema = LabelSchema
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const LocationParamsSchema = IdReadOnlySchema
export const LocationRuleTypeParamsSchema = LocationRuleTypeSchema
export const MetadataParamsSchema = Schema.String
export const MoveCountParamsSchema = MoveCountSchema
export const NameParamsSchema = NameSchema
export const PathIdParamsSchema = Schema.String
export const PopulateParamsSchema = Schema.String
export const ProtocolParamsSchema = ItemProtocolSchema
export const ProximityParamsSchema = ProximitySchema
export const RequestCounterParamsSchema = RequestCounterSchema
export const ResultsOnlyParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const RuleEnabledParamsSchema = RuleEnabledSchema
export const SelectParamsSchema = Schema.String
export const SerialNumberParamsSchema = SerialNumberSchema
export const SetsParamsSchema = IdReadOnlySchema
export const SortParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('-id')),
)
export const TechnologyParamsSchema = TechnologySchema
export const TextParamsSchema = Schema.String
export const TimeCreatedParamsSchema = TimeCreatedSchema
export const TimeEventParamsSchema = TimeExpireSchema
export const TimeExpireParamsSchema = TimeExpireSchema
export const TimeLastPresentParamsSchema = Schema.String
export const TimeMovedParamsSchema = TimeMovedSchema
export const TimeUpdatedParamsSchema = TimeUpdatedSchema
export const TimeoutSParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const TopicActionParamsSchema = EventTopicActionSchema
export const TopicResourceParamsSchema = IdReadOnlySchema
export const TopicResourceTypeParamsSchema = EventTopicResourceTypeSchema
export const TypeParamsSchema = ItemTypeSchema
export const UntilParamsSchema = Schema.String
export const UntilCodeParamsSchema = Schema.String
export const UntilIdParamsSchema = Schema.String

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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
          jsonSchemaExamples: ['5b7d6cbd7503c445552a1664'],
        }),
      ),
      auth_method: Schema.optionalKey(
        Schema.Literals(['user_session', 'internal', 'static_api_key']).annotate({
          description: 'What kind of authentication was used',
        }),
      ),
      authenticated: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether or not you are authenticated' }),
      ),
      permissions: Schema.optionalKey(
        Schema.Struct({
          mutate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not this session can mutate resources',
            }),
          ),
        }),
      ),
      url: Schema.optionalKey(UrlSchema),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
          jsonSchemaExamples: ['5b7d6cbd7503c445552a1664'],
        }),
      ),
    }),
  ),
})

export const getBlobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      hash: Schema.optionalKey(Schema.String),
      blob_key: Schema.optionalKey(Schema.String),
      content_type: Schema.optionalKey(Schema.String),
      filename: Schema.optionalKey(Schema.String),
      time_last_accessed: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(BlobSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postBlobsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BlobSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getBlobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BlobSchema),
})

export const deleteBlobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getBlobsIdDownloadFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, filename: Schema.String })),
})

export const postBlobsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      'topic.resource_type': Schema.optionalKey(EventTopicResourceTypeSchema),
      'topic.action': Schema.optionalKey(EventTopicActionSchema),
      'topic.resource': Schema.optionalKey(IdReadOnlySchema),
      time_event: Schema.optionalKey(TimeExpireSchema),
      time_expire: Schema.optionalKey(TimeExpireSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(EventSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      after_code: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      before_code: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      from_code: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      until_code: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      code_hex: Schema.optionalKey(CodeHexSchema),
      is_present: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      label: Schema.optionalKey(LabelSchema),
      location: Schema.optionalKey(IdReadOnlySchema),
      metadata: Schema.optionalKey(Schema.String),
      move_count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
            jsonSchemaExamples: [4523],
            readOnly: true,
          }),
      ),
      protocol: Schema.optionalKey(ItemProtocolSchema),
      sets: Schema.optionalKey(IdReadOnlySchema),
      technology: Schema.optionalKey(TechnologySchema),
      text: Schema.optionalKey(Schema.String),
      time_last_present: Schema.optionalKey(Schema.String),
      time_moved: Schema.optionalKey(TimeMovedSchema),
      type: Schema.optionalKey(ItemTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(ItemSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postItemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ItemSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemSchema),
})

export const putItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ItemUpdateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      secret: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      is_read_only: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(KeySchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(KeySchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const putKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(KeySchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getKvpairsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      kv_key: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(KeyValuePairSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postKvpairsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(KeyValuePairSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getKvpairsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(KeyValuePairSchema),
})

export const putKvpairsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(KeyValuePairUpdateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteKvpairsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getLocationrulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      label: Schema.optionalKey(LabelSchema),
      type: Schema.optionalKey(LocationRuleTypeSchema),
      enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
            jsonSchemaExamples: [true],
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(LocationRuleSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postLocationrulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LocationRuleUpdateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getLocationrulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LocationRuleSchema),
})

export const putLocationrulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(LocationRuleUpdateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteLocationrulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getLocationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      label: Schema.optionalKey(LabelSchema),
      metadata: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(LocationSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postLocationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LocationSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getLocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const putLocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(LocationSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteLocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getPresencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      item: Schema.optionalKey(IdReadOnlySchema),
      location: Schema.optionalKey(IdReadOnlySchema),
      proximity: Schema.optionalKey(ProximitySchema),
      technology: Schema.optionalKey(TechnologySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(PresenceSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getPresencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PresenceSchema),
})

export const getServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      name: Schema.optionalKey(NameSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(ServiceSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getServicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const putServicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ServiceSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSetsItemlistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      label: Schema.optionalKey(LabelSchema),
      metadata: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
      total: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sha1: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(ItemListSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postSetsItemlistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ItemListSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSetsItemlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const putSetsItemlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ItemListSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteSetsItemlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSetsItemlistsIdIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListOfItemIdsSchema),
})

export const postSetsItemlistsIdIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ListOfItemIdsSchema),
  response: Schema.toStandardSchemaV1(ResponseListResourceSchema),
})

export const deleteSetsItemlistsIdIdsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, itemId: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseListResourceSchema),
})

export const getSetsSpotlistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      label: Schema.optionalKey(LabelSchema),
      metadata: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
      total: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(SpotListSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postSetsSpotlistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ItemListSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSetsSpotlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SpotListSchema),
})

export const putSetsSpotlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SpotListSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteSetsSpotlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSetsSpotlistsIdIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListOfItemIdsSchema),
})

export const postSetsSpotlistsIdIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ListOfItemIdsSchema),
  response: Schema.toStandardSchemaV1(ResponseListResourceSchema),
})

export const deleteSetsSpotlistsIdIdsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, itemId: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseListResourceSchema),
})

export const getSpotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      is_online: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Whether or not this resource is actively connected to the Brain.',
            jsonSchemaExamples: [true],
            readOnly: true,
          }),
      ),
      request_counter: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'The total number of HTTP requests that this resource has done.',
            jsonSchemaExamples: [73807],
            readOnly: true,
          }),
      ),
      serial_number: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
            jsonSchemaExamples: [1337],
            readOnly: true,
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(SpotGetSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getSpotsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SpotGetSchema),
})

export const putSpotsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SpotUpdateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSpotsIdSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SpotSetSchema),
})

export const postSpotsIdSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SpotSetCreateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSpotsIdSetsSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, setId: Schema.String })),
  response: Schema.toStandardSchemaV1(SpotSetSchema),
})

export const putSpotsIdSetsSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, setId: Schema.String })),
  json: Schema.toStandardSchemaV1(SpotSetUpdateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSpotsetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SpotSetSchema),
})

export const postSpotsetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpotSetCreateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSpotsetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SpotSetSchema),
})

export const putSpotsetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SpotSetUpdateSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      topic_filter: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      database_hold_time_h: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      populate_events: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      verify_target_certificate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(SubscriptionSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const putSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getSubscriptionsIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      'topic.resource_type': Schema.optionalKey(EventTopicResourceTypeSchema),
      'topic.action': Schema.optionalKey(EventTopicActionSchema),
      'topic.resource': Schema.optionalKey(IdReadOnlySchema),
      time_event: Schema.optionalKey(TimeExpireSchema),
      time_expire: Schema.optionalKey(TimeExpireSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(EventSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      before_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      from_id: Schema.optionalKey(Schema.String),
      id_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      populate: Schema.optionalKey(Schema.String),
      results_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
      until: Schema.optionalKey(Schema.String),
      until_id: Schema.optionalKey(Schema.String),
      timeout_s: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(IdReadOnlySchema),
      time_created: Schema.optionalKey(TimeCreatedSchema),
      time_updated: Schema.optionalKey(TimeUpdatedSchema),
      email: Schema.optionalKey(Schema.String),
      first_name: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
      is_admin: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_locked: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ResponseEnvelopeSchema
      const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(UserSchema)) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const getUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})

export const deleteUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseDefaultResourceSchema),
})
