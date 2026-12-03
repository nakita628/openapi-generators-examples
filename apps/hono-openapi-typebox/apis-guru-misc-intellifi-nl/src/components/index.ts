import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const UrlSchema = Type.String({
  ref: 'Url',
  description: 'Url to the individual resource.',
  examples: ['https://brain.intellifi.nl/api/foobar'],
  readOnly: true,
})

export type Url = Static<typeof UrlSchema>

export const IdReadOnlySchema = Type.String({
  ref: 'IdReadOnly',
  description: 'Unique identifier for resource.',
  examples: ['5b7d6cbd7503c445552a1664'],
  readOnly: true,
})

export type IdReadOnly = Static<typeof IdReadOnlySchema>

export const TimeCreatedSchema = Type.String({
  ref: 'TimeCreated',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
  examples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeCreated = Static<typeof TimeCreatedSchema>

export const TimeLastAccessedSchema = Type.String({
  ref: 'TimeLastAccessed',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
  examples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeLastAccessed = Static<typeof TimeLastAccessedSchema>

export const TimeUpdatedSchema = Type.String({
  ref: 'TimeUpdated',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
  examples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeUpdated = Static<typeof TimeUpdatedSchema>

export const BlobSchema = Type.Object(
  {
    blob_key: Type.Optional(
      Type.String({ description: 'Unique key to the blob', examples: ['foobar'] }),
    ),
    content_type: Type.Optional(
      Type.String({
        description: 'Media type of the resource. Automatically detected when not given in a POST.',
        examples: ['image/png'],
      }),
    ),
    download_url: Type.Optional(UrlSchema),
    filename: Type.Optional(
      Type.String({ description: 'Filename of the blob', examples: ['Foo bar'] }),
    ),
    hash: Type.Optional(
      Type.String({
        description: 'Hash of the blob',
        examples: ['50df961c6c099f778fa50647572ef21f4ef416d52f7e00e311d7dbca1a735f6a'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(IdReadOnlySchema),
    time_created: Type.Optional(TimeCreatedSchema),
    time_last_accessed: Type.Optional(TimeLastAccessedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    upload_url: Type.Optional(UrlSchema),
    url: Type.Optional(UrlSchema),
    key: Type.Unknown(),
  },
  { ref: 'Blob' },
)

export type Blob = Static<typeof BlobSchema>

export const BootCountSchema = Type.Integer({
  ref: 'BootCount',
  description:
    'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
  examples: [22],
  readOnly: true,
})

export type BootCount = Static<typeof BootCountSchema>

export const CodeHexSchema = Type.String({
  ref: 'CodeHex',
  description:
    'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
  examples: ['deadbeef'],
})

export type CodeHex = Static<typeof CodeHexSchema>

export const ConfigSchema = Type.Object(
  {},
  {
    ref: 'Config',
    description:
      'JSON object with possible settings. Refer to individual service documentation for a good overview.',
    examples: [{ foo: 'bar' }],
    readOnly: true,
  },
)

export type Config = Static<typeof ConfigSchema>

export const ConfigRequestSchema = Type.Object(
  {},
  {
    ref: 'ConfigRequest',
    description:
      'Object containing the new configuration. This will be applied automatically when the values are valid.',
    examples: [{ foo: 'bar' }],
  },
)

export type ConfigRequest = Static<typeof ConfigRequestSchema>

export const CustomSchema = Type.Union([
  Type.Any({
    ref: 'Custom',
    description:
      'The `custom` value is only for your custom references, you may use it to save additional attributes. The custom value is not used in any other place. This field may contain any datatype that you like: null (default), string, integer, boolean, object etc...',
    examples: [{ foo: 'bar' }],
  }),
  Type.Null(),
])

export type Custom = Static<typeof CustomSchema>

export const TimeEventSchema = Type.String({
  ref: 'TimeEvent',
  description:
    "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
  examples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeEvent = Static<typeof TimeEventSchema>

export const TimeExpireSchema = Type.String({
  ref: 'TimeExpire',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
  examples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeExpire = Static<typeof TimeExpireSchema>

export const EventTopicActionSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('updated'),
    Type.Literal('deleted'),
    Type.Literal('disappeared'),
    Type.Literal('connection-rssi-changed'),
  ],
  {
    ref: 'EventTopicAction',
    description:
      "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
    examples: ['created'],
  },
)

export type EventTopicAction = Static<typeof EventTopicActionSchema>

export const EventTopicArgumentSchema = Type.Any({
  ref: 'EventTopicArgument',
  description:
    'Extra arguments may be added to a topic string, it depends on the `resource_type` and the `action` what extra arguments are added.',
  examples: [{ foo: 'bar' }],
})

export type EventTopicArgument = Static<typeof EventTopicArgumentSchema>

export const EventTopicResourceTypeSchema = Type.Union(
  [
    Type.Literal('blobs'),
    Type.Literal('items'),
    Type.Literal('keys'),
    Type.Literal('kvpairs'),
    Type.Literal('locations'),
    Type.Literal('presences'),
    Type.Literal('services'),
    Type.Literal('spots'),
    Type.Literal('subscriptions'),
    Type.Literal('users'),
  ],
  {
    ref: 'EventTopicResourceType',
    description:
      'The The available event topic resources types on the API. Is written in its plural form.',
    examples: ['items'],
  },
)

export type EventTopicResourceType = Static<typeof EventTopicResourceTypeSchema>

export const EventSchema = Type.Object(
  {
    id: Type.Optional(IdReadOnlySchema),
    payload: Type.Optional(
      Type.Any({
        description: 'An object containing the payload, if any, of the event.',
        examples: [{ foo: 'bar' }],
      }),
    ),
    time_created: Type.Optional(TimeCreatedSchema),
    time_event: Type.Optional(TimeEventSchema),
    time_expire: Type.Optional(TimeExpireSchema),
    topic: Type.Optional(
      Type.Object({
        action: Type.Optional(EventTopicActionSchema),
        arguments: Type.Optional(EventTopicArgumentSchema),
        resource_id: Type.Optional(IdReadOnlySchema),
        resource_type: Type.Optional(EventTopicResourceTypeSchema),
        resource_url: Type.Optional(UrlSchema),
      }),
    ),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const GeoCoordsSchema = Type.Object(
  {
    lat: Type.Optional(Type.Number({ description: 'Latitude angle in degrees' })),
    lng: Type.Optional(Type.Number({ description: 'Longitude angle in degrees' })),
    time_updated: Type.Optional(TimeUpdatedSchema),
  },
  {
    ref: 'GeoCoords',
    description:
      'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  },
)

export type GeoCoords = Static<typeof GeoCoordsSchema>

export const GeoCoordsReadOnlySchema = Type.Object(
  {
    lat: Type.Optional(Type.Number({ description: 'Latitude angle in degrees', readOnly: true })),
    lng: Type.Optional(Type.Number({ description: 'Longitude angle in degrees', readOnly: true })),
    time_updated: Type.Optional(TimeUpdatedSchema),
  },
  {
    ref: 'GeoCoordsReadOnly',
    description:
      'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
    readOnly: true,
  },
)

export type GeoCoordsReadOnly = Static<typeof GeoCoordsReadOnlySchema>

export const IdSchema = Type.String({
  ref: 'Id',
  description: 'Unique identifier for resource.',
  examples: ['5b7d6cbd7503c445552a1664'],
})

export type Id = Static<typeof IdSchema>

export const IsOnlineSchema = Type.Boolean({
  ref: 'IsOnline',
  description: 'Whether or not this resource is actively connected to the Brain.',
  examples: [true],
  readOnly: true,
})

export type IsOnline = Static<typeof IsOnlineSchema>

export const LabelSchema = Type.String({
  ref: 'Label',
  description:
    'A name or a label for this resource. This is used in the user interface, may be empty.',
  examples: ['Foo Bar'],
})

export type Label = Static<typeof LabelSchema>

export const LocationRequestSchema = Type.String({
  ref: 'LocationRequest',
  description:
    'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
  examples: ['5b7d6cbd7503c445552a1664'],
})

export type LocationRequest = Static<typeof LocationRequestSchema>

export const MetadataSchema = Type.Object(
  {},
  {
    ref: 'Metadata',
    description:
      'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
    examples: [{ foo: 'bar' }],
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const ItemUpdateSchema = Type.Object(
  {
    config_request: Type.Optional(ConfigRequestSchema),
    custom: Type.Optional(CustomSchema),
    label: Type.Optional(LabelSchema),
    location_request: Type.Optional(LocationRequestSchema),
    metadata: Type.Optional(MetadataSchema),
  },
  { ref: 'ItemUpdate' },
)

export type ItemUpdate = Static<typeof ItemUpdateSchema>

export const MoveCountSchema = Type.Integer({
  ref: 'MoveCount',
  description:
    "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
  examples: [4523],
  readOnly: true,
})

export type MoveCount = Static<typeof MoveCountSchema>

export const ItemProtocolSchema = Type.Union(
  [
    Type.Literal('altbeacon'),
    Type.Literal('uniwear'),
    Type.Literal('nfc'),
    Type.Literal('generic'),
    Type.Literal('eddystone'),
    Type.Literal('epcgen2'),
    Type.Literal('ibeacon'),
    Type.Literal('nanoble'),
  ],
  {
    ref: 'ItemProtocol',
    description: 'Type of protocol that was used to decode this item.',
    examples: ['epcgen2'],
  },
)

export type ItemProtocol = Static<typeof ItemProtocolSchema>

export const ListOfSetIdsSchema = Type.Array(IdReadOnlySchema, {
  ref: 'ListOfSetIds',
  description: 'List of set ids',
  readOnly: true,
})

export type ListOfSetIds = Static<typeof ListOfSetIdsSchema>

export const TechnologySchema = Type.Union(
  [Type.Literal('bluetooth'), Type.Literal('optical'), Type.Literal('rfid')],
  {
    ref: 'Technology',
    description: 'Type of technology that was used to detect this item.',
    examples: ['rfid'],
  },
)

export type Technology = Static<typeof TechnologySchema>

export const TimeMovedSchema = Type.String({
  ref: 'TimeMoved',
  description:
    'Last time this item moved. This is the last time that the location for this item was changed.',
  examples: ['2018-08-30T09:51:59.737Z'],
  readOnly: true,
})

export type TimeMoved = Static<typeof TimeMovedSchema>

export const ItemTypeSchema = Type.Union(
  [
    Type.Literal('barcode'),
    Type.Literal('bluetitan'),
    Type.Literal('gbtag'),
    Type.Literal('relay'),
    Type.Literal('smarttag'),
    Type.Literal('tag'),
  ],
  { ref: 'ItemType', description: 'Type of item.', examples: ['tag'] },
)

export type ItemType = Static<typeof ItemTypeSchema>

export const LocationSchema = Type.Object(
  {
    custom: Type.Optional(CustomSchema),
    id: Type.Optional(IdReadOnlySchema),
    label: Type.Optional(LabelSchema),
    metadata: Type.Optional(MetadataSchema),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'Location', readOnly: true },
)

export type Location = Static<typeof LocationSchema>

export const ItemSchema = Type.Intersect(
  [
    ItemUpdateSchema,
    Type.Object({
      code_hex: Type.Optional(CodeHexSchema),
      geo_coords: Type.Optional(GeoCoordsReadOnlySchema),
      id: Type.Optional(IdReadOnlySchema),
      is_present: Type.Optional(
        Type.Boolean({
          description:
            "Is this item actively detected in one of the zones at this moment? True when it is, false if it's not.",
          examples: [true],
          readOnly: true,
        }),
      ),
      move_count: Type.Optional(MoveCountSchema),
      protocol: Type.Optional(ItemProtocolSchema),
      sets: Type.Optional(ListOfSetIdsSchema),
      technology: Type.Optional(TechnologySchema),
      time_created: Type.Optional(TimeCreatedSchema),
      time_last_present: Type.Optional(
        Type.String({
          description: 'Last time the item was present.',
          examples: ['2018-08-30T09:51:59.737Z'],
          readOnly: true,
        }),
      ),
      time_moved: Type.Optional(TimeMovedSchema),
      time_updated: Type.Optional(TimeUpdatedSchema),
      type: Type.Optional(ItemTypeSchema),
      url: Type.Optional(UrlSchema),
    }),
    Type.Union([
      Type.Object({ location: Type.Optional(LocationSchema) }),
      Type.Object({ location_id: Type.Optional(IdReadOnlySchema) }),
      Type.Object({ location_url: Type.Optional(UrlSchema) }),
    ]),
  ],
  { ref: 'Item' },
)

export type Item = Static<typeof ItemSchema>

export const ItemListSchema = Type.Object(
  {
    custom: Type.Optional(CustomSchema),
    id: Type.Optional(IdReadOnlySchema),
    label: Type.Optional(LabelSchema),
    list: Type.Optional(UrlSchema),
    metadata: Type.Optional(MetadataSchema),
    sha1: Type.Optional(
      Type.String({
        description: 'The sha1 checksum of the list. This will change when the list is mutated.',
        readOnly: true,
      }),
    ),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    total: Type.Optional(
      Type.Integer({
        description: 'Total amount of items in this set',
        examples: [2],
        readOnly: true,
      }),
    ),
  },
  { ref: 'ItemList' },
)

export type ItemList = Static<typeof ItemListSchema>

export const KeySchema = Type.Object(
  {
    id: Type.Optional(IdReadOnlySchema),
    is_read_only: Type.Optional(
      Type.Boolean({ description: 'Whether or not this key can only read and not write.' }),
    ),
    label: Type.Optional(Type.String({ description: 'Custom label for this API key.' })),
    secret: Type.Optional(
      Type.String({
        description: 'The secret token for authentication.',
        examples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'],
        readOnly: true,
      }),
    ),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'Key' },
)

export type Key = Static<typeof KeySchema>

export const KeyValuePairUpdateSchema = Type.Object(
  {
    kv_value: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The value of the key value pair.', examples: ['all the bars'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'KeyValuePairUpdate' },
)

export type KeyValuePairUpdate = Static<typeof KeyValuePairUpdateSchema>

export const KeyValuePairSchema = Type.Intersect(
  [
    KeyValuePairUpdateSchema,
    Type.Object({
      id: Type.Optional(IdReadOnlySchema),
      kv_key: Type.Optional(
        Type.String({ description: 'Unique identifier for the value.', examples: ['foo'] }),
      ),
      kv_value: Type.Optional(
        Type.Union([
          Type.Any({ description: 'The value of the key value pair.', examples: ['all the bars'] }),
          Type.Null(),
        ]),
      ),
      time_created: Type.Optional(TimeCreatedSchema),
      time_updated: Type.Optional(TimeUpdatedSchema),
      url: Type.Optional(UrlSchema),
    }),
  ],
  { ref: 'KeyValuePair' },
)

export type KeyValuePair = Static<typeof KeyValuePairSchema>

export const ListOfItemIdsSchema = Type.Array(IdReadOnlySchema, {
  ref: 'ListOfItemIds',
  description: 'List of item ids',
})

export type ListOfItemIds = Static<typeof ListOfItemIdsSchema>

export const RuleEnabledSchema = Type.Boolean({
  ref: 'RuleEnabled',
  description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
  examples: [true],
})

export type RuleEnabled = Static<typeof RuleEnabledSchema>

export const LocationRuleParametersSchema = Type.Object(
  {},
  {
    ref: 'LocationRuleParameters',
    description:
      'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
  },
)

export type LocationRuleParameters = Static<typeof LocationRuleParametersSchema>

export const LocationRuleTypeSchema = Type.Union(
  [
    Type.Literal('allow'),
    Type.Literal('disallow'),
    Type.Literal('disappeared'),
    Type.Literal('debounce'),
  ],
  {
    ref: 'LocationRuleType',
    description:
      'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
  },
)

export type LocationRuleType = Static<typeof LocationRuleTypeSchema>

export const LocationRuleSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Object({ from_location: Type.Optional(LocationSchema) }),
            Type.Object({ from_location_id: Type.Optional(IdReadOnlySchema) }),
            Type.Object({ from_location_url: Type.Optional(UrlSchema) }),
          ]),
          Type.Union([
            Type.Object({ to_location: Type.Optional(LocationSchema) }),
            Type.Object({ to_location_id: Type.Optional(IdReadOnlySchema) }),
            Type.Object({ to_location_url: Type.Optional(UrlSchema) }),
          ]),
        ],
        {
          description:
            'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location.',
        },
      ),
    ),
    enabled: Type.Optional(RuleEnabledSchema),
    id: Type.Optional(IdReadOnlySchema),
    label: Type.Optional(LabelSchema),
    parameters: Type.Optional(LocationRuleParametersSchema),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    type: Type.Optional(LocationRuleTypeSchema),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'LocationRule' },
)

export type LocationRule = Static<typeof LocationRuleSchema>

export const LocationRuleUpdateSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Object(
        { from_location: Type.Optional(IdSchema), to_location: Type.Optional(IdSchema) },
        {
          description:
            'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
        },
      ),
    ),
    enabled: Type.Optional(RuleEnabledSchema),
    label: Type.Optional(LabelSchema),
    parameters: Type.Optional(LocationRuleParametersSchema),
    type: Type.Optional(LocationRuleTypeSchema),
  },
  { ref: 'LocationRuleUpdate' },
)

export type LocationRuleUpdate = Static<typeof LocationRuleUpdateSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  description: 'Human readable name for the resource.',
  examples: ['Foo Bar'],
  readOnly: true,
})

export type Name = Static<typeof NameSchema>

export const ProximitySchema = Type.Union(
  [Type.Literal('far'), Type.Literal('near'), Type.Literal('immediate')],
  {
    ref: 'Proximity',
    description:
      "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
    examples: ['immediate'],
  },
)

export type Proximity = Static<typeof ProximitySchema>

export const PresenceSchema = Type.Object(
  {
    id: Type.Optional(IdReadOnlySchema),
    item: Type.Optional(ItemSchema),
    item_id: Type.Optional(IdReadOnlySchema),
    item_url: Type.Optional(UrlSchema),
    location: Type.Optional(LocationSchema),
    location_id: Type.Optional(IdReadOnlySchema),
    location_url: Type.Optional(UrlSchema),
    proximity: Type.Optional(ProximitySchema),
    technology: Type.Optional(TechnologySchema),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'Presence' },
)

export type Presence = Static<typeof PresenceSchema>

export const RequestCounterSchema = Type.Integer({
  ref: 'RequestCounter',
  description: 'The total number of HTTP requests that this resource has done.',
  examples: [73807],
  readOnly: true,
})

export type RequestCounter = Static<typeof RequestCounterSchema>

export const ResponseDefaultResourceSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.Object({ id: Type.Optional(IdReadOnlySchema), url: Type.Optional(UrlSchema) }),
    ),
    status: Type.Optional(Type.Integer({ description: 'Status code', examples: [200] })),
  },
  { ref: 'ResponseDefaultResource' },
)

export type ResponseDefaultResource = Static<typeof ResponseDefaultResourceSchema>

export const ResponseEnvelopeSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of items in the response (as set in the query or by default).',
        examples: [293401],
      }),
    ),
    count_current: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items available to return.',
        examples: [100],
      }),
    ),
    is_limited: Type.Optional(
      Type.Boolean({
        description: 'Becomes false when the number of results is smaller than limit.',
        examples: [true],
      }),
    ),
    next_url: Type.Optional(
      Type.String({
        description: 'URL to the next page of items. ( null if none)',
        examples: ['https://brain.intellifi.nl/api/items?before_id=5b599c427503c44239cf0399'],
      }),
    ),
    query_duration_ms: Type.Optional(
      Type.Integer({
        description: 'Amount of time, in milliseconds, the request needed to complete.',
        examples: [42],
      }),
    ),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'ResponseEnvelope' },
)

