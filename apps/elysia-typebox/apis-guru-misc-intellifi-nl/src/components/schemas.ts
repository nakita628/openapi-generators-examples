import { t } from 'elysia'

export const UrlSchema = t.String({
  example: 'https://brain.intellifi.nl/api/foobar',
  description: 'Url to the individual resource.',
  readOnly: true,
})

export const IdReadOnlySchema = t.String({
  example: '5b7d6cbd7503c445552a1664',
  description: 'Unique identifier for resource.',
  readOnly: true,
})

export const TimeCreatedSchema = t.String({
  example: '2018-08-30T09:51:59.737Z',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
  readOnly: true,
})

export const TimeLastAccessedSchema = t.String({
  example: '2018-08-30T09:51:59.737Z',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
  readOnly: true,
})

export const TimeUpdatedSchema = t.String({
  example: '2018-08-30T09:51:59.737Z',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
  readOnly: true,
})

export const BlobSchema = t.Object({
  blob_key: t.Optional(t.String({ example: 'foobar', description: 'Unique key to the blob' })),
  content_type: t.Optional(
    t.String({
      example: 'image/png',
      description: 'Media type of the resource. Automatically detected when not given in a POST.',
    }),
  ),
  download_url: t.Optional(UrlSchema),
  filename: t.Optional(t.String({ example: 'Foo bar', description: 'Filename of the blob' })),
  hash: t.ReadonlyOptional(
    t.String({
      example: '50df961c6c099f778fa50647572ef21f4ef416d52f7e00e311d7dbca1a735f6a',
      description: 'Hash of the blob',
      readOnly: true,
    }),
  ),
  id: t.Optional(IdReadOnlySchema),
  time_created: t.Optional(TimeCreatedSchema),
  time_last_accessed: t.Optional(TimeLastAccessedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  upload_url: t.Optional(UrlSchema),
  url: t.Optional(UrlSchema),
})

export const BootCountSchema = t.Integer({
  maximum: 9007199254740991,
  example: 22,
  description:
    'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
  readOnly: true,
})

export const CodeHexSchema = t.String({
  example: 'deadbeef',
  description:
    'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
})

export const ConfigSchema = t.Object(
  {},
  {
    example: { foo: 'bar' },
    description:
      'JSON object with possible settings. Refer to individual service documentation for a good overview.',
    readOnly: true,
  },
)

export const ConfigRequestSchema = t.Object(
  {},
  {
    example: { foo: 'bar' },
    description:
      'Object containing the new configuration. This will be applied automatically when the values are valid.',
  },
)

export const CustomSchema = t.Unknown()

export const TimeEventSchema = t.String({
  example: '2018-08-30T09:51:59.737Z',
  description:
    "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
  readOnly: true,
})

export const TimeExpireSchema = t.String({
  example: '2018-08-30T09:51:59.737Z',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
  readOnly: true,
})

export const EventTopicActionSchema = t.UnionEnum(
  ['created', 'updated', 'deleted', 'disappeared', 'connection-rssi-changed'],
  {
    example: 'created',
    description:
      "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
    default: undefined,
  },
)

export const EventTopicArgumentSchema = t.Unknown()

export const EventTopicResourceTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'items',
    description:
      'The The available event topic resources types on the API. Is written in its plural form.',
    default: undefined,
  },
)

export const EventSchema = t.Object({
  id: t.Optional(IdReadOnlySchema),
  payload: t.Optional(t.Unknown()),
  time_created: t.Optional(TimeCreatedSchema),
  time_event: t.Optional(TimeEventSchema),
  time_expire: t.Optional(TimeExpireSchema),
  topic: t.Optional(
    t.Object({
      action: t.Optional(EventTopicActionSchema),
      arguments: t.Optional(EventTopicArgumentSchema),
      resource_id: t.Optional(IdReadOnlySchema),
      resource_type: t.Optional(EventTopicResourceTypeSchema),
      resource_url: t.Optional(UrlSchema),
    }),
  ),
  url: t.Optional(UrlSchema),
})

