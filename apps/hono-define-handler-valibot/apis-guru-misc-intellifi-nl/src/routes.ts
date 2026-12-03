import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UrlSchema = v.pipe(
  v.string(),
  v.description('Url to the individual resource.'),
  v.metadata({ examples: ['https://brain.intellifi.nl/api/foobar'], readOnly: true }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const IdReadOnlySchema = v.pipe(
  v.string(),
  v.description('Unique identifier for resource.'),
  v.metadata({ examples: ['5b7d6cbd7503c445552a1664'], readOnly: true }),
)

export type IdReadOnly = v.InferOutput<typeof IdReadOnlySchema>

export const TimeCreatedSchema = v.pipe(
  v.string(),
  v.description(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
  ),
  v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
)

export type TimeCreated = v.InferOutput<typeof TimeCreatedSchema>

export const TimeLastAccessedSchema = v.pipe(
  v.string(),
  v.description(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
  ),
  v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
)

export type TimeLastAccessed = v.InferOutput<typeof TimeLastAccessedSchema>

export const TimeUpdatedSchema = v.pipe(
  v.string(),
  v.description(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
  ),
  v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
)

export type TimeUpdated = v.InferOutput<typeof TimeUpdatedSchema>

export const BlobSchema = v.pipe(
  v.looseObject({
    blob_key: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique key to the blob'),
        v.metadata({ examples: ['foobar'] }),
      ),
    ),
    content_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Media type of the resource. Automatically detected when not given in a POST.',
        ),
        v.metadata({ examples: ['image/png'] }),
      ),
    ),
    download_url: v.optional(UrlSchema),
    filename: v.optional(
      v.pipe(
        v.string(),
        v.description('Filename of the blob'),
        v.metadata({ examples: ['Foo bar'] }),
      ),
    ),
    hash: v.optional(
      v.pipe(
        v.string(),
        v.description('Hash of the blob'),
        v.metadata({
          examples: ['50df961c6c099f778fa50647572ef21f4ef416d52f7e00e311d7dbca1a735f6a'],
          readOnly: true,
        }),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_last_accessed: v.optional(TimeLastAccessedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    upload_url: v.optional(UrlSchema),
    url: v.optional(UrlSchema),
  }),
  v.check((input) => ['key'].every((key) => key in input)),
)

export type Blob = v.InferOutput<typeof BlobSchema>

export const BootCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
  ),
  v.metadata({ examples: [22], readOnly: true }),
)

export type BootCount = v.InferOutput<typeof BootCountSchema>

export const CodeHexSchema = v.pipe(
  v.string(),
  v.description(
    'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
  ),
  v.metadata({ examples: ['deadbeef'] }),
)

export type CodeHex = v.InferOutput<typeof CodeHexSchema>

export const ConfigSchema = v.pipe(
  v.object({}),
  v.description(
    'JSON object with possible settings. Refer to individual service documentation for a good overview.',
  ),
  v.metadata({ examples: [{ foo: 'bar' }], readOnly: true }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ConfigRequestSchema = v.pipe(
  v.object({}),
  v.description(
    'Object containing the new configuration. This will be applied automatically when the values are valid.',
  ),
  v.metadata({ examples: [{ foo: 'bar' }] }),
)

export type ConfigRequest = v.InferOutput<typeof ConfigRequestSchema>

export const CustomSchema = v.pipe(
  v.nullable(v.any()),
  v.description(
    'The `custom` value is only for your custom references, you may use it to save additional attributes. The custom value is not used in any other place. This field may contain any datatype that you like: null (default), string, integer, boolean, object etc...',
  ),
  v.metadata({ examples: [{ foo: 'bar' }] }),
)

export type Custom = v.InferOutput<typeof CustomSchema>

export const TimeEventSchema = v.pipe(
  v.string(),
  v.description(
    "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
  ),
  v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
)

export type TimeEvent = v.InferOutput<typeof TimeEventSchema>

export const TimeExpireSchema = v.pipe(
  v.string(),
  v.description(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
  ),
  v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
)

export type TimeExpire = v.InferOutput<typeof TimeExpireSchema>

export const EventTopicActionSchema = v.pipe(
  v.picklist(['created', 'updated', 'deleted', 'disappeared', 'connection-rssi-changed']),
  v.description(
    "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
  ),
  v.metadata({ examples: ['created'] }),
)

export type EventTopicAction = v.InferOutput<typeof EventTopicActionSchema>

export const EventTopicArgumentSchema = v.pipe(
  v.any(),
  v.description(
    'Extra arguments may be added to a topic string, it depends on the `resource_type` and the `action` what extra arguments are added.',
  ),
  v.metadata({ examples: [{ foo: 'bar' }] }),
)

export type EventTopicArgument = v.InferOutput<typeof EventTopicArgumentSchema>

export const EventTopicResourceTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The The available event topic resources types on the API. Is written in its plural form.',
  ),
  v.metadata({ examples: ['items'] }),
)

export type EventTopicResourceType = v.InferOutput<typeof EventTopicResourceTypeSchema>