export type ResponseEnvelope = Static<typeof ResponseEnvelopeSchema>

export const ResponseListResourceSchema = Type.Object(
  {
    status: Type.Optional(Type.Integer({ description: 'Status code', examples: [200] })),
    total: Type.Optional(Type.Integer({ description: 'Total items in the list', examples: [2] })),
  },
  { ref: 'ResponseListResource' },
)

export type ResponseListResource = Static<typeof ResponseListResourceSchema>

export const RestartRequestSchema = Type.Boolean({
  ref: 'RestartRequest',
  description: 'Set this to `true` to send a reset request for the specific resource.',
  examples: [true],
})

export type RestartRequest = Static<typeof RestartRequestSchema>

export const SensesSchema = Type.Object(
  {},
  {
    ref: 'Senses',
    description:
      'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
    examples: [{ foo: 'bar' }],
    readOnly: true,
  },
)

export type Senses = Static<typeof SensesSchema>

export const SensesRequestSchema = Type.Object(
  {},
  {
    ref: 'SensesRequest',
    description:
      'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
    examples: [{ foo: 'bar' }],
  },
)

export type SensesRequest = Static<typeof SensesRequestSchema>

export const SerialNumberSchema = Type.Integer({
  ref: 'SerialNumber',
  description:
    "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
  examples: [1337],
  readOnly: true,
})

