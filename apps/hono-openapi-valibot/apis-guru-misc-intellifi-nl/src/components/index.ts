import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Url to the individual resource.'),
    v.metadata({ examples: ['https://brain.intellifi.nl/api/foobar'], readOnly: true }),
  ),
  v.metadata({ ref: 'Url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const IdReadOnlySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Unique identifier for resource.'),
    v.metadata({ examples: ['5b7d6cbd7503c445552a1664'], readOnly: true }),
  ),
  v.metadata({ ref: 'IdReadOnly' }),
)

export type IdReadOnly = v.InferOutput<typeof IdReadOnlySchema>

export const TimeCreatedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
    ),
    v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'TimeCreated' }),
)

export type TimeCreated = v.InferOutput<typeof TimeCreatedSchema>

export const TimeLastAccessedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
    ),
    v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'TimeLastAccessed' }),
)

export type TimeLastAccessed = v.InferOutput<typeof TimeLastAccessedSchema>

export const TimeUpdatedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
    ),
    v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'TimeUpdated' }),
)

export type TimeUpdated = v.InferOutput<typeof TimeUpdatedSchema>

export const BlobSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Blob' }),
)

export type Blob = v.InferOutput<typeof BlobSchema>

export const BootCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
    ),
    v.metadata({ examples: [22], readOnly: true }),
  ),
  v.metadata({ ref: 'BootCount' }),
)

export type BootCount = v.InferOutput<typeof BootCountSchema>

export const CodeHexSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
    ),
    v.metadata({ examples: ['deadbeef'] }),
  ),
  v.metadata({ ref: 'CodeHex' }),
)

export type CodeHex = v.InferOutput<typeof CodeHexSchema>

export const ConfigSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'JSON object with possible settings. Refer to individual service documentation for a good overview.',
    ),
    v.metadata({ examples: [{ foo: 'bar' }], readOnly: true }),
  ),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ConfigRequestSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Object containing the new configuration. This will be applied automatically when the values are valid.',
    ),
    v.metadata({ examples: [{ foo: 'bar' }] }),
  ),
  v.metadata({ ref: 'ConfigRequest' }),
)

export type ConfigRequest = v.InferOutput<typeof ConfigRequestSchema>

export const CustomSchema = v.pipe(
  v.pipe(
    v.nullable(v.any()),
    v.description(
      'The `custom` value is only for your custom references, you may use it to save additional attributes. The custom value is not used in any other place. This field may contain any datatype that you like: null (default), string, integer, boolean, object etc...',
    ),
    v.metadata({ examples: [{ foo: 'bar' }] }),
  ),
  v.metadata({ ref: 'Custom' }),
)

export type Custom = v.InferOutput<typeof CustomSchema>

export const TimeEventSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
    ),
    v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'TimeEvent' }),
)

export type TimeEvent = v.InferOutput<typeof TimeEventSchema>

export const TimeExpireSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
    ),
    v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'TimeExpire' }),
)

export type TimeExpire = v.InferOutput<typeof TimeExpireSchema>

export const EventTopicActionSchema = v.pipe(
  v.pipe(
    v.picklist(['created', 'updated', 'deleted', 'disappeared', 'connection-rssi-changed']),
    v.description(
      "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
    ),
    v.metadata({ examples: ['created'] }),
  ),
  v.metadata({ ref: 'EventTopicAction' }),
)

export type EventTopicAction = v.InferOutput<typeof EventTopicActionSchema>

export const EventTopicArgumentSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'Extra arguments may be added to a topic string, it depends on the `resource_type` and the `action` what extra arguments are added.',
    ),
    v.metadata({ examples: [{ foo: 'bar' }] }),
  ),
  v.metadata({ ref: 'EventTopicArgument' }),
)

export type EventTopicArgument = v.InferOutput<typeof EventTopicArgumentSchema>

export const EventTopicResourceTypeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EventTopicResourceType' }),
)

export type EventTopicResourceType = v.InferOutput<typeof EventTopicResourceTypeSchema>

export const EventSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const GeoCoordsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GeoCoords' }),
)

export type GeoCoords = v.InferOutput<typeof GeoCoordsSchema>

export const GeoCoordsReadOnlySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GeoCoordsReadOnly' }),
)