export const GeoCoordsSchema = t.Object(
  {
    lat: t.Optional(t.Number({ description: 'Latitude angle in degrees' })),
    lng: t.Optional(t.Number({ description: 'Longitude angle in degrees' })),
    time_updated: t.Optional(TimeUpdatedSchema),
  },
  {
    description:
      'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  },
)

export const GeoCoordsReadOnlySchema = t.Object(
  {
    lat: t.ReadonlyOptional(t.Number({ description: 'Latitude angle in degrees', readOnly: true })),
    lng: t.ReadonlyOptional(
      t.Number({ description: 'Longitude angle in degrees', readOnly: true }),
    ),
    time_updated: t.Optional(TimeUpdatedSchema),
  },
  {
    description:
      'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
    readOnly: true,
  },
)

export const IdSchema = t.String({
  example: '5b7d6cbd7503c445552a1664',
  description: 'Unique identifier for resource.',
})

export const IsOnlineSchema = t.Boolean({
  example: true,
  description: 'Whether or not this resource is actively connected to the Brain.',
  readOnly: true,
})

export const LabelSchema = t.String({
  example: 'Foo Bar',
  description:
    'A name or a label for this resource. This is used in the user interface, may be empty.',
})

export const LocationRequestSchema = t.String({
  example: '5b7d6cbd7503c445552a1664',
  description:
    'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
})

export const MetadataSchema = t.Object(
  {},
  {
    example: { foo: 'bar' },
    description:
      'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
  },
)

export const ItemUpdateSchema = t.Object({
  config_request: t.Optional(ConfigRequestSchema),
  custom: t.Optional(CustomSchema),
  label: t.Optional(LabelSchema),
  location_request: t.Optional(LocationRequestSchema),
  metadata: t.Optional(MetadataSchema),
})

export const MoveCountSchema = t.Integer({
  maximum: 9007199254740991,
  example: 4523,
  description:
    "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
  readOnly: true,
})

export const ItemProtocolSchema = t.UnionEnum(
  ['altbeacon', 'uniwear', 'nfc', 'generic', 'eddystone', 'epcgen2', 'ibeacon', 'nanoble'],
  {
    example: 'epcgen2',
    description: 'Type of protocol that was used to decode this item.',
    default: undefined,
  },
)

export const ListOfSetIdsSchema = t.Array(IdReadOnlySchema, {
  description: 'List of set ids',
  readOnly: true,
})

export const TechnologySchema = t.UnionEnum(['bluetooth', 'optical', 'rfid'], {
  example: 'rfid',
  description: 'Type of technology that was used to detect this item.',
  default: undefined,
})

export const TimeMovedSchema = t.String({
  example: '2018-08-30T09:51:59.737Z',
  description:
    'Last time this item moved. This is the last time that the location for this item was changed.',
  readOnly: true,
})

export const ItemTypeSchema = t.UnionEnum(
  ['barcode', 'bluetitan', 'gbtag', 'relay', 'smarttag', 'tag'],
  { example: 'tag', description: 'Type of item.', default: undefined },
)

export const LocationSchema = t.Object(
  {
    custom: t.Optional(CustomSchema),
    id: t.Optional(IdReadOnlySchema),
    label: t.Optional(LabelSchema),
    metadata: t.Optional(MetadataSchema),
    time_created: t.Optional(TimeCreatedSchema),
    time_updated: t.Optional(TimeUpdatedSchema),
    url: t.Optional(UrlSchema),
  },
  { readOnly: true },
)

export const ItemSchema = t.Intersect([
  ItemUpdateSchema,
  t.Object({
    code_hex: t.Optional(CodeHexSchema),
    geo_coords: t.Optional(GeoCoordsReadOnlySchema),
    id: t.Optional(IdReadOnlySchema),
    is_present: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          "Is this item actively detected in one of the zones at this moment? True when it is, false if it's not.",
        readOnly: true,
      }),
    ),
    move_count: t.Optional(MoveCountSchema),
    protocol: t.Optional(ItemProtocolSchema),
    sets: t.Optional(ListOfSetIdsSchema),
    technology: t.Optional(TechnologySchema),
    time_created: t.Optional(TimeCreatedSchema),
    time_last_present: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description: 'Last time the item was present.',
        readOnly: true,
      }),
    ),
    time_moved: t.Optional(TimeMovedSchema),
    time_updated: t.Optional(TimeUpdatedSchema),
    type: t.Optional(ItemTypeSchema),
    url: t.Optional(UrlSchema),
  }),
  t.Union([
    t.Object({ location: t.Optional(LocationSchema) }),
    t.Object({ location_id: t.Optional(IdReadOnlySchema) }),
    t.Object({ location_url: t.Optional(UrlSchema) }),
  ]),
])