export type SerialNumber = Static<typeof SerialNumberSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  description: 'Current running version of the resource.',
  examples: ['1.2.3'],
  readOnly: true,
})

export type Version = Static<typeof VersionSchema>

export const ServiceSchema = Type.Object(
  {
    boot_count: Type.Optional(BootCountSchema),
    config: Type.Optional(ConfigSchema),
    config_request: Type.Optional(ConfigRequestSchema),
    id: Type.Optional(IdReadOnlySchema),
    name: Type.Optional(NameSchema),
    restart_request: Type.Optional(RestartRequestSchema),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    url: Type.Optional(UrlSchema),
    version: Type.Optional(VersionSchema),
  },
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const SpotBaseSchema = Type.Object(
  {
    antenna_report_locations: Type.Optional(
      Type.Array(
        Type.Object({
          antenna_number: Type.Optional(
            Type.Integer({ description: 'Antenna number', examples: [1] }),
          ),
          report_location: Type.Optional(LocationSchema),
          report_location_id: Type.Optional(IdReadOnlySchema),
          report_location_url: Type.Optional(UrlSchema),
        }),
        {
          description:
            'You may configure this field to an object which couples individual antenna ports to locations.',
        },
      ),
    ),
    config: Type.Optional(ConfigSchema),
    config_request: Type.Optional(ConfigRequestSchema),
    geo_coords: Type.Optional(GeoCoordsSchema),
    id: Type.Optional(IdReadOnlySchema),
    is_online: Type.Optional(IsOnlineSchema),
    request_counter: Type.Optional(RequestCounterSchema),
    senses: Type.Optional(SensesSchema),
    senses_request: Type.Optional(SensesRequestSchema),
    serial_number: Type.Optional(SerialNumberSchema),
    status: Type.Optional(
      Type.Any({
        description:
          'An object with specific information about the spot, directly send by the spot itself when the connection is created.',
        examples: [{ foo: 'bar' }],
        readOnly: true,
      }),
    ),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'SpotBase' },
)

export type SpotBase = Static<typeof SpotBaseSchema>

export const SpotGetSchema = Type.Intersect(
  [
    SpotBaseSchema,
    Type.Union([
      Type.Object({ report_location: Type.Optional(LocationSchema) }),
      Type.Object({ report_location_id: Type.Optional(IdReadOnlySchema) }),
      Type.Object({ report_location_url: Type.Optional(UrlSchema) }),
    ]),
  ],
  { ref: 'SpotGet' },
)

export type SpotGet = Static<typeof SpotGetSchema>

export const SpotListSchema = Type.Object(
  {
    custom: Type.Optional(CustomSchema),
    id: Type.Optional(IdReadOnlySchema),
    label: Type.Optional(LabelSchema),
    list: Type.Optional(UrlSchema),
    metadata: Type.Optional(MetadataSchema),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    total: Type.Optional(
      Type.Integer({
        description: 'Total amount of spots in this set',
        examples: [2],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SpotList' },
)

export type SpotList = Static<typeof SpotListSchema>

export const SpotSetBaseSchema = Type.Object(
  {
    created_by: Type.Optional(
      Type.String({
        description:
          "Who was responsible for the creation of this spot list. Value determines who's allowed to manages this object.",
        readOnly: true,
      }),
    ),
    id: Type.Optional(IdReadOnlySchema),
    setid: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 255,
        description: 'Spot set unique identifier. Must be unique within a single device',
      }),
    ),
    spot_id: Type.Optional(IdReadOnlySchema),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
  },
  { ref: 'SpotSetBase' },
)

export type SpotSetBase = Static<typeof SpotSetBaseSchema>

export const SpotSetTypeAnySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('any', {
        description: 'Spot set type `any`; A wildcard that matches all type of items',
      }),
    ),
  },
  { ref: 'SpotSetTypeAny' },
)