export const EventSchema = v.partial(
  v.object({
    id: IdReadOnlySchema,
    payload: v.pipe(
      v.any(),
      v.description('An object containing the payload, if any, of the event.'),
      v.metadata({ examples: [{ foo: 'bar' }] }),
    ),
    time_created: TimeCreatedSchema,
    time_event: TimeEventSchema,
    time_expire: TimeExpireSchema,
    topic: v.partial(
      v.object({
        action: EventTopicActionSchema,
        arguments: EventTopicArgumentSchema,
        resource_id: IdReadOnlySchema,
        resource_type: EventTopicResourceTypeSchema,
        resource_url: UrlSchema,
      }),
    ),
    url: UrlSchema,
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const GeoCoordsSchema = v.pipe(
  v.partial(
    v.object({
      lat: v.pipe(v.number(), v.description('Latitude angle in degrees')),
      lng: v.pipe(v.number(), v.description('Longitude angle in degrees')),
      time_updated: TimeUpdatedSchema,
    }),
  ),
  v.description(
    'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  ),
)

export type GeoCoords = v.InferOutput<typeof GeoCoordsSchema>

export const GeoCoordsReadOnlySchema = v.pipe(
  v.partial(
    v.object({
      lat: v.pipe(
        v.number(),
        v.description('Latitude angle in degrees'),
        v.metadata({ readOnly: true }),
      ),
      lng: v.pipe(
        v.number(),
        v.description('Longitude angle in degrees'),
        v.metadata({ readOnly: true }),
      ),
      time_updated: TimeUpdatedSchema,
    }),
  ),
  v.description(
    'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  ),
  v.metadata({ readOnly: true }),
)

export type GeoCoordsReadOnly = v.InferOutput<typeof GeoCoordsReadOnlySchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('Unique identifier for resource.'),
  v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const IsOnlineSchema = v.pipe(
  v.boolean(),
  v.description('Whether or not this resource is actively connected to the Brain.'),
  v.metadata({ examples: [true], readOnly: true }),
)

export type IsOnline = v.InferOutput<typeof IsOnlineSchema>

export const LabelSchema = v.pipe(
  v.string(),
  v.description(
    'A name or a label for this resource. This is used in the user interface, may be empty.',
  ),
  v.metadata({ examples: ['Foo Bar'] }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LocationRequestSchema = v.pipe(
  v.string(),
  v.description(
    'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
  ),
  v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
)

export type LocationRequest = v.InferOutput<typeof LocationRequestSchema>

export const MetadataSchema = v.pipe(
  v.object({}),
  v.description(
    'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
  ),
  v.metadata({ examples: [{ foo: 'bar' }] }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const ItemUpdateSchema = v.partial(
  v.object({
    config_request: ConfigRequestSchema,
    custom: CustomSchema,
    label: LabelSchema,
    location_request: LocationRequestSchema,
    metadata: MetadataSchema,
  }),
)

export type ItemUpdate = v.InferOutput<typeof ItemUpdateSchema>

export const MoveCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
  ),
  v.metadata({ examples: [4523], readOnly: true }),
)

export type MoveCount = v.InferOutput<typeof MoveCountSchema>

export const ItemProtocolSchema = v.pipe(
  v.picklist([
    'altbeacon',
    'uniwear',
    'nfc',
    'generic',
    'eddystone',
    'epcgen2',
    'ibeacon',
    'nanoble',
  ]),
  v.description('Type of protocol that was used to decode this item.'),
  v.metadata({ examples: ['epcgen2'] }),
)

export type ItemProtocol = v.InferOutput<typeof ItemProtocolSchema>

export const ListOfSetIdsSchema = v.pipe(
  v.array(IdReadOnlySchema),
  v.description('List of set ids'),
  v.metadata({ readOnly: true }),
)

export type ListOfSetIds = v.InferOutput<typeof ListOfSetIdsSchema>

export const TechnologySchema = v.pipe(
  v.picklist(['bluetooth', 'optical', 'rfid']),
  v.description('Type of technology that was used to detect this item.'),
  v.metadata({ examples: ['rfid'] }),
)

export type Technology = v.InferOutput<typeof TechnologySchema>

export const TimeMovedSchema = v.pipe(
  v.string(),
  v.description(
    'Last time this item moved. This is the last time that the location for this item was changed.',
  ),
  v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
)

export type TimeMoved = v.InferOutput<typeof TimeMovedSchema>

export const ItemTypeSchema = v.pipe(
  v.picklist(['barcode', 'bluetitan', 'gbtag', 'relay', 'smarttag', 'tag']),
  v.description('Type of item.'),
  v.metadata({ examples: ['tag'] }),
)

export type ItemType = v.InferOutput<typeof ItemTypeSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      custom: CustomSchema,
      id: IdReadOnlySchema,
      label: LabelSchema,
      metadata: MetadataSchema,
      time_created: TimeCreatedSchema,
      time_updated: TimeUpdatedSchema,
      url: UrlSchema,
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ItemSchema = v.intersect([
  ItemUpdateSchema,
  v.partial(
    v.object({
      code_hex: CodeHexSchema,
      geo_coords: GeoCoordsReadOnlySchema,
      id: IdReadOnlySchema,
      is_present: v.pipe(
        v.boolean(),
        v.description(
          "Is this item actively detected in one of the zones at this moment? True when it is, false if it's not.",
        ),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      move_count: MoveCountSchema,
      protocol: ItemProtocolSchema,
      sets: ListOfSetIdsSchema,
      technology: TechnologySchema,
      time_created: TimeCreatedSchema,
      time_last_present: v.pipe(
        v.string(),
        v.description('Last time the item was present.'),
        v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
      ),
      time_moved: TimeMovedSchema,
      time_updated: TimeUpdatedSchema,
      type: ItemTypeSchema,
      url: UrlSchema,
    }),
  ),
  v.union([
    v.partial(
      v.object({
        location: v.pipe(
          LocationSchema,
          v.description(
            "Reference to the location resource where the item is located. Or, if the item is out of reach, the last known location. Only returned when populate is set to 'location'",
          ),
        ),
      }),
    ),
    v.partial(v.object({ location_id: IdReadOnlySchema })),
    v.partial(v.object({ location_url: UrlSchema })),
  ]),
])

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemListSchema = v.partial(
  v.object({
    custom: CustomSchema,
    id: IdReadOnlySchema,
    label: LabelSchema,
    list: UrlSchema,
    metadata: MetadataSchema,
    sha1: v.pipe(
      v.string(),
      v.description('The sha1 checksum of the list. This will change when the list is mutated.'),
      v.metadata({ readOnly: true }),
    ),
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total amount of items in this set'),
      v.metadata({ examples: [2], readOnly: true }),
    ),
  }),
)

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const KeySchema = v.partial(
  v.object({
    id: IdReadOnlySchema,
    is_read_only: v.pipe(
      v.boolean(),
      v.description('Whether or not this key can only read and not write.'),
    ),
    label: v.pipe(v.string(), v.description('Custom label for this API key.')),
    secret: v.pipe(
      v.string(),
      v.description('The secret token for authentication.'),
      v.metadata({ examples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'], readOnly: true }),
    ),
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    url: UrlSchema,
  }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const KeyValuePairUpdateSchema = v.partial(
  v.object({
    kv_value: v.pipe(
      v.nullable(v.any()),
      v.description('The value of the key value pair.'),
      v.metadata({ examples: ['all the bars'] }),
    ),
  }),
)

export type KeyValuePairUpdate = v.InferOutput<typeof KeyValuePairUpdateSchema>

export const KeyValuePairSchema = v.intersect([
  KeyValuePairUpdateSchema,
  v.partial(
    v.object({
      id: IdReadOnlySchema,
      kv_key: v.pipe(
        v.string(),
        v.description('Unique identifier for the value.'),
        v.metadata({ examples: ['foo'] }),
      ),
      kv_value: v.pipe(
        v.nullable(v.any()),
        v.description('The value of the key value pair.'),
        v.metadata({ examples: ['all the bars'] }),
      ),
      time_created: TimeCreatedSchema,
      time_updated: TimeUpdatedSchema,
      url: UrlSchema,
    }),
  ),
])

export type KeyValuePair = v.InferOutput<typeof KeyValuePairSchema>

export const ListOfItemIdsSchema = v.pipe(
  v.array(IdReadOnlySchema),
  v.description('List of item ids'),
)

export type ListOfItemIds = v.InferOutput<typeof ListOfItemIdsSchema>

export const RuleEnabledSchema = v.pipe(
  v.boolean(),
  v.description('Whether this rule should be in effect (`true`) or on hold (`false`).'),
  v.metadata({ examples: [true] }),
)

export type RuleEnabled = v.InferOutput<typeof RuleEnabledSchema>

export const LocationRuleParametersSchema = v.pipe(
  v.object({}),
  v.description(
    'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
  ),
)

export type LocationRuleParameters = v.InferOutput<typeof LocationRuleParametersSchema>

export const LocationRuleTypeSchema = v.pipe(
  v.picklist(['allow', 'disallow', 'disappeared', 'debounce']),
  v.description(
    'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
  ),
)

export type LocationRuleType = v.InferOutput<typeof LocationRuleTypeSchema>

export const LocationRuleSchema = v.partial(
  v.object({
    conditions: v.pipe(
      v.union([
        v.union([
          v.partial(
            v.object({
              from_location: v.pipe(
                LocationSchema,
                v.description('Rule applies to moves at or away from this location.'),
              ),
            }),
          ),
          v.partial(v.object({ from_location_id: IdReadOnlySchema })),
          v.partial(v.object({ from_location_url: UrlSchema })),
        ]),
        v.union([
          v.partial(
            v.object({
              to_location: v.pipe(
                LocationSchema,
                v.description('Rule applies to moves towards this location.'),
              ),
            }),
          ),
          v.partial(v.object({ to_location_id: IdReadOnlySchema })),
          v.partial(v.object({ to_location_url: UrlSchema })),
        ]),
      ]),
      v.description(
        'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location.',
      ),
    ),
    enabled: RuleEnabledSchema,
    id: IdReadOnlySchema,
    label: LabelSchema,
    parameters: LocationRuleParametersSchema,
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    type: LocationRuleTypeSchema,
    url: UrlSchema,
  }),
)

export type LocationRule = v.InferOutput<typeof LocationRuleSchema>

export const LocationRuleUpdateSchema = v.partial(
  v.object({
    conditions: v.pipe(
      v.partial(v.object({ from_location: IdSchema, to_location: IdSchema })),
      v.description(
        'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
      ),
    ),
    enabled: RuleEnabledSchema,
    label: LabelSchema,
    parameters: LocationRuleParametersSchema,
    type: LocationRuleTypeSchema,
  }),
)

export type LocationRuleUpdate = v.InferOutput<typeof LocationRuleUpdateSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.description('Human readable name for the resource.'),
  v.metadata({ examples: ['Foo Bar'], readOnly: true }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const ProximitySchema = v.pipe(
  v.picklist(['far', 'near', 'immediate']),
  v.description(
    "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
  ),
  v.metadata({ examples: ['immediate'] }),
)

export type Proximity = v.InferOutput<typeof ProximitySchema>

export const PresenceSchema = v.partial(
  v.object({
    id: IdReadOnlySchema,
    item: ItemSchema,
    item_id: IdReadOnlySchema,
    item_url: UrlSchema,
    location: LocationSchema,
    location_id: IdReadOnlySchema,
    location_url: UrlSchema,
    proximity: ProximitySchema,
    technology: TechnologySchema,
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    url: UrlSchema,
  }),
)

export type Presence = v.InferOutput<typeof PresenceSchema>

export const RequestCounterSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The total number of HTTP requests that this resource has done.'),
  v.metadata({ examples: [73807], readOnly: true }),
)

export type RequestCounter = v.InferOutput<typeof RequestCounterSchema>

export const ResponseDefaultResourceSchema = v.partial(
  v.object({
    resource: v.partial(v.object({ id: IdReadOnlySchema, url: UrlSchema })),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Status code'),
      v.metadata({ examples: [200] }),
    ),
  }),
)

export type ResponseDefaultResource = v.InferOutput<typeof ResponseDefaultResourceSchema>

export const ResponseEnvelopeSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The maximum number of items in the response (as set in the query or by default).',
      ),
      v.metadata({ examples: [293401] }),
    ),
    count_current: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items available to return.'),
      v.metadata({ examples: [100] }),
    ),
    is_limited: v.pipe(
      v.boolean(),
      v.description('Becomes false when the number of results is smaller than limit.'),
      v.metadata({ examples: [true] }),
    ),
    next_url: v.pipe(
      v.string(),
      v.description('URL to the next page of items. ( null if none)'),
      v.metadata({
        examples: ['https://brain.intellifi.nl/api/items?before_id=5b599c427503c44239cf0399'],
      }),
    ),
    query_duration_ms: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Amount of time, in milliseconds, the request needed to complete.'),
      v.metadata({ examples: [42] }),
    ),
    url: UrlSchema,
  }),
)

export type ResponseEnvelope = v.InferOutput<typeof ResponseEnvelopeSchema>

export const ResponseListResourceSchema = v.partial(
  v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Status code'),
      v.metadata({ examples: [200] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total items in the list'),
      v.metadata({ examples: [2] }),
    ),
  }),
)

export type ResponseListResource = v.InferOutput<typeof ResponseListResourceSchema>

export const RestartRequestSchema = v.pipe(
  v.boolean(),
  v.description('Set this to `true` to send a reset request for the specific resource.'),
  v.metadata({ examples: [true] }),
)

export type RestartRequest = v.InferOutput<typeof RestartRequestSchema>

export const SensesSchema = v.pipe(
  v.object({}),
  v.description(
    'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
  ),
  v.metadata({ examples: [{ foo: 'bar' }], readOnly: true }),
)

export type Senses = v.InferOutput<typeof SensesSchema>

export const SensesRequestSchema = v.pipe(
  v.object({}),
  v.description(
    'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
  ),
  v.metadata({ examples: [{ foo: 'bar' }] }),
)

export type SensesRequest = v.InferOutput<typeof SensesRequestSchema>

export const SerialNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
  ),
  v.metadata({ examples: [1337], readOnly: true }),
)