export const ItemListSchema = t.Object({
  custom: t.Optional(CustomSchema),
  id: t.Optional(IdReadOnlySchema),
  label: t.Optional(LabelSchema),
  list: t.Optional(UrlSchema),
  metadata: t.Optional(MetadataSchema),
  sha1: t.ReadonlyOptional(
    t.String({
      description: 'The sha1 checksum of the list. This will change when the list is mutated.',
      readOnly: true,
    }),
  ),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  total: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Total amount of items in this set',
      readOnly: true,
    }),
  ),
})

export const KeySchema = t.Object({
  id: t.Optional(IdReadOnlySchema),
  is_read_only: t.Optional(
    t.Boolean({ description: 'Whether or not this key can only read and not write.' }),
  ),
  label: t.Optional(t.String({ description: 'Custom label for this API key.' })),
  secret: t.ReadonlyOptional(
    t.String({
      example: '59cb1e86-a08d-44c9-9b37-c27f4ccd97f4',
      description: 'The secret token for authentication.',
      readOnly: true,
    }),
  ),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  url: t.Optional(UrlSchema),
})

export const KeyValuePairUpdateSchema = t.Object({ kv_value: t.Optional(t.Unknown()) })

export const KeyValuePairSchema = t.Intersect([
  KeyValuePairUpdateSchema,
  t.Object({
    id: t.Optional(IdReadOnlySchema),
    kv_key: t.Optional(
      t.String({ example: 'foo', description: 'Unique identifier for the value.' }),
    ),
    kv_value: t.Optional(t.Unknown()),
    time_created: t.Optional(TimeCreatedSchema),
    time_updated: t.Optional(TimeUpdatedSchema),
    url: t.Optional(UrlSchema),
  }),
])

export const ListOfItemIdsSchema = t.Array(IdReadOnlySchema, { description: 'List of item ids' })

export const RuleEnabledSchema = t.Boolean({
  example: true,
  description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
})

export const LocationRuleParametersSchema = t.Object(
  {},
  {
    description:
      'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
  },
)

export const LocationRuleTypeSchema = t.UnionEnum(
  ['allow', 'disallow', 'disappeared', 'debounce'],
  {
    description:
      'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
    default: undefined,
  },
)

export const LocationRuleSchema = t.Object({
  conditions: t.Optional(
    t.Union(
      [
        t.Union([
          t.Object({ from_location: t.Optional(LocationSchema) }),
          t.Object({ from_location_id: t.Optional(IdReadOnlySchema) }),
          t.Object({ from_location_url: t.Optional(UrlSchema) }),
        ]),
        t.Union([
          t.Object({ to_location: t.Optional(LocationSchema) }),
          t.Object({ to_location_id: t.Optional(IdReadOnlySchema) }),
          t.Object({ to_location_url: t.Optional(UrlSchema) }),
        ]),
      ],
      {
        description:
          'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location.',
      },
    ),
  ),
  enabled: t.Optional(RuleEnabledSchema),
  id: t.Optional(IdReadOnlySchema),
  label: t.Optional(LabelSchema),
  parameters: t.Optional(LocationRuleParametersSchema),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  type: t.Optional(LocationRuleTypeSchema),
  url: t.Optional(UrlSchema),
})

export const LocationRuleUpdateSchema = t.Object({
  conditions: t.Optional(
    t.Object(
      { from_location: t.Optional(IdSchema), to_location: t.Optional(IdSchema) },
      {
        description:
          'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
      },
    ),
  ),
  enabled: t.Optional(RuleEnabledSchema),
  label: t.Optional(LabelSchema),
  parameters: t.Optional(LocationRuleParametersSchema),
  type: t.Optional(LocationRuleTypeSchema),
})

export const NameSchema = t.String({
  example: 'Foo Bar',
  description: 'Human readable name for the resource.',
  readOnly: true,
})

export const ProximitySchema = t.UnionEnum(['far', 'near', 'immediate'], {
  example: 'immediate',
  description:
    "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
  default: undefined,
})