export type SpotSetTypeAny = Static<typeof SpotSetTypeAnySchema>

export const SpotSetTypeAreacodeSchema = Type.Object(
  {
    area_code: Type.Optional(Type.Integer({ minimum: 1, description: 'Area Code' })),
    type: Type.Optional(
      Type.Literal('areacode', {
        description:
          'Spot set type `areacode`; Matches Item with the same Area Code as specified by this set',
      }),
    ),
  },
  { ref: 'SpotSetTypeAreacode' },
)

export type SpotSetTypeAreacode = Static<typeof SpotSetTypeAreacodeSchema>

export const SpotSetTypeCodelengthSchema = Type.Object(
  {
    length_bits: Type.Optional(
      Type.Integer({ minimum: 1, description: 'The length of the item code in bits' }),
    ),
    type: Type.Optional(
      Type.Literal('codelength', {
        description:
          'Spot set type `codelength`; Matches all Item codes that have the exact same length in bits as specified by this value',
      }),
    ),
  },
  { ref: 'SpotSetTypeCodelength' },
)

export type SpotSetTypeCodelength = Static<typeof SpotSetTypeCodelengthSchema>

export const SpotSetTypeCodemaskSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ minLength: 2, maxLength: 84, description: 'Item code' })),
    mask: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 84,
        description: 'Mask which part of the code should match.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('codemask', {
        description:
          'Spot set type `codemask`; Matches all Items that return true as a result of using the following equation ((Item.code & Item.mask) == (Set.code & Set.mask)).',
      }),
    ),
  },
  { ref: 'SpotSetTypeCodemask' },
)