export type SerialNumber = v.InferOutput<typeof SerialNumberSchema>

export const VersionSchema = v.pipe(
  v.string(),
  v.description('Current running version of the resource.'),
  v.metadata({ examples: ['1.2.3'], readOnly: true }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ServiceSchema = v.partial(
  v.object({
    boot_count: BootCountSchema,
    config: ConfigSchema,
    config_request: ConfigRequestSchema,
    id: IdReadOnlySchema,
    name: NameSchema,
    restart_request: RestartRequestSchema,
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    url: UrlSchema,
    version: VersionSchema,
  }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const SpotBaseSchema = v.partial(
  v.object({
    antenna_report_locations: v.pipe(
      v.array(
        v.partial(
          v.object({
            antenna_number: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Antenna number'),
              v.metadata({ examples: [1] }),
            ),
            report_location: LocationSchema,
            report_location_id: IdReadOnlySchema,
            report_location_url: UrlSchema,
          }),
        ),
      ),
      v.description(
        'You may configure this field to an object which couples individual antenna ports to locations.',
      ),
    ),
    config: ConfigSchema,
    config_request: ConfigRequestSchema,
    geo_coords: GeoCoordsSchema,
    id: IdReadOnlySchema,
    is_online: IsOnlineSchema,
    request_counter: RequestCounterSchema,
    senses: SensesSchema,
    senses_request: SensesRequestSchema,
    serial_number: SerialNumberSchema,
    status: v.pipe(
      v.any(),
      v.description(
        'An object with specific information about the spot, directly send by the spot itself when the connection is created.',
      ),
      v.metadata({ examples: [{ foo: 'bar' }], readOnly: true }),
    ),
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    url: UrlSchema,
  }),
)

export type SpotBase = v.InferOutput<typeof SpotBaseSchema>

export const SpotGetSchema = v.intersect([
  SpotBaseSchema,
  v.union([
    v.partial(v.object({ report_location: LocationSchema })),
    v.partial(v.object({ report_location_id: IdReadOnlySchema })),
    v.partial(v.object({ report_location_url: UrlSchema })),
  ]),
])

export type SpotGet = v.InferOutput<typeof SpotGetSchema>

export const SpotListSchema = v.partial(
  v.object({
    custom: CustomSchema,
    id: IdReadOnlySchema,
    label: LabelSchema,
    list: UrlSchema,
    metadata: MetadataSchema,
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total amount of spots in this set'),
      v.metadata({ examples: [2], readOnly: true }),
    ),
  }),
)

export type SpotList = v.InferOutput<typeof SpotListSchema>

export const SpotSetBaseSchema = v.partial(
  v.object({
    created_by: v.pipe(
      v.string(),
      v.description(
        "Who was responsible for the creation of this spot list. Value determines who's allowed to manages this object.",
      ),
      v.metadata({ readOnly: true }),
    ),
    id: IdReadOnlySchema,
    setid: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
      v.description('Spot set unique identifier. Must be unique within a single device'),
    ),
    spot_id: IdReadOnlySchema,
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
  }),
)

export type SpotSetBase = v.InferOutput<typeof SpotSetBaseSchema>

export const SpotSetTypeAnySchema = v.partial(
  v.object({
    type: v.pipe(
      v.literal('any'),
      v.description('Spot set type `any`; A wildcard that matches all type of items'),
    ),
  }),
)

export type SpotSetTypeAny = v.InferOutput<typeof SpotSetTypeAnySchema>

export const SpotSetTypeAreacodeSchema = v.partial(
  v.object({
    area_code: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('Area Code'),
    ),
    type: v.pipe(
      v.literal('areacode'),
      v.description(
        'Spot set type `areacode`; Matches Item with the same Area Code as specified by this set',
      ),
    ),
  }),
)