export type GeoCoordsReadOnly = v.InferOutput<typeof GeoCoordsReadOnlySchema>

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Unique identifier for resource.'),
    v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const IsOnlineSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Whether or not this resource is actively connected to the Brain.'),
    v.metadata({ examples: [true], readOnly: true }),
  ),
  v.metadata({ ref: 'IsOnline' }),
)

export type IsOnline = v.InferOutput<typeof IsOnlineSchema>

export const LabelSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A name or a label for this resource. This is used in the user interface, may be empty.',
    ),
    v.metadata({ examples: ['Foo Bar'] }),
  ),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LocationRequestSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
    ),
    v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
  ),
  v.metadata({ ref: 'LocationRequest' }),
)

export type LocationRequest = v.InferOutput<typeof LocationRequestSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
    ),
    v.metadata({ examples: [{ foo: 'bar' }] }),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const ItemUpdateSchema = v.pipe(
  v.partial(
    v.object({
      config_request: ConfigRequestSchema,
      custom: CustomSchema,
      label: LabelSchema,
      location_request: LocationRequestSchema,
      metadata: MetadataSchema,
    }),
  ),
  v.metadata({ ref: 'ItemUpdate' }),
)

export type ItemUpdate = v.InferOutput<typeof ItemUpdateSchema>

export const MoveCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
    ),
    v.metadata({ examples: [4523], readOnly: true }),
  ),
  v.metadata({ ref: 'MoveCount' }),
)

export type MoveCount = v.InferOutput<typeof MoveCountSchema>

export const ItemProtocolSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ItemProtocol' }),
)

export type ItemProtocol = v.InferOutput<typeof ItemProtocolSchema>

export const ListOfSetIdsSchema = v.pipe(
  v.pipe(
    v.array(IdReadOnlySchema),
    v.description('List of set ids'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'ListOfSetIds' }),
)

export type ListOfSetIds = v.InferOutput<typeof ListOfSetIdsSchema>

export const TechnologySchema = v.pipe(
  v.pipe(
    v.picklist(['bluetooth', 'optical', 'rfid']),
    v.description('Type of technology that was used to detect this item.'),
    v.metadata({ examples: ['rfid'] }),
  ),
  v.metadata({ ref: 'Technology' }),
)

export type Technology = v.InferOutput<typeof TechnologySchema>

export const TimeMovedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Last time this item moved. This is the last time that the location for this item was changed.',
    ),
    v.metadata({ examples: ['2018-08-30T09:51:59.737Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'TimeMoved' }),
)

export type TimeMoved = v.InferOutput<typeof TimeMovedSchema>

export const ItemTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['barcode', 'bluetitan', 'gbtag', 'relay', 'smarttag', 'tag']),
    v.description('Type of item.'),
    v.metadata({ examples: ['tag'] }),
  ),
  v.metadata({ ref: 'ItemType' }),
)

export type ItemType = v.InferOutput<typeof ItemTypeSchema>

export const LocationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ItemSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ItemList' }),
)

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const KeySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const KeyValuePairUpdateSchema = v.pipe(
  v.partial(
    v.object({
      kv_value: v.pipe(
        v.nullable(v.any()),
        v.description('The value of the key value pair.'),
        v.metadata({ examples: ['all the bars'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'KeyValuePairUpdate' }),
)

export type KeyValuePairUpdate = v.InferOutput<typeof KeyValuePairUpdateSchema>

export const KeyValuePairSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'KeyValuePair' }),
)

export type KeyValuePair = v.InferOutput<typeof KeyValuePairSchema>

export const ListOfItemIdsSchema = v.pipe(
  v.pipe(v.array(IdReadOnlySchema), v.description('List of item ids')),
  v.metadata({ ref: 'ListOfItemIds' }),
)

export type ListOfItemIds = v.InferOutput<typeof ListOfItemIdsSchema>

export const RuleEnabledSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Whether this rule should be in effect (`true`) or on hold (`false`).'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'RuleEnabled' }),
)

export type RuleEnabled = v.InferOutput<typeof RuleEnabledSchema>

export const LocationRuleParametersSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
    ),
  ),
  v.metadata({ ref: 'LocationRuleParameters' }),
)

export type LocationRuleParameters = v.InferOutput<typeof LocationRuleParametersSchema>