export const PresenceSchema = t.Object({
  id: t.Optional(IdReadOnlySchema),
  item: t.Optional(ItemSchema),
  item_id: t.Optional(IdReadOnlySchema),
  item_url: t.Optional(UrlSchema),
  location: t.Optional(LocationSchema),
  location_id: t.Optional(IdReadOnlySchema),
  location_url: t.Optional(UrlSchema),
  proximity: t.Optional(ProximitySchema),
  technology: t.Optional(TechnologySchema),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  url: t.Optional(UrlSchema),
})

export const RequestCounterSchema = t.Integer({
  maximum: 9007199254740991,
  example: 73807,
  description: 'The total number of HTTP requests that this resource has done.',
  readOnly: true,
})

export const ResponseDefaultResourceSchema = t.Object({
  resource: t.Optional(t.Object({ id: t.Optional(IdReadOnlySchema), url: t.Optional(UrlSchema) })),
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 200, description: 'Status code' }),
  ),
})

export const ResponseEnvelopeSchema = t.Object({
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 293401,
      description:
        'The maximum number of items in the response (as set in the query or by default).',
    }),
  ),
  count_current: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items available to return.',
    }),
  ),
  is_limited: t.Optional(
    t.Boolean({
      example: true,
      description: 'Becomes false when the number of results is smaller than limit.',
    }),
  ),
  next_url: t.Optional(
    t.String({
      example: 'https://brain.intellifi.nl/api/items?before_id=5b599c427503c44239cf0399',
      description: 'URL to the next page of items. ( null if none)',
    }),
  ),
  query_duration_ms: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'Amount of time, in milliseconds, the request needed to complete.',
    }),
  ),
  url: t.Optional(UrlSchema),
})

export const ResponseListResourceSchema = t.Object({
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 200, description: 'Status code' }),
  ),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total items in the list' }),
  ),
})

export const RestartRequestSchema = t.Boolean({
  example: true,
  description: 'Set this to `true` to send a reset request for the specific resource.',
})

export const SensesSchema = t.Object(
  {},
  {
    example: { foo: 'bar' },
    description:
      'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
    readOnly: true,
  },
)

export const SensesRequestSchema = t.Object(
  {},
  {
    example: { foo: 'bar' },
    description:
      'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
  },
)

export const SerialNumberSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1337,
  description:
    "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
  readOnly: true,
})

export const VersionSchema = t.String({
  example: '1.2.3',
  description: 'Current running version of the resource.',
  readOnly: true,
})

export const ServiceSchema = t.Object({
  boot_count: t.Optional(BootCountSchema),
  config: t.Optional(ConfigSchema),
  config_request: t.Optional(ConfigRequestSchema),
  id: t.Optional(IdReadOnlySchema),
  name: t.Optional(NameSchema),
  restart_request: t.Optional(RestartRequestSchema),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  url: t.Optional(UrlSchema),
  version: t.Optional(VersionSchema),
})

export const SpotBaseSchema = t.Object({
  antenna_report_locations: t.Optional(
    t.Array(
      t.Object({
        antenna_number: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 1, description: 'Antenna number' }),
        ),
        report_location: t.Optional(LocationSchema),
        report_location_id: t.Optional(IdReadOnlySchema),
        report_location_url: t.Optional(UrlSchema),
      }),
      {
        description:
          'You may configure this field to an object which couples individual antenna ports to locations.',
      },
    ),
  ),
  config: t.Optional(ConfigSchema),
  config_request: t.Optional(ConfigRequestSchema),
  geo_coords: t.Optional(GeoCoordsSchema),
  id: t.Optional(IdReadOnlySchema),
  is_online: t.Optional(IsOnlineSchema),
  request_counter: t.Optional(RequestCounterSchema),
  senses: t.Optional(SensesSchema),
  senses_request: t.Optional(SensesRequestSchema),
  serial_number: t.Optional(SerialNumberSchema),
  status: t.ReadonlyOptional(t.Unknown()),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  url: t.Optional(UrlSchema),
})