export type SpotSetTypeAreacode = v.InferOutput<typeof SpotSetTypeAreacodeSchema>

export const SpotSetTypeCodelengthSchema = v.partial(
  v.object({
    length_bits: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The length of the item code in bits'),
    ),
    type: v.pipe(
      v.literal('codelength'),
      v.description(
        'Spot set type `codelength`; Matches all Item codes that have the exact same length in bits as specified by this value',
      ),
    ),
  }),
)

export type SpotSetTypeCodelength = v.InferOutput<typeof SpotSetTypeCodelengthSchema>

export const SpotSetTypeCodemaskSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(84)),
      v.description('Item code'),
    ),
    mask: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(84)),
      v.description('Mask which part of the code should match.'),
    ),
    type: v.pipe(
      v.literal('codemask'),
      v.description(
        'Spot set type `codemask`; Matches all Items that return true as a result of using the following equation ((Item.code & Item.mask) == (Set.code & Set.mask)).',
      ),
    ),
  }),
)

export type SpotSetTypeCodemask = v.InferOutput<typeof SpotSetTypeCodemaskSchema>

export const SpotSetTypeCoderangeSchema = v.partial(
  v.object({
    end: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(84)),
      v.description('End of the code range'),
    ),
    start: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(84)),
      v.description('Start of the code range'),
    ),
    type: v.pipe(
      v.literal('coderange'),
      v.description(
        'Spot set type `coderange`; Matches all Items codes if within specified range as specified by this set',
      ),
    ),
  }),
)