export type SpotSetTypeCodemask = Static<typeof SpotSetTypeCodemaskSchema>

export const SpotSetTypeCoderangeSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({ minLength: 2, maxLength: 84, description: 'End of the code range' }),
    ),
    start: Type.Optional(
      Type.String({ minLength: 2, maxLength: 84, description: 'Start of the code range' }),
    ),
    type: Type.Optional(
      Type.Literal('coderange', {
        description:
          'Spot set type `coderange`; Matches all Items codes if within specified range as specified by this set',
      }),
    ),
  },
  { ref: 'SpotSetTypeCoderange' },
)

export type SpotSetTypeCoderange = Static<typeof SpotSetTypeCoderangeSchema>

export const SpotSetTypeExtendedSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ minLength: 1, maxLength: 32, description: 'Extended data property key' }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('gt'),
          Type.Literal('gte'),
          Type.Literal('eq'),
          Type.Literal('in'),
          Type.Literal('ne'),
          Type.Literal('lt'),
          Type.Literal('lte'),
          Type.Literal('starts'),
          Type.Literal('ends'),
        ],
        { description: 'Operator' },
      ),
    ),
    type: Type.Optional(
      Type.Literal('extended', {
        description:
          'Spot set type `extended`; Items that have the extended property (key) and match the requirement for value using the specified operator, as specified by this set',
      }),
    ),
    value: Type.Optional(
      Type.Union(
        [
          Type.String({ minLength: 2, maxLength: 100 }),
          Type.String({ minLength: 1, maxLength: 100 }),
          Type.Number(),
          Type.Integer(),
          Type.Boolean(),
        ],
        { description: 'Extended data property value.' },
      ),
    ),
  },
  { ref: 'SpotSetTypeExtended' },
)