export const LocationRuleTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['allow', 'disallow', 'disappeared', 'debounce']),
    v.description(
      'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
    ),
  ),
  v.metadata({ ref: 'LocationRuleType' }),
)

export type LocationRuleType = v.InferOutput<typeof LocationRuleTypeSchema>

export const LocationRuleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LocationRule' }),
)

export type LocationRule = v.InferOutput<typeof LocationRuleSchema>

export const LocationRuleUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LocationRuleUpdate' }),
)

export type LocationRuleUpdate = v.InferOutput<typeof LocationRuleUpdateSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Human readable name for the resource.'),
    v.metadata({ examples: ['Foo Bar'], readOnly: true }),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const ProximitySchema = v.pipe(
  v.pipe(
    v.picklist(['far', 'near', 'immediate']),
    v.description(
      "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
    ),
    v.metadata({ examples: ['immediate'] }),
  ),
  v.metadata({ ref: 'Proximity' }),
)

export type Proximity = v.InferOutput<typeof ProximitySchema>

export const PresenceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Presence' }),
)

export type Presence = v.InferOutput<typeof PresenceSchema>

export const RequestCounterSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of HTTP requests that this resource has done.'),
    v.metadata({ examples: [73807], readOnly: true }),
  ),
  v.metadata({ ref: 'RequestCounter' }),
)

export type RequestCounter = v.InferOutput<typeof RequestCounterSchema>

export const ResponseDefaultResourceSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.partial(v.object({ id: IdReadOnlySchema, url: UrlSchema })),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Status code'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseDefaultResource' }),
)

export type ResponseDefaultResource = v.InferOutput<typeof ResponseDefaultResourceSchema>

export const ResponseEnvelopeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ResponseEnvelope' }),
)

export type ResponseEnvelope = v.InferOutput<typeof ResponseEnvelopeSchema>

export const ResponseListResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ResponseListResource' }),
)

export type ResponseListResource = v.InferOutput<typeof ResponseListResourceSchema>

export const RestartRequestSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Set this to `true` to send a reset request for the specific resource.'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'RestartRequest' }),
)

export type RestartRequest = v.InferOutput<typeof RestartRequestSchema>

export const SensesSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
    ),
    v.metadata({ examples: [{ foo: 'bar' }], readOnly: true }),
  ),
  v.metadata({ ref: 'Senses' }),
)

export type Senses = v.InferOutput<typeof SensesSchema>

export const SensesRequestSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
    ),
    v.metadata({ examples: [{ foo: 'bar' }] }),
  ),
  v.metadata({ ref: 'SensesRequest' }),
)

export type SensesRequest = v.InferOutput<typeof SensesRequestSchema>

export const SerialNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
    ),
    v.metadata({ examples: [1337], readOnly: true }),
  ),
  v.metadata({ ref: 'SerialNumber' }),
)

export type SerialNumber = v.InferOutput<typeof SerialNumberSchema>

export const VersionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Current running version of the resource.'),
    v.metadata({ examples: ['1.2.3'], readOnly: true }),
  ),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ServiceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const SpotBaseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotBase' }),
)

export type SpotBase = v.InferOutput<typeof SpotBaseSchema>

export const SpotGetSchema = v.pipe(
  v.intersect([
    SpotBaseSchema,
    v.union([
      v.partial(v.object({ report_location: LocationSchema })),
      v.partial(v.object({ report_location_id: IdReadOnlySchema })),
      v.partial(v.object({ report_location_url: UrlSchema })),
    ]),
  ]),
  v.metadata({ ref: 'SpotGet' }),
)

export type SpotGet = v.InferOutput<typeof SpotGetSchema>

export const SpotListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotList' }),
)

export type SpotList = v.InferOutput<typeof SpotListSchema>

export const SpotSetBaseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotSetBase' }),
)

export type SpotSetBase = v.InferOutput<typeof SpotSetBaseSchema>

export const SpotSetTypeAnySchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('any'),
        v.description('Spot set type `any`; A wildcard that matches all type of items'),
      ),
    }),
  ),
  v.metadata({ ref: 'SpotSetTypeAny' }),
)

export type SpotSetTypeAny = v.InferOutput<typeof SpotSetTypeAnySchema>

export const SpotSetTypeAreacodeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotSetTypeAreacode' }),
)

export type SpotSetTypeAreacode = v.InferOutput<typeof SpotSetTypeAreacodeSchema>

export const SpotSetTypeCodelengthSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotSetTypeCodelength' }),
)

export type SpotSetTypeCodelength = v.InferOutput<typeof SpotSetTypeCodelengthSchema>

export const SpotSetTypeCodemaskSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotSetTypeCodemask' }),
)

export type SpotSetTypeCodemask = v.InferOutput<typeof SpotSetTypeCodemaskSchema>

export const SpotSetTypeCoderangeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotSetTypeCoderange' }),
)

export type SpotSetTypeCoderange = v.InferOutput<typeof SpotSetTypeCoderangeSchema>

export const SpotSetTypeExtendedSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotSetTypeExtended' }),
)

export type SpotSetTypeExtended = v.InferOutput<typeof SpotSetTypeExtendedSchema>

export const SpotSetTypeListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpotSetTypeList' }),
)

export type SpotSetTypeList = v.InferOutput<typeof SpotSetTypeListSchema>

export const SpotSetTypeProtocolSchema = v.pipe(
  v.partial(
    v.object({
      item_protocol: ItemProtocolSchema,
      type: v.pipe(
        v.literal('protocol'),
        v.description(
          'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SpotSetTypeProtocol' }),
)

export type SpotSetTypeProtocol = v.InferOutput<typeof SpotSetTypeProtocolSchema>

export const SpotSetTypeTechnologySchema = v.pipe(
  v.partial(
    v.object({
      item_technology: TechnologySchema,
      type: v.pipe(
        v.literal('technology'),
        v.description(
          'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SpotSetTypeTechnology' }),
)

export type SpotSetTypeTechnology = v.InferOutput<typeof SpotSetTypeTechnologySchema>

export const SpotSetTypeTypeSchema = v.pipe(
  v.partial(
    v.object({
      item_type: ItemTypeSchema,
      type: v.pipe(
        v.literal('type'),
        v.description(
          'Spot set type `type`; Matches Items with the same Type as specified by this set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SpotSetTypeType' }),
)

export type SpotSetTypeType = v.InferOutput<typeof SpotSetTypeTypeSchema>

export const SpotSetSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'SpotSet' }),
)

export type SpotSet = v.InferOutput<typeof SpotSetSchema>

export const SpotSetCreateSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'SpotSetCreate' }),
)

export type SpotSetCreate = v.InferOutput<typeof SpotSetCreateSchema>

export const SpotSetUpdateSchema = v.pipe(
  v.partial(
    v.object({
      delete: v.pipe(
        v.boolean(),
        v.description(
          'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SpotSetUpdate' }),
)

export type SpotSetUpdate = v.InferOutput<typeof SpotSetUpdateSchema>

export const SpotUpdateSchema = v.pipe(
  v.intersect([SpotBaseSchema, v.partial(v.object({ report_location: IdSchema }))]),
  v.metadata({ ref: 'SpotUpdate' }),
)

export type SpotUpdate = v.InferOutput<typeof SpotUpdateSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email address'),
        v.metadata({ examples: ['user@intellifi.nl'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First name'),
        v.metadata({ examples: ['Foo'] }),
      ),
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
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const AfterCodeParamsSchema = resolver(v.string())
export const AfterIdParamsSchema = resolver(v.string())
export const BeforeParamsSchema = resolver(v.string())
export const BeforeCodeParamsSchema = resolver(v.string())
export const BeforeIdParamsSchema = resolver(v.string())
export const CodeHexParamsSchema = resolver(CodeHexSchema)
export const FromParamsSchema = resolver(v.string())
export const FromCodeParamsSchema = resolver(v.string())
export const FromIdParamsSchema = resolver(v.string())
export const IdParamsSchema = resolver(IdReadOnlySchema)
export const IdOnlyParamsSchema = resolver(
  v.pipe(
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
  ),
)
export const IsOnlineParamsSchema = resolver(IsOnlineSchema)
export const IsPresentParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ItemParamsSchema = resolver(IdReadOnlySchema)
export const LabelParamsSchema = resolver(LabelSchema)
export const LimitParamsSchema = resolver(
  v.pipe(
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
)
export const LocationParamsSchema = resolver(IdReadOnlySchema)
export const LocationRuleTypeParamsSchema = resolver(LocationRuleTypeSchema)
export const MetadataParamsSchema = resolver(v.string())
export const MoveCountParamsSchema = resolver(MoveCountSchema)
export const NameParamsSchema = resolver(NameSchema)
export const PathIdParamsSchema = resolver(v.string())
export const PopulateParamsSchema = resolver(v.string())
export const ProtocolParamsSchema = resolver(ItemProtocolSchema)
export const ProximityParamsSchema = resolver(ProximitySchema)
export const RequestCounterParamsSchema = resolver(RequestCounterSchema)
export const ResultsOnlyParamsSchema = resolver(
  v.pipe(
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
  ),
)
export const RuleEnabledParamsSchema = resolver(RuleEnabledSchema)
export const SelectParamsSchema = resolver(v.string())
export const SerialNumberParamsSchema = resolver(SerialNumberSchema)
export const SetsParamsSchema = resolver(IdReadOnlySchema)
export const SortParamsSchema = resolver(v.optional(v.string(), '-id'))
export const TechnologyParamsSchema = resolver(TechnologySchema)
export const TextParamsSchema = resolver(v.string())
export const TimeCreatedParamsSchema = resolver(TimeCreatedSchema)
export const TimeEventParamsSchema = resolver(TimeExpireSchema)
export const TimeExpireParamsSchema = resolver(TimeExpireSchema)
export const TimeLastPresentParamsSchema = resolver(v.string())
export const TimeMovedParamsSchema = resolver(TimeMovedSchema)
export const TimeUpdatedParamsSchema = resolver(TimeUpdatedSchema)
export const TimeoutSParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const TopicActionParamsSchema = resolver(EventTopicActionSchema)
export const TopicResourceParamsSchema = resolver(IdReadOnlySchema)
export const TopicResourceTypeParamsSchema = resolver(EventTopicResourceTypeSchema)
export const TypeParamsSchema = resolver(ItemTypeSchema)
export const UntilParamsSchema = resolver(v.string())
export const UntilCodeParamsSchema = resolver(v.string())
export const UntilIdParamsSchema = resolver(v.string())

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
  content: { 'application/json': { schema: resolver(ItemListSchema) } },
  description: 'A JSON object containing item list information',
  required: true,
}
export const KeyRequestBody = {
  content: { 'application/json': { schema: resolver(KeySchema) } },
  description: 'A JSON object containing key information',
  required: true,
}
export const LocationRequestBody = {
  content: { 'application/json': { schema: resolver(LocationSchema) } },
  description: 'A JSON object containing location information',
  required: true,
}
export const SpotListRequestBody = {
  content: { 'application/json': { schema: resolver(SpotListSchema) } },
  description: 'A JSON object containing spot list information',
  required: true,
}
export const SpotSetRequestBody = {
  content: { 'application/json': { schema: resolver(SpotSetCreateSchema) } },
  description: 'A JSON object containing spot set information',
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
  description: 'A JSON object containing sibscription information',
  required: true,
}
export const UserRequestBody = {
  content: { 'application/json': { schema: resolver(UserSchema) } },
  description: 'A JSON object containing user information',
  required: true,
}

export const _200OkDeleteResponse = {
  content: { 'application/json': { schema: resolver(ResponseDefaultResourceSchema) } },
  description: 'A JSON object containing the deleted resource',
}
export const _200OkDeleteListResponse = {
  content: { 'application/json': { schema: resolver(ResponseListResourceSchema) } },
  description: 'A JSON object containing the status and the total amount of items in the list',
}
export const _200OkPutResponse = {
  content: { 'application/json': { schema: resolver(ResponseDefaultResourceSchema) } },
  description: 'A JSON object containing the modified resource',
}
export const OkPostResponse = {
  content: { 'application/json': { schema: resolver(ResponseDefaultResourceSchema) } },
  description: 'A JSON object containing the newly added resource',
}
export const OkPostListResponse = {
  content: { 'application/json': { schema: resolver(ResponseListResourceSchema) } },
  description:
    'A JSON object containing the status and the total amount of items in the newly added list',
}