export type SpotSetTypeCoderange = v.InferOutput<typeof SpotSetTypeCoderangeSchema>

export const SpotSetTypeExtendedSchema = v.partial(
  v.object({
    key: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      v.description('Extended data property key'),
    ),
    operator: v.pipe(
      v.picklist(['gt', 'gte', 'eq', 'in', 'ne', 'lt', 'lte', 'starts', 'ends']),
      v.description('Operator'),
    ),
    type: v.pipe(
      v.literal('extended'),
      v.description(
        'Spot set type `extended`; Items that have the extended property (key) and match the requirement for value using the specified operator, as specified by this set',
      ),
    ),
    value: v.pipe(
      v.union([
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.boolean(),
      ]),
      v.description('Extended data property value.'),
    ),
  }),
)

export type SpotSetTypeExtended = v.InferOutput<typeof SpotSetTypeExtendedSchema>

export const SpotSetTypeListSchema = v.partial(
  v.object({
    itemlist_id: IdSchema,
    limit: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2000),
      ),
      v.description('Number, list limit, default `1000` if not specified.'),
    ),
    mutation: v.pipe(
      v.string(),
      v.description(
        'Last mutation that was synchronized to the device. This is used for internal synchronization between the device and the server.',
      ),
      v.metadata({ readOnly: true }),
    ),
    restrictions: v.pipe(
      v.partial(
        v.object({
          allow_server_edit: v.pipe(v.boolean(), v.description('Server can change this set.')),
          allow_spot_edit: v.pipe(
            v.boolean(),
            v.description(
              'Spots can change set, differences from the brain server will be merged with the device',
            ),
          ),
        }),
      ),
      v.description('Restrict changes spot and brain.'),
    ),
    sha1: v.pipe(
      v.string(),
      v.description('The sha1 checksum of the list. This will change when the list is mutated.'),
      v.metadata({ readOnly: true }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total amount of items in this set'),
      v.metadata({ examples: [2], readOnly: true }),
    ),
    type: v.pipe(
      v.literal('list'),
      v.description(
        'Spot set type `list`; List of items. Matches this set if Item is part of this list.',
      ),
    ),
  }),
)

export type SpotSetTypeList = v.InferOutput<typeof SpotSetTypeListSchema>