export type SpotSetTypeExtended = Static<typeof SpotSetTypeExtendedSchema>

export const SpotSetTypeListSchema = Type.Object(
  {
    itemlist_id: Type.Optional(IdSchema),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2000,
        description: 'Number, list limit, default `1000` if not specified.',
      }),
    ),
    mutation: Type.Optional(
      Type.String({
        description:
          'Last mutation that was synchronized to the device. This is used for internal synchronization between the device and the server.',
        readOnly: true,
      }),
    ),
    restrictions: Type.Optional(
      Type.Object(
        {
          allow_server_edit: Type.Optional(
            Type.Boolean({ description: 'Server can change this set.' }),
          ),
          allow_spot_edit: Type.Optional(
            Type.Boolean({
              description:
                'Spots can change set, differences from the brain server will be merged with the device',
            }),
          ),
        },
        { description: 'Restrict changes spot and brain.' },
      ),
    ),
    sha1: Type.Optional(
      Type.String({
        description: 'The sha1 checksum of the list. This will change when the list is mutated.',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'Total amount of items in this set',
        examples: [2],
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Literal('list', {
        description:
          'Spot set type `list`; List of items. Matches this set if Item is part of this list.',
      }),
    ),
  },
  { ref: 'SpotSetTypeList' },
)

export type SpotSetTypeList = Static<typeof SpotSetTypeListSchema>