export const SpotGetSchema = t.Intersect([
  SpotBaseSchema,
  t.Union([
    t.Object({ report_location: t.Optional(LocationSchema) }),
    t.Object({ report_location_id: t.Optional(IdReadOnlySchema) }),
    t.Object({ report_location_url: t.Optional(UrlSchema) }),
  ]),
])

export const SpotListSchema = t.Object({
  custom: t.Optional(CustomSchema),
  id: t.Optional(IdReadOnlySchema),
  label: t.Optional(LabelSchema),
  list: t.Optional(UrlSchema),
  metadata: t.Optional(MetadataSchema),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  total: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Total amount of spots in this set',
      readOnly: true,
    }),
  ),
})

export const SpotSetBaseSchema = t.Object({
  created_by: t.ReadonlyOptional(
    t.String({
      description:
        "Who was responsible for the creation of this spot list. Value determines who's allowed to manages this object.",
      readOnly: true,
    }),
  ),
  id: t.Optional(IdReadOnlySchema),
  setid: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 255,
      description: 'Spot set unique identifier. Must be unique within a single device',
    }),
  ),
  spot_id: t.Optional(IdReadOnlySchema),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
})

export const SpotSetTypeAnySchema = t.Object({
  type: t.Optional(
    t.Literal('any', {
      description: 'Spot set type `any`; A wildcard that matches all type of items',
    }),
  ),
})

export const SpotSetTypeAreacodeSchema = t.Object({
  area_code: t.Optional(
    t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, description: 'Area Code' }),
  ),
  type: t.Optional(
    t.Literal('areacode', {
      description:
        'Spot set type `areacode`; Matches Item with the same Area Code as specified by this set',
    }),
  ),
})

export const SpotSetTypeCodelengthSchema = t.Object({
  length_bits: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description: 'The length of the item code in bits',
    }),
  ),
  type: t.Optional(
    t.Literal('codelength', {
      description:
        'Spot set type `codelength`; Matches all Item codes that have the exact same length in bits as specified by this value',
    }),
  ),
})

export const SpotSetTypeCodemaskSchema = t.Object({
  code: t.Optional(t.String({ minLength: 2, maxLength: 84, description: 'Item code' })),
  mask: t.Optional(
    t.String({
      minLength: 2,
      maxLength: 84,
      description: 'Mask which part of the code should match.',
    }),
  ),
  type: t.Optional(
    t.Literal('codemask', {
      description:
        'Spot set type `codemask`; Matches all Items that return true as a result of using the following equation ((Item.code & Item.mask) == (Set.code & Set.mask)).',
    }),
  ),
})

export const SpotSetTypeCoderangeSchema = t.Object({
  end: t.Optional(t.String({ minLength: 2, maxLength: 84, description: 'End of the code range' })),
  start: t.Optional(
    t.String({ minLength: 2, maxLength: 84, description: 'Start of the code range' }),
  ),
  type: t.Optional(
    t.Literal('coderange', {
      description:
        'Spot set type `coderange`; Matches all Items codes if within specified range as specified by this set',
    }),
  ),
})

export const SpotSetTypeExtendedSchema = t.Object({
  key: t.Optional(
    t.String({ minLength: 1, maxLength: 32, description: 'Extended data property key' }),
  ),
  operator: t.Optional(
    t.UnionEnum(['gt', 'gte', 'eq', 'in', 'ne', 'lt', 'lte', 'starts', 'ends'], {
      description: 'Operator',
      default: undefined,
    }),
  ),
  type: t.Optional(
    t.Literal('extended', {
      description:
        'Spot set type `extended`; Items that have the extended property (key) and match the requirement for value using the specified operator, as specified by this set',
    }),
  ),
  value: t.Optional(
    t.Union(
      [
        t.String({ format: 'byte', minLength: 2, maxLength: 100 }),
        t.String({ minLength: 1, maxLength: 100 }),
        t.Number({ format: 'float' }),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Boolean(),
      ],
      { description: 'Extended data property value.' },
    ),
  ),
})