export const SpotSetTypeProtocolSchema = v.partial(
  v.object({
    item_protocol: ItemProtocolSchema,
    type: v.pipe(
      v.literal('protocol'),
      v.description(
        'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
      ),
    ),
  }),
)

export type SpotSetTypeProtocol = v.InferOutput<typeof SpotSetTypeProtocolSchema>

export const SpotSetTypeTechnologySchema = v.partial(
  v.object({
    item_technology: TechnologySchema,
    type: v.pipe(
      v.literal('technology'),
      v.description(
        'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
      ),
    ),
  }),
)

export type SpotSetTypeTechnology = v.InferOutput<typeof SpotSetTypeTechnologySchema>

export const SpotSetTypeTypeSchema = v.partial(
  v.object({
    item_type: ItemTypeSchema,
    type: v.pipe(
      v.literal('type'),
      v.description(
        'Spot set type `type`; Matches Items with the same Type as specified by this set.',
      ),
    ),
  }),
)

export type SpotSetTypeType = v.InferOutput<typeof SpotSetTypeTypeSchema>

export const SpotSetSchema = v.intersect([
  SpotSetBaseSchema,
  v.union([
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

export type SpotSet = v.InferOutput<typeof SpotSetSchema>

export const SpotSetCreateSchema = v.intersect([
  SpotSetBaseSchema,
  v.union([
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

export type SpotSetCreate = v.InferOutput<typeof SpotSetCreateSchema>

export const SpotSetUpdateSchema = v.partial(
  v.object({
    delete: v.pipe(
      v.boolean(),
      v.description(
        'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
      ),
    ),
  }),
)

export type SpotSetUpdate = v.InferOutput<typeof SpotSetUpdateSchema>

export const SpotUpdateSchema = v.intersect([
  SpotBaseSchema,
  v.partial(v.object({ report_location: IdSchema })),
])

export type SpotUpdate = v.InferOutput<typeof SpotUpdateSchema>

export const SubscriptionSchema = v.partial(
  v.object({
    custom: CustomSchema,
    database_hold_time_h: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
      ),
      v.metadata({ examples: [2] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Additional field to add some notes about this subscription.'),
      v.metadata({ examples: ['Item events'] }),
    ),
    events_url: UrlSchema,
    id: IdReadOnlySchema,
    populate_events: v.pipe(
      v.boolean(),
      v.description(
        'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
      ),
    ),
    target_delivery_last_failure: v.pipe(
      v.object({}),
      v.description(
        'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
      ),
      v.metadata({ readOnly: true }),
    ),
    target_delivery_status: v.pipe(
      v.object({}),
      v.description(
        'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
      ),
      v.metadata({ readOnly: true }),
    ),
    target_retry: v.pipe(
      v.boolean(),
      v.description(
        'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
      ),
    ),
    target_url: v.pipe(
      v.string(),
      v.description(
        "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
      ),
    ),
    time_created: TimeCreatedSchema,
    time_updated: TimeUpdatedSchema,
    topic_filter: v.pipe(
      v.string(),
      v.description(
        'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
      ),
      v.metadata({ examples: ['items/#'] }),
    ),
    url: UrlSchema,
    verify_target_certificate: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
      ),
    ),
  }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const UserSchema = v.partial(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email address'),
      v.metadata({ examples: ['user@intellifi.nl'] }),
    ),
    first_name: v.pipe(v.string(), v.description('First name'), v.metadata({ examples: ['Foo'] })),
    id: IdReadOnlySchema,
    is_admin: v.pipe(v.boolean(), v.description('Whether or not this is an administrator.')),
    is_locked: v.pipe(
      v.boolean(),
      v.description("Whether or not this user is locked and can't change the password."),
    ),
    last_name: v.pipe(v.string(), v.description('Last name'), v.metadata({ examples: ['Bar'] })),
    password: v.pipe(
      v.string(),
      v.description('Password of the user'),
      v.metadata({ examples: ['password1'], writeOnly: true }),
    ),
    time_created: TimeCreatedSchema,
    time_updated: TimeCreatedSchema,
    url: UrlSchema,
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AfterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const AfterCodeParamsSchema = v.string()
export const AfterIdParamsSchema = v.string()
export const BeforeParamsSchema = v.string()
export const BeforeCodeParamsSchema = v.string()
export const BeforeIdParamsSchema = v.string()
export const CodeHexParamsSchema = CodeHexSchema
export const FromParamsSchema = v.string()
export const FromCodeParamsSchema = v.string()
export const FromIdParamsSchema = v.string()
export const IdParamsSchema = IdReadOnlySchema
export const IdOnlyParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const IsOnlineParamsSchema = IsOnlineSchema
export const IsPresentParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ItemParamsSchema = IdReadOnlySchema
export const LabelParamsSchema = LabelSchema
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const LocationParamsSchema = IdReadOnlySchema
export const LocationRuleTypeParamsSchema = LocationRuleTypeSchema
export const MetadataParamsSchema = v.string()
export const MoveCountParamsSchema = MoveCountSchema
export const NameParamsSchema = NameSchema
export const PathIdParamsSchema = v.string()
export const PopulateParamsSchema = v.string()
export const ProtocolParamsSchema = ItemProtocolSchema
export const ProximityParamsSchema = ProximitySchema
export const RequestCounterParamsSchema = RequestCounterSchema
export const ResultsOnlyParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const RuleEnabledParamsSchema = RuleEnabledSchema
export const SelectParamsSchema = v.string()
export const SerialNumberParamsSchema = SerialNumberSchema
export const SetsParamsSchema = IdReadOnlySchema
export const SortParamsSchema = v.optional(v.string(), '-id')
export const TechnologyParamsSchema = TechnologySchema
export const TextParamsSchema = v.string()
export const TimeCreatedParamsSchema = TimeCreatedSchema
export const TimeEventParamsSchema = TimeExpireSchema
export const TimeExpireParamsSchema = TimeExpireSchema
export const TimeLastPresentParamsSchema = v.string()
export const TimeMovedParamsSchema = TimeMovedSchema
export const TimeUpdatedParamsSchema = TimeUpdatedSchema
export const TimeoutSParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const TopicActionParamsSchema = EventTopicActionSchema
export const TopicResourceParamsSchema = IdReadOnlySchema
export const TopicResourceTypeParamsSchema = EventTopicResourceTypeSchema
export const TypeParamsSchema = ItemTypeSchema
export const UntilParamsSchema = v.string()
export const UntilCodeParamsSchema = v.string()
export const UntilIdParamsSchema = v.string()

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
  response: v.partial(
    v.object({
      api_key_id: v.pipe(
        v.string(),
        v.description(
          'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
        ),
        v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
      ),
      auth_method: v.pipe(
        v.picklist(['user_session', 'internal', 'static_api_key']),
        v.description('What kind of authentication was used'),
      ),
      authenticated: v.pipe(v.boolean(), v.description('Whether or not you are authenticated')),
      permissions: v.partial(
        v.object({
          mutate: v.pipe(
            v.boolean(),
            v.description('Whether or not this session can mutate resources'),
          ),
        }),
      ),
      url: UrlSchema,
      user_id: v.pipe(
        v.string(),
        v.description(
          'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
        ),
        v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
      ),
    }),
  ),
})

export const getBlobsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    hash: v.optional(v.string()),
    blob_key: v.optional(v.string()),
    content_type: v.optional(v.string()),
    filename: v.optional(v.string()),
    time_last_accessed: v.optional(v.string()),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(BlobSchema) })),
  ]),
})