export const SpotSetTypeProtocolSchema = Type.Object(
  {
    item_protocol: Type.Optional(ItemProtocolSchema),
    type: Type.Optional(
      Type.Literal('protocol', {
        description:
          'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
      }),
    ),
  },
  { ref: 'SpotSetTypeProtocol' },
)

export type SpotSetTypeProtocol = Static<typeof SpotSetTypeProtocolSchema>

export const SpotSetTypeTechnologySchema = Type.Object(
  {
    item_technology: Type.Optional(TechnologySchema),
    type: Type.Optional(
      Type.Literal('technology', {
        description:
          'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
      }),
    ),
  },
  { ref: 'SpotSetTypeTechnology' },
)

export type SpotSetTypeTechnology = Static<typeof SpotSetTypeTechnologySchema>

export const SpotSetTypeTypeSchema = Type.Object(
  {
    item_type: Type.Optional(ItemTypeSchema),
    type: Type.Optional(
      Type.Literal('type', {
        description:
          'Spot set type `type`; Matches Items with the same Type as specified by this set.',
      }),
    ),
  },
  { ref: 'SpotSetTypeType' },
)

export type SpotSetTypeType = Static<typeof SpotSetTypeTypeSchema>

export const SpotSetSchema = Type.Intersect(
  [
    SpotSetBaseSchema,
    Type.Union([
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
  ],
  { ref: 'SpotSet' },
)

export type SpotSet = Static<typeof SpotSetSchema>

export const SpotSetCreateSchema = Type.Intersect(
  [
    SpotSetBaseSchema,
    Type.Union([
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
  ],
  { ref: 'SpotSetCreate' },
)

export type SpotSetCreate = Static<typeof SpotSetCreateSchema>

export const SpotSetUpdateSchema = Type.Object(
  {
    delete: Type.Optional(
      Type.Boolean({
        description:
          'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
      }),
    ),
  },
  { ref: 'SpotSetUpdate' },
)

export type SpotSetUpdate = Static<typeof SpotSetUpdateSchema>

export const SpotUpdateSchema = Type.Intersect(
  [SpotBaseSchema, Type.Object({ report_location: Type.Optional(IdSchema) })],
  { ref: 'SpotUpdate' },
)

export type SpotUpdate = Static<typeof SpotUpdateSchema>

export const SubscriptionSchema = Type.Object(
  {
    custom: Type.Optional(CustomSchema),
    database_hold_time_h: Type.Optional(
      Type.Integer({
        description:
          'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
        examples: [2],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Additional field to add some notes about this subscription.',
          examples: ['Item events'],
        }),
        Type.Null(),
      ]),
    ),
    events_url: Type.Optional(UrlSchema),
    id: Type.Optional(IdReadOnlySchema),
    populate_events: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
      }),
    ),
    target_delivery_last_failure: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
          readOnly: true,
        },
      ),
    ),
    target_delivery_status: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
          readOnly: true,
        },
      ),
    ),
    target_retry: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
      }),
    ),
    target_url: Type.Optional(
      Type.String({
        description:
          "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
      }),
    ),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeUpdatedSchema),
    topic_filter: Type.Optional(
      Type.String({
        description:
          'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
        examples: ['items/#'],
      }),
    ),
    url: Type.Optional(UrlSchema),
    verify_target_certificate: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
      }),
    ),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const UserSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'Email address', examples: ['user@intellifi.nl'] }),
    ),
    first_name: Type.Optional(Type.String({ description: 'First name', examples: ['Foo'] })),
    id: Type.Optional(IdReadOnlySchema),
    is_admin: Type.Optional(
      Type.Boolean({ description: 'Whether or not this is an administrator.' }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description: "Whether or not this user is locked and can't change the password.",
      }),
    ),
    last_name: Type.Optional(Type.String({ description: 'Last name', examples: ['Bar'] })),
    password: Type.Optional(
      Type.String({
        description: 'Password of the user',
        examples: ['password1'],
        writeOnly: true,
      }),
    ),
    time_created: Type.Optional(TimeCreatedSchema),
    time_updated: Type.Optional(TimeCreatedSchema),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const AfterParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const AfterCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AfterIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BeforeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BeforeCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BeforeIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CodeHexParamsSchema = resolver(toStandardSchemaV1(CodeHexSchema))