export const SpotSetTypeListSchema = t.Object({
  itemlist_id: t.Optional(IdSchema),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2000,
      description: 'Number, list limit, default `1000` if not specified.',
    }),
  ),
  mutation: t.ReadonlyOptional(
    t.String({
      description:
        'Last mutation that was synchronized to the device. This is used for internal synchronization between the device and the server.',
      readOnly: true,
    }),
  ),
  restrictions: t.Optional(
    t.Object(
      {
        allow_server_edit: t.Optional(t.Boolean({ description: 'Server can change this set.' })),
        allow_spot_edit: t.Optional(
          t.Boolean({
            description:
              'Spots can change set, differences from the brain server will be merged with the device',
          }),
        ),
      },
      { description: 'Restrict changes spot and brain.' },
    ),
  ),
  sha1: t.ReadonlyOptional(
    t.String({
      description: 'The sha1 checksum of the list. This will change when the list is mutated.',
      readOnly: true,
    }),
  ),
  total: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Total amount of items in this set',
      readOnly: true,
    }),
  ),
  type: t.Optional(
    t.Literal('list', {
      description:
        'Spot set type `list`; List of items. Matches this set if Item is part of this list.',
    }),
  ),
})

export const SpotSetTypeProtocolSchema = t.Object({
  item_protocol: t.Optional(ItemProtocolSchema),
  type: t.Optional(
    t.Literal('protocol', {
      description:
        'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
    }),
  ),
})

export const SpotSetTypeTechnologySchema = t.Object({
  item_technology: t.Optional(TechnologySchema),
  type: t.Optional(
    t.Literal('technology', {
      description:
        'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
    }),
  ),
})

export const SpotSetTypeTypeSchema = t.Object({
  item_type: t.Optional(ItemTypeSchema),
  type: t.Optional(
    t.Literal('type', {
      description:
        'Spot set type `type`; Matches Items with the same Type as specified by this set.',
    }),
  ),
})

export const SpotSetSchema = t.Intersect([
  SpotSetBaseSchema,
  t.Union([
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
])

export const SpotSetCreateSchema = t.Intersect([
  SpotSetBaseSchema,
  t.Union([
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
])

export const SpotSetUpdateSchema = t.Object({
  delete: t.Optional(
    t.Boolean({
      description:
        'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
    }),
  ),
})

export const SpotUpdateSchema = t.Intersect([
  SpotBaseSchema,
  t.Object({ report_location: t.Optional(IdSchema) }),
])

export const SubscriptionSchema = t.Object({
  custom: t.Optional(CustomSchema),
  database_hold_time_h: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
    }),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Item events',
        description: 'Additional field to add some notes about this subscription.',
      }),
      t.Null(),
    ]),
  ),
  events_url: t.Optional(UrlSchema),
  id: t.Optional(IdReadOnlySchema),
  populate_events: t.Optional(
    t.Boolean({
      description:
        'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
    }),
  ),
  target_delivery_last_failure: t.ReadonlyOptional(
    t.Object(
      {},
      {
        description:
          'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
        readOnly: true,
      },
    ),
  ),
  target_delivery_status: t.ReadonlyOptional(
    t.Object(
      {},
      {
        description:
          'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
        readOnly: true,
      },
    ),
  ),
  target_retry: t.Optional(
    t.Boolean({
      description:
        'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
    }),
  ),
  target_url: t.Optional(
    t.String({
      description:
        "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
    }),
  ),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeUpdatedSchema),
  topic_filter: t.Optional(
    t.String({
      example: 'items/#',
      description:
        'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
    }),
  ),
  url: t.Optional(UrlSchema),
  verify_target_certificate: t.Optional(
    t.Boolean({
      description:
        'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
    }),
  ),
})

export const UserSchema = t.Object({
  email: t.Optional(t.String({ example: 'user@intellifi.nl', description: 'Email address' })),
  first_name: t.Optional(t.String({ example: 'Foo', description: 'First name' })),
  id: t.Optional(IdReadOnlySchema),
  is_admin: t.Optional(t.Boolean({ description: 'Whether or not this is an administrator.' })),
  is_locked: t.Optional(
    t.Boolean({ description: "Whether or not this user is locked and can't change the password." }),
  ),
  last_name: t.Optional(t.String({ example: 'Bar', description: 'Last name' })),
  password: t.Optional(
    t.String({ example: 'password1', description: 'Password of the user', writeOnly: true }),
  ),
  time_created: t.Optional(TimeCreatedSchema),
  time_updated: t.Optional(TimeCreatedSchema),
  url: t.Optional(UrlSchema),
})