export const postBlobsHandler = defineHandler({
  json: BlobSchema,
  response: ResponseDefaultResourceSchema,
})

export const getBlobsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BlobSchema,
})

export const deleteBlobsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getBlobsIdDownloadFilenameHandler = defineHandler({
  param: v.object({ id: v.string(), filename: v.string() }),
})

export const postBlobsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.partial(v.object({ file: v.file() })),
})

export const getEventsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    'topic.resource_type': v.optional(EventTopicResourceTypeSchema),
    'topic.action': v.optional(EventTopicActionSchema),
    'topic.resource': v.optional(IdReadOnlySchema),
    time_event: v.optional(TimeExpireSchema),
    time_expire: v.optional(TimeExpireSchema),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(EventSchema) })),
  ]),
})

export const getEventsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EventSchema,
})

export const getItemsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    after_code: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    before_code: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    from_code: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    until_code: v.optional(v.string()),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    code_hex: v.optional(CodeHexSchema),
    is_present: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    label: v.optional(LabelSchema),
    location: v.optional(IdReadOnlySchema),
    metadata: v.optional(v.string()),
    move_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
        ),
        v.metadata({ examples: [4523], readOnly: true }),
      ),
    ),
    protocol: v.optional(ItemProtocolSchema),
    sets: v.optional(IdReadOnlySchema),
    technology: v.optional(TechnologySchema),
    text: v.optional(v.string()),
    time_last_present: v.optional(v.string()),
    time_moved: v.optional(TimeMovedSchema),
    type: v.optional(ItemTypeSchema),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(ItemSchema) })),
  ]),
})

export const postItemsHandler = defineHandler({
  json: ItemSchema,
  response: ResponseDefaultResourceSchema,
})

export const getItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ItemSchema,
})

export const putItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ItemUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getKeysHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    secret: v.optional(v.string()),
    label: v.optional(v.string()),
    is_read_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(KeySchema) })),
  ]),
})

export const postKeysHandler = defineHandler({
  json: KeySchema,
  response: ResponseDefaultResourceSchema,
})

export const getKeysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: KeySchema,
})

export const putKeysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: KeySchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteKeysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getKvpairsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    kv_key: v.optional(v.string()),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(KeyValuePairSchema) })),
  ]),
})

export const postKvpairsHandler = defineHandler({
  json: KeyValuePairSchema,
  response: ResponseDefaultResourceSchema,
})

export const getKvpairsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: KeyValuePairSchema,
})

export const putKvpairsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: KeyValuePairUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteKvpairsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getLocationrulesHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    label: v.optional(LabelSchema),
    type: v.optional(LocationRuleTypeSchema),
    enabled: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether this rule should be in effect (`true`) or on hold (`false`).'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(LocationRuleSchema) })),
  ]),
})

export const postLocationrulesHandler = defineHandler({
  json: LocationRuleUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getLocationrulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationRuleSchema,
})

export const putLocationrulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: LocationRuleUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteLocationrulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getLocationsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    label: v.optional(LabelSchema),
    metadata: v.optional(v.string()),
    text: v.optional(v.string()),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(LocationSchema) })),
  ]),
})