export const FromParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FromCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FromIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdParamsSchema = resolver(toStandardSchemaV1(IdReadOnlySchema))
export const IdOnlyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IsOnlineParamsSchema = resolver(toStandardSchemaV1(IsOnlineSchema))
export const IsPresentParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ItemParamsSchema = resolver(toStandardSchemaV1(IdReadOnlySchema))
export const LabelParamsSchema = resolver(toStandardSchemaV1(LabelSchema))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const LocationParamsSchema = resolver(toStandardSchemaV1(IdReadOnlySchema))
export const LocationRuleTypeParamsSchema = resolver(toStandardSchemaV1(LocationRuleTypeSchema))
export const MetadataParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MoveCountParamsSchema = resolver(toStandardSchemaV1(MoveCountSchema))
export const NameParamsSchema = resolver(toStandardSchemaV1(NameSchema))
export const PathIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PopulateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProtocolParamsSchema = resolver(toStandardSchemaV1(ItemProtocolSchema))
export const ProximityParamsSchema = resolver(toStandardSchemaV1(ProximitySchema))
export const RequestCounterParamsSchema = resolver(toStandardSchemaV1(RequestCounterSchema))
export const ResultsOnlyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const RuleEnabledParamsSchema = resolver(toStandardSchemaV1(RuleEnabledSchema))
export const SelectParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SerialNumberParamsSchema = resolver(toStandardSchemaV1(SerialNumberSchema))
export const SetsParamsSchema = resolver(toStandardSchemaV1(IdReadOnlySchema))
export const SortParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '-id' }))),
)
export const TechnologyParamsSchema = resolver(toStandardSchemaV1(TechnologySchema))
export const TextParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeCreatedParamsSchema = resolver(toStandardSchemaV1(TimeCreatedSchema))
export const TimeEventParamsSchema = resolver(toStandardSchemaV1(TimeExpireSchema))
export const TimeExpireParamsSchema = resolver(toStandardSchemaV1(TimeExpireSchema))
export const TimeLastPresentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeMovedParamsSchema = resolver(toStandardSchemaV1(TimeMovedSchema))
export const TimeUpdatedParamsSchema = resolver(toStandardSchemaV1(TimeUpdatedSchema))
export const TimeoutSParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TopicActionParamsSchema = resolver(toStandardSchemaV1(EventTopicActionSchema))
export const TopicResourceParamsSchema = resolver(toStandardSchemaV1(IdReadOnlySchema))
export const TopicResourceTypeParamsSchema = resolver(
  toStandardSchemaV1(EventTopicResourceTypeSchema),
)
export const TypeParamsSchema = resolver(toStandardSchemaV1(ItemTypeSchema))
export const UntilParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UntilCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UntilIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
  description: 'A JSON object containing item list information',
  required: true,
}
export const KeyRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(KeySchema)) } },
  description: 'A JSON object containing key information',
  required: true,
}
export const LocationRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
  description: 'A JSON object containing location information',
  required: true,
}
export const SpotListRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SpotListSchema)) } },
  description: 'A JSON object containing spot list information',
  required: true,
}
export const SpotSetRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SpotSetCreateSchema)) } },
  description: 'A JSON object containing spot set information',
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) } },
  description: 'A JSON object containing sibscription information',
  required: true,
}
export const UserRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
  description: 'A JSON object containing user information',
  required: true,
}

export const _200OkDeleteResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ResponseDefaultResourceSchema)) },
  },
  description: 'A JSON object containing the deleted resource',
}
export const _200OkDeleteListResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ResponseListResourceSchema)) },
  },
  description: 'A JSON object containing the status and the total amount of items in the list',
}
export const _200OkPutResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ResponseDefaultResourceSchema)) },
  },
  description: 'A JSON object containing the modified resource',
}
export const OkPostResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ResponseDefaultResourceSchema)) },
  },
  description: 'A JSON object containing the newly added resource',
}
export const OkPostListResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ResponseListResourceSchema)) },
  },
  description:
    'A JSON object containing the status and the total amount of items in the newly added list',
}