export const postLocationsHandler = defineHandler({
  json: LocationSchema,
  response: ResponseDefaultResourceSchema,
})

export const getLocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationSchema,
})

export const putLocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: LocationSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteLocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getPresencesHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    item: v.optional(IdReadOnlySchema),
    location: v.optional(IdReadOnlySchema),
    proximity: v.optional(ProximitySchema),
    technology: v.optional(TechnologySchema),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(PresenceSchema) })),
  ]),
})

export const getPresencesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PresenceSchema,
})

export const getServicesHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    name: v.optional(NameSchema),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(ServiceSchema) })),
  ]),
})

export const getServicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ServiceSchema,
})

export const putServicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ServiceSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSetsItemlistsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    label: v.optional(LabelSchema),
    metadata: v.optional(v.string()),
    text: v.optional(v.string()),
    total: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sha1: v.optional(v.string()),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(ItemListSchema) })),
  ]),
})

export const postSetsItemlistsHandler = defineHandler({
  json: ItemListSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSetsItemlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ItemListSchema,
})

export const putSetsItemlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ItemListSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteSetsItemlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getSetsItemlistsIdIdsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ListOfItemIdsSchema,
})

export const postSetsItemlistsIdIdsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ListOfItemIdsSchema,
  response: ResponseListResourceSchema,
})

export const deleteSetsItemlistsIdIdsItemIdHandler = defineHandler({
  param: v.object({ id: v.string(), itemId: v.string() }),
  response: ResponseListResourceSchema,
})

export const getSetsSpotlistsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    label: v.optional(LabelSchema),
    metadata: v.optional(v.string()),
    text: v.optional(v.string()),
    total: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(SpotListSchema) })),
  ]),
})

export const postSetsSpotlistsHandler = defineHandler({
  json: ItemListSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSetsSpotlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SpotListSchema,
})

export const putSetsSpotlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SpotListSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteSetsSpotlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getSetsSpotlistsIdIdsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ListOfItemIdsSchema,
})

export const postSetsSpotlistsIdIdsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ListOfItemIdsSchema,
  response: ResponseListResourceSchema,
})

export const deleteSetsSpotlistsIdIdsItemIdHandler = defineHandler({
  param: v.object({ id: v.string(), itemId: v.string() }),
  response: ResponseListResourceSchema,
})

export const getSpotsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    is_online: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether or not this resource is actively connected to the Brain.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
    ),
    request_counter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The total number of HTTP requests that this resource has done.'),
        v.metadata({ examples: [73807], readOnly: true }),
      ),
    ),
    serial_number: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
        ),
        v.metadata({ examples: [1337], readOnly: true }),
      ),
    ),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(SpotGetSchema) })),
  ]),
})

export const getSpotsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SpotGetSchema,
})

export const putSpotsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SpotUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsIdSetsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SpotSetSchema,
})

export const postSpotsIdSetsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SpotSetCreateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsIdSetsSetIdHandler = defineHandler({
  param: v.object({ id: v.string(), setId: v.string() }),
  response: SpotSetSchema,
})

export const putSpotsIdSetsSetIdHandler = defineHandler({
  param: v.object({ id: v.string(), setId: v.string() }),
  json: SpotSetUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsetsHandler = defineHandler({ response: SpotSetSchema })

export const postSpotsetsHandler = defineHandler({
  json: SpotSetCreateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSpotsetsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SpotSetSchema,
})

export const putSpotsetsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SpotSetUpdateSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    topic_filter: v.optional(v.string()),
    description: v.optional(v.string()),
    database_hold_time_h: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    populate_events: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    verify_target_certificate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(SubscriptionSchema) })),
  ]),
})

export const postSubscriptionsHandler = defineHandler({
  json: SubscriptionSchema,
  response: ResponseDefaultResourceSchema,
})

export const getSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SubscriptionSchema,
})

export const putSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SubscriptionSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})

export const getSubscriptionsIdEventsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    'topic.resource_type': v.optional(EventTopicResourceTypeSchema),
    'topic.action': v.optional(EventTopicActionSchema),
    'topic.resource': v.optional(IdReadOnlySchema),
    time_event: v.optional(TimeExpireSchema),
    time_expire: v.optional(TimeExpireSchema),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(EventSchema) })),
  ]),
})

export const getUsersHandler = defineHandler({
  query: v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after_id: v.optional(v.string()),
    before: v.optional(v.string()),
    before_id: v.optional(v.string()),
    from: v.optional(v.string()),
    from_id: v.optional(v.string()),
    id_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    populate: v.optional(v.string()),
    results_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    select: v.optional(v.string()),
    sort: v.optional(v.string(), '-id'),
    until: v.optional(v.string()),
    until_id: v.optional(v.string()),
    timeout_s: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    id: v.optional(IdReadOnlySchema),
    time_created: v.optional(TimeCreatedSchema),
    time_updated: v.optional(TimeUpdatedSchema),
    email: v.optional(v.string()),
    first_name: v.optional(v.string()),
    last_name: v.optional(v.string()),
    is_admin: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is_locked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.intersect([
    ResponseEnvelopeSchema,
    v.partial(v.object({ results: v.array(UserSchema) })),
  ]),
})

export const postUsersHandler = defineHandler({
  json: UserSchema,
  response: ResponseDefaultResourceSchema,
})

export const getUsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: UserSchema,
})

export const putUsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UserSchema,
  response: ResponseDefaultResourceSchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseDefaultResourceSchema,
})
