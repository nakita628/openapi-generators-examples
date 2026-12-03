import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UrlSchema = type('string').describe('Url to the individual resource.')

export type Url = typeof UrlSchema.infer

export const IdReadOnlySchema = type('string').describe('Unique identifier for resource.')

export type IdReadOnly = typeof IdReadOnlySchema.infer

export const TimeCreatedSchema = type('string').describe(
  '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
)

export type TimeCreated = typeof TimeCreatedSchema.infer

export const TimeLastAccessedSchema = type('string').describe(
  '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
)

export type TimeLastAccessed = typeof TimeLastAccessedSchema.infer

export const TimeUpdatedSchema = type('string').describe(
  '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
)

export type TimeUpdated = typeof TimeUpdatedSchema.infer

export const BlobSchema = type({
  'blob_key?': type('string').describe('Unique key to the blob'),
  'content_type?': type('string').describe(
    'Media type of the resource. Automatically detected when not given in a POST.',
  ),
  'download_url?': UrlSchema,
  'filename?': type('string').describe('Filename of the blob'),
  'hash?': type('string').describe('Hash of the blob'),
  'id?': IdReadOnlySchema,
  'time_created?': TimeCreatedSchema,
  'time_last_accessed?': TimeLastAccessedSchema,
  'time_updated?': TimeUpdatedSchema,
  'upload_url?': UrlSchema,
  'url?': UrlSchema,
  key: 'unknown',
})

export type Blob = typeof BlobSchema.infer

export const BootCountSchema = type('number.integer').describe(
  'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
)

export type BootCount = typeof BootCountSchema.infer

export const CodeHexSchema = type('string').describe(
  'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
)

export type CodeHex = typeof CodeHexSchema.infer

export const ConfigSchema = type({}).describe(
  'JSON object with possible settings. Refer to individual service documentation for a good overview.',
)

export type Config = typeof ConfigSchema.infer

export const ConfigRequestSchema = type({}).describe(
  'Object containing the new configuration. This will be applied automatically when the values are valid.',
)

export type ConfigRequest = typeof ConfigRequestSchema.infer

export const CustomSchema = type('unknown | null').describe(
  'The `custom` value is only for your custom references, you may use it to save additional attributes. The custom value is not used in any other place. This field may contain any datatype that you like: null (default), string, integer, boolean, object etc...',
)

export type Custom = typeof CustomSchema.infer

export const TimeEventSchema = type('string').describe(
  "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
)

export type TimeEvent = typeof TimeEventSchema.infer

export const TimeExpireSchema = type('string').describe(
  '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
)

export type TimeExpire = typeof TimeExpireSchema.infer

export const EventTopicActionSchema = type(
  "'created' | 'updated' | 'deleted' | 'disappeared' | 'connection-rssi-changed'",
).describe(
  "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
)

export type EventTopicAction = typeof EventTopicActionSchema.infer

export const EventTopicArgumentSchema = type('unknown').describe(
  'Extra arguments may be added to a topic string, it depends on the `resource_type` and the `action` what extra arguments are added.',
)

export type EventTopicArgument = typeof EventTopicArgumentSchema.infer

export const EventTopicResourceTypeSchema = type(
  "'blobs' | 'items' | 'keys' | 'kvpairs' | 'locations' | 'presences' | 'services' | 'spots' | 'subscriptions' | 'users'",
).describe(
  'The The available event topic resources types on the API. Is written in its plural form.',
)

export type EventTopicResourceType = typeof EventTopicResourceTypeSchema.infer

export const EventSchema = type({
  'id?': IdReadOnlySchema,
  'payload?': type('unknown').describe('An object containing the payload, if any, of the event.'),
  'time_created?': TimeCreatedSchema,
  'time_event?': TimeEventSchema,
  'time_expire?': TimeExpireSchema,
  'topic?': type({
    'action?': EventTopicActionSchema,
    'arguments?': EventTopicArgumentSchema,
    'resource_id?': IdReadOnlySchema,
    'resource_type?': EventTopicResourceTypeSchema,
    'resource_url?': UrlSchema,
  }),
  'url?': UrlSchema,
})

export type Event = typeof EventSchema.infer

export const GeoCoordsSchema = type({
  'lat?': type('number').describe('Latitude angle in degrees'),
  'lng?': type('number').describe('Longitude angle in degrees'),
  'time_updated?': TimeUpdatedSchema,
}).describe(
  'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
)

export type GeoCoords = typeof GeoCoordsSchema.infer

export const GeoCoordsReadOnlySchema = type({
  'lat?': type('number').describe('Latitude angle in degrees'),
  'lng?': type('number').describe('Longitude angle in degrees'),
  'time_updated?': TimeUpdatedSchema,
}).describe(
  'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
)

export type GeoCoordsReadOnly = typeof GeoCoordsReadOnlySchema.infer

export const IdSchema = type('string').describe('Unique identifier for resource.')

export type Id = typeof IdSchema.infer

export const IsOnlineSchema = type('boolean').describe(
  'Whether or not this resource is actively connected to the Brain.',
)

export type IsOnline = typeof IsOnlineSchema.infer

export const LabelSchema = type('string').describe(
  'A name or a label for this resource. This is used in the user interface, may be empty.',
)

export type Label = typeof LabelSchema.infer

export const LocationRequestSchema = type('string').describe(
  'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
)

export type LocationRequest = typeof LocationRequestSchema.infer

export const MetadataSchema = type({}).describe(
  'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
)

export type Metadata = typeof MetadataSchema.infer

export const ItemUpdateSchema = type({
  'config_request?': ConfigRequestSchema,
  'custom?': CustomSchema,
  'label?': LabelSchema,
  'location_request?': LocationRequestSchema,
  'metadata?': MetadataSchema,
})

export type ItemUpdate = typeof ItemUpdateSchema.infer

export const MoveCountSchema = type('number.integer').describe(
  "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
)

export type MoveCount = typeof MoveCountSchema.infer

export const ItemProtocolSchema = type(
  "'altbeacon' | 'uniwear' | 'nfc' | 'generic' | 'eddystone' | 'epcgen2' | 'ibeacon' | 'nanoble'",
).describe('Type of protocol that was used to decode this item.')

export type ItemProtocol = typeof ItemProtocolSchema.infer

export const ListOfSetIdsSchema = type(IdReadOnlySchema).array().describe('List of set ids')

export type ListOfSetIds = typeof ListOfSetIdsSchema.infer

export const TechnologySchema = type("'bluetooth' | 'optical' | 'rfid'").describe(
  'Type of technology that was used to detect this item.',
)

export type Technology = typeof TechnologySchema.infer

export const TimeMovedSchema = type('string').describe(
  'Last time this item moved. This is the last time that the location for this item was changed.',
)

export type TimeMoved = typeof TimeMovedSchema.infer

export const ItemTypeSchema = type(
  "'barcode' | 'bluetitan' | 'gbtag' | 'relay' | 'smarttag' | 'tag'",
).describe('Type of item.')

export type ItemType = typeof ItemTypeSchema.infer

export const LocationSchema = type({
  'custom?': CustomSchema,
  'id?': IdReadOnlySchema,
  'label?': LabelSchema,
  'metadata?': MetadataSchema,
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'url?': UrlSchema,
})

export type Location = typeof LocationSchema.infer

export const ItemSchema = type(
  type(ItemUpdateSchema).and(
    type({
      'code_hex?': CodeHexSchema,
      'geo_coords?': GeoCoordsReadOnlySchema,
      'id?': IdReadOnlySchema,
      'is_present?': type('boolean').describe(
        "Is this item actively detected in one of the zones at this moment? True when it is, false if it's not.",
      ),
      'move_count?': MoveCountSchema,
      'protocol?': ItemProtocolSchema,
      'sets?': ListOfSetIdsSchema,
      'technology?': TechnologySchema,
      'time_created?': TimeCreatedSchema,
      'time_last_present?': type('string').describe('Last time the item was present.'),
      'time_moved?': TimeMovedSchema,
      'time_updated?': TimeUpdatedSchema,
      'type?': ItemTypeSchema,
      'url?': UrlSchema,
    }),
  ),
).and(
  type(
    type(
      type({
        'location?': LocationSchema.describe(
          "Reference to the location resource where the item is located. Or, if the item is out of reach, the last known location. Only returned when populate is set to 'location'",
        ),
      }),
    ).or(type({ 'location_id?': IdReadOnlySchema })),
  ).or(type({ 'location_url?': UrlSchema })),
)

export type Item = typeof ItemSchema.infer

export const ItemListSchema = type({
  'custom?': CustomSchema,
  'id?': IdReadOnlySchema,
  'label?': LabelSchema,
  'list?': UrlSchema,
  'metadata?': MetadataSchema,
  'sha1?': type('string').describe(
    'The sha1 checksum of the list. This will change when the list is mutated.',
  ),
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'total?': type('number.integer').describe('Total amount of items in this set'),
})

export type ItemList = typeof ItemListSchema.infer

export const KeySchema = type({
  'id?': IdReadOnlySchema,
  'is_read_only?': type('boolean').describe('Whether or not this key can only read and not write.'),
  'label?': type('string').describe('Custom label for this API key.'),
  'secret?': type('string').describe('The secret token for authentication.'),
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'url?': UrlSchema,
})

export type Key = typeof KeySchema.infer

export const KeyValuePairUpdateSchema = type({
  'kv_value?': type('unknown | null').describe('The value of the key value pair.'),
})

export type KeyValuePairUpdate = typeof KeyValuePairUpdateSchema.infer

export const KeyValuePairSchema = type(KeyValuePairUpdateSchema).and(
  type({
    'id?': IdReadOnlySchema,
    'kv_key?': type('string').describe('Unique identifier for the value.'),
    'kv_value?': type('unknown | null').describe('The value of the key value pair.'),
    'time_created?': TimeCreatedSchema,
    'time_updated?': TimeUpdatedSchema,
    'url?': UrlSchema,
  }),
)

export type KeyValuePair = typeof KeyValuePairSchema.infer

export const ListOfItemIdsSchema = type(IdReadOnlySchema).array().describe('List of item ids')

export type ListOfItemIds = typeof ListOfItemIdsSchema.infer

export const RuleEnabledSchema = type('boolean').describe(
  'Whether this rule should be in effect (`true`) or on hold (`false`).',
)

export type RuleEnabled = typeof RuleEnabledSchema.infer

export const LocationRuleParametersSchema = type({}).describe(
  'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
)

export type LocationRuleParameters = typeof LocationRuleParametersSchema.infer

export const LocationRuleTypeSchema = type(
  "'allow' | 'disallow' | 'disappeared' | 'debounce'",
).describe(
  'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
)

export type LocationRuleType = typeof LocationRuleTypeSchema.infer

export const LocationRuleSchema = type({
  'conditions?': type(
    type(
      type(
        type({
          'from_location?': LocationSchema.describe(
            'Rule applies to moves at or away from this location.',
          ),
        }),
      ).or(type({ 'from_location_id?': IdReadOnlySchema })),
    ).or(type({ 'from_location_url?': UrlSchema })),
  )
    .or(
      type(
        type(
          type({
            'to_location?': LocationSchema.describe('Rule applies to moves towards this location.'),
          }),
        ).or(type({ 'to_location_id?': IdReadOnlySchema })),
      ).or(type({ 'to_location_url?': UrlSchema })),
    )
    .describe(
      'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location.',
    ),
  'enabled?': RuleEnabledSchema,
  'id?': IdReadOnlySchema,
  'label?': LabelSchema,
  'parameters?': LocationRuleParametersSchema,
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'type?': LocationRuleTypeSchema,
  'url?': UrlSchema,
})

export type LocationRule = typeof LocationRuleSchema.infer

export const LocationRuleUpdateSchema = type({
  'conditions?': type({ 'from_location?': IdSchema, 'to_location?': IdSchema }).describe(
    'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
  ),
  'enabled?': RuleEnabledSchema,
  'label?': LabelSchema,
  'parameters?': LocationRuleParametersSchema,
  'type?': LocationRuleTypeSchema,
})

export type LocationRuleUpdate = typeof LocationRuleUpdateSchema.infer

export const NameSchema = type('string').describe('Human readable name for the resource.')

export type Name = typeof NameSchema.infer

export const ProximitySchema = type("'far' | 'near' | 'immediate'").describe(
  "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
)

export type Proximity = typeof ProximitySchema.infer

export const PresenceSchema = type({
  'id?': IdReadOnlySchema,
  'item?': ItemSchema,
  'item_id?': IdReadOnlySchema,
  'item_url?': UrlSchema,
  'location?': LocationSchema,
  'location_id?': IdReadOnlySchema,
  'location_url?': UrlSchema,
  'proximity?': ProximitySchema,
  'technology?': TechnologySchema,
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'url?': UrlSchema,
})

export type Presence = typeof PresenceSchema.infer

export const RequestCounterSchema = type('number.integer').describe(
  'The total number of HTTP requests that this resource has done.',
)

export type RequestCounter = typeof RequestCounterSchema.infer

export const ResponseDefaultResourceSchema = type({
  'resource?': type({ 'id?': IdReadOnlySchema, 'url?': UrlSchema }),
  'status?': type('number.integer').describe('Status code'),
})

export type ResponseDefaultResource = typeof ResponseDefaultResourceSchema.infer

export const ResponseEnvelopeSchema = type({
  'count?': type('number.integer').describe(
    'The maximum number of items in the response (as set in the query or by default).',
  ),
  'count_current?': type('number.integer').describe(
    'The maximum number of items available to return.',
  ),
  'is_limited?': type('boolean').describe(
    'Becomes false when the number of results is smaller than limit.',
  ),
  'next_url?': type('string').describe('URL to the next page of items. ( null if none)'),
  'query_duration_ms?': type('number.integer').describe(
    'Amount of time, in milliseconds, the request needed to complete.',
  ),
  'url?': UrlSchema,
})

export type ResponseEnvelope = typeof ResponseEnvelopeSchema.infer

export const ResponseListResourceSchema = type({
  'status?': type('number.integer').describe('Status code'),
  'total?': type('number.integer').describe('Total items in the list'),
})

export type ResponseListResource = typeof ResponseListResourceSchema.infer

export const RestartRequestSchema = type('boolean').describe(
  'Set this to `true` to send a reset request for the specific resource.',
)

export type RestartRequest = typeof RestartRequestSchema.infer

export const SensesSchema = type({}).describe(
  'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
)

export type Senses = typeof SensesSchema.infer

export const SensesRequestSchema = type({}).describe(
  'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
)

export type SensesRequest = typeof SensesRequestSchema.infer

export const SerialNumberSchema = type('number.integer').describe(
  "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
)

export type SerialNumber = typeof SerialNumberSchema.infer

export const VersionSchema = type('string').describe('Current running version of the resource.')

export type Version = typeof VersionSchema.infer

export const ServiceSchema = type({
  'boot_count?': BootCountSchema,
  'config?': ConfigSchema,
  'config_request?': ConfigRequestSchema,
  'id?': IdReadOnlySchema,
  'name?': NameSchema,
  'restart_request?': RestartRequestSchema,
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'url?': UrlSchema,
  'version?': VersionSchema,
})

export type Service = typeof ServiceSchema.infer

export const SpotBaseSchema = type({
  'antenna_report_locations?': type(
    type({
      'antenna_number?': type('number.integer').describe('Antenna number'),
      'report_location?': LocationSchema,
      'report_location_id?': IdReadOnlySchema,
      'report_location_url?': UrlSchema,
    }),
  )
    .array()
    .describe(
      'You may configure this field to an object which couples individual antenna ports to locations.',
    ),
  'config?': ConfigSchema,
  'config_request?': ConfigRequestSchema,
  'geo_coords?': GeoCoordsSchema,
  'id?': IdReadOnlySchema,
  'is_online?': IsOnlineSchema,
  'request_counter?': RequestCounterSchema,
  'senses?': SensesSchema,
  'senses_request?': SensesRequestSchema,
  'serial_number?': SerialNumberSchema,
  'status?': type('unknown').describe(
    'An object with specific information about the spot, directly send by the spot itself when the connection is created.',
  ),
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'url?': UrlSchema,
})

export type SpotBase = typeof SpotBaseSchema.infer

export const SpotGetSchema = type(SpotBaseSchema).and(
  type(
    type(type({ 'report_location?': LocationSchema })).or(
      type({ 'report_location_id?': IdReadOnlySchema }),
    ),
  ).or(type({ 'report_location_url?': UrlSchema })),
)

export type SpotGet = typeof SpotGetSchema.infer

export const SpotListSchema = type({
  'custom?': CustomSchema,
  'id?': IdReadOnlySchema,
  'label?': LabelSchema,
  'list?': UrlSchema,
  'metadata?': MetadataSchema,
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'total?': type('number.integer').describe('Total amount of spots in this set'),
})

export type SpotList = typeof SpotListSchema.infer

export const SpotSetBaseSchema = type({
  'created_by?': type('string').describe(
    "Who was responsible for the creation of this spot list. Value determines who's allowed to manages this object.",
  ),
  'id?': IdReadOnlySchema,
  'setid?': type('number.integer >= 0 & number.integer <= 255').describe(
    'Spot set unique identifier. Must be unique within a single device',
  ),
  'spot_id?': IdReadOnlySchema,
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
})

export type SpotSetBase = typeof SpotSetBaseSchema.infer

export const SpotSetTypeAnySchema = type({
  'type?': type("'any'").describe('Spot set type `any`; A wildcard that matches all type of items'),
})

export type SpotSetTypeAny = typeof SpotSetTypeAnySchema.infer

export const SpotSetTypeAreacodeSchema = type({
  'area_code?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Area Code'),
  'type?': type("'areacode'").describe(
    'Spot set type `areacode`; Matches Item with the same Area Code as specified by this set',
  ),
})

export type SpotSetTypeAreacode = typeof SpotSetTypeAreacodeSchema.infer

export const SpotSetTypeCodelengthSchema = type({
  'length_bits?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The length of the item code in bits'),
  'type?': type("'codelength'").describe(
    'Spot set type `codelength`; Matches all Item codes that have the exact same length in bits as specified by this value',
  ),
})

export type SpotSetTypeCodelength = typeof SpotSetTypeCodelengthSchema.infer

export const SpotSetTypeCodemaskSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 84 || ctx.mustBe('at most 84 characters'))
    .describe('Item code'),
  'mask?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 84 || ctx.mustBe('at most 84 characters'))
    .describe('Mask which part of the code should match.'),
  'type?': type("'codemask'").describe(
    'Spot set type `codemask`; Matches all Items that return true as a result of using the following equation ((Item.code & Item.mask) == (Set.code & Set.mask)).',
  ),
})

export type SpotSetTypeCodemask = typeof SpotSetTypeCodemaskSchema.infer

export const SpotSetTypeCoderangeSchema = type({
  'end?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 84 || ctx.mustBe('at most 84 characters'))
    .describe('End of the code range'),
  'start?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 84 || ctx.mustBe('at most 84 characters'))
    .describe('Start of the code range'),
  'type?': type("'coderange'").describe(
    'Spot set type `coderange`; Matches all Items codes if within specified range as specified by this set',
  ),
})

export type SpotSetTypeCoderange = typeof SpotSetTypeCoderangeSchema.infer

export const SpotSetTypeExtendedSchema = type({
  'key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Extended data property key'),
  'operator?': type(
    "'gt' | 'gte' | 'eq' | 'in' | 'ne' | 'lt' | 'lte' | 'starts' | 'ends'",
  ).describe('Operator'),
  'type?': type("'extended'").describe(
    'Spot set type `extended`; Items that have the extended property (key) and match the requirement for value using the specified operator, as specified by this set',
  ),
  'value?': type(
    type(
      type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ),
      ).or(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    ).or('number.integer >= -2147483648 & number.integer <= 2147483647'),
  )
    .or('boolean')
    .describe('Extended data property value.'),
})

export type SpotSetTypeExtended = typeof SpotSetTypeExtendedSchema.infer

export const SpotSetTypeListSchema = type({
  'itemlist_id?': IdSchema,
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  ).describe('Number, list limit, default `1000` if not specified.'),
  'mutation?': type('string').describe(
    'Last mutation that was synchronized to the device. This is used for internal synchronization between the device and the server.',
  ),
  'restrictions?': type({
    'allow_server_edit?': type('boolean').describe('Server can change this set.'),
    'allow_spot_edit?': type('boolean').describe(
      'Spots can change set, differences from the brain server will be merged with the device',
    ),
  }).describe('Restrict changes spot and brain.'),
  'sha1?': type('string').describe(
    'The sha1 checksum of the list. This will change when the list is mutated.',
  ),
  'total?': type('number.integer').describe('Total amount of items in this set'),
  'type?': type("'list'").describe(
    'Spot set type `list`; List of items. Matches this set if Item is part of this list.',
  ),
})

export type SpotSetTypeList = typeof SpotSetTypeListSchema.infer

export const SpotSetTypeProtocolSchema = type({
  'item_protocol?': ItemProtocolSchema,
  'type?': type("'protocol'").describe(
    'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
  ),
})

export type SpotSetTypeProtocol = typeof SpotSetTypeProtocolSchema.infer

export const SpotSetTypeTechnologySchema = type({
  'item_technology?': TechnologySchema,
  'type?': type("'technology'").describe(
    'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
  ),
})

export type SpotSetTypeTechnology = typeof SpotSetTypeTechnologySchema.infer

export const SpotSetTypeTypeSchema = type({
  'item_type?': ItemTypeSchema,
  'type?': type("'type'").describe(
    'Spot set type `type`; Matches Items with the same Type as specified by this set.',
  ),
})

export type SpotSetTypeType = typeof SpotSetTypeTypeSchema.infer

export const SpotSetSchema = type(SpotSetBaseSchema).and(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(SpotSetTypeAnySchema).or(SpotSetTypeAreacodeSchema)).or(
                  SpotSetTypeCodelengthSchema,
                ),
              ).or(SpotSetTypeCodemaskSchema),
            ).or(SpotSetTypeCoderangeSchema),
          ).or(SpotSetTypeExtendedSchema),
        ).or(SpotSetTypeListSchema),
      ).or(SpotSetTypeProtocolSchema),
    ).or(SpotSetTypeTechnologySchema),
  ).or(SpotSetTypeTypeSchema),
)

export type SpotSet = typeof SpotSetSchema.infer

export const SpotSetCreateSchema = type(SpotSetBaseSchema).and(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(SpotSetTypeAreacodeSchema).or(SpotSetTypeCodelengthSchema)).or(
                SpotSetTypeCodemaskSchema,
              ),
            ).or(SpotSetTypeCoderangeSchema),
          ).or(SpotSetTypeExtendedSchema),
        ).or(SpotSetTypeListSchema),
      ).or(SpotSetTypeProtocolSchema),
    ).or(SpotSetTypeTechnologySchema),
  ).or(SpotSetTypeTypeSchema),
)

export type SpotSetCreate = typeof SpotSetCreateSchema.infer

export const SpotSetUpdateSchema = type({
  'delete?': type('boolean').describe(
    'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
  ),
})

export type SpotSetUpdate = typeof SpotSetUpdateSchema.infer

export const SpotUpdateSchema = type(SpotBaseSchema).and(type({ 'report_location?': IdSchema }))

export type SpotUpdate = typeof SpotUpdateSchema.infer

export const SubscriptionSchema = type({
  'custom?': CustomSchema,
  'database_hold_time_h?': type('number.integer').describe(
    'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
  ),
  'description?': type('string | null').describe(
    'Additional field to add some notes about this subscription.',
  ),
  'events_url?': UrlSchema,
  'id?': IdReadOnlySchema,
  'populate_events?': type('boolean').describe(
    'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
  ),
  'target_delivery_last_failure?': type({}).describe(
    'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
  ),
  'target_delivery_status?': type({}).describe(
    'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
  ),
  'target_retry?': type('boolean').describe(
    'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
  ),
  'target_url?': type('string').describe(
    "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
  ),
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'topic_filter?': type('string').describe(
    'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
  ),
  'url?': UrlSchema,
  'verify_target_certificate?': type('boolean').describe(
    'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
  ),
})

export type Subscription = typeof SubscriptionSchema.infer

export const UserSchema = type({
  'email?': type('string').describe('Email address'),
  'first_name?': type('string').describe('First name'),
  'id?': IdReadOnlySchema,
  'is_admin?': type('boolean').describe('Whether or not this is an administrator.'),
  'is_locked?': type('boolean').describe(
    "Whether or not this user is locked and can't change the password.",
  ),
  'last_name?': type('string').describe('Last name'),
  'password?': type('string').describe('Password of the user'),
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeCreatedSchema,
  'url?': UrlSchema,
})

export type User = typeof UserSchema.infer

export const AfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const AfterCodeParamsSchema = type('string')
export const AfterIdParamsSchema = type('string')
export const BeforeParamsSchema = type('string')
export const BeforeCodeParamsSchema = type('string')
export const BeforeIdParamsSchema = type('string')
export const CodeHexParamsSchema = CodeHexSchema
export const FromParamsSchema = type('string')
export const FromCodeParamsSchema = type('string')
export const FromIdParamsSchema = type('string')
export const IdParamsSchema = IdReadOnlySchema
export const IdOnlyParamsSchema = type('unknown').pipe(
  (data) => (data === '' ? undefined : data),
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IsOnlineParamsSchema = IsOnlineSchema
export const IsPresentParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ItemParamsSchema = IdReadOnlySchema
export const LabelParamsSchema = LabelSchema
export const LimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LocationParamsSchema = IdReadOnlySchema
export const LocationRuleTypeParamsSchema = LocationRuleTypeSchema
export const MetadataParamsSchema = type('string')
export const MoveCountParamsSchema = MoveCountSchema
export const NameParamsSchema = NameSchema
export const PathIdParamsSchema = type('string')
export const PopulateParamsSchema = type('string')
export const ProtocolParamsSchema = ItemProtocolSchema
export const ProximityParamsSchema = ProximitySchema
export const RequestCounterParamsSchema = RequestCounterSchema
export const ResultsOnlyParamsSchema = type('unknown').pipe(
  (data) => (data === '' ? undefined : data),
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const RuleEnabledParamsSchema = RuleEnabledSchema
export const SelectParamsSchema = type('string')
export const SerialNumberParamsSchema = SerialNumberSchema
export const SetsParamsSchema = IdReadOnlySchema
export const SortParamsSchema = type('string')
export const TechnologyParamsSchema = TechnologySchema
export const TextParamsSchema = type('string')
export const TimeCreatedParamsSchema = TimeCreatedSchema
export const TimeEventParamsSchema = TimeExpireSchema
export const TimeExpireParamsSchema = TimeExpireSchema
export const TimeLastPresentParamsSchema = type('string')
export const TimeMovedParamsSchema = TimeMovedSchema
export const TimeUpdatedParamsSchema = TimeUpdatedSchema
export const TimeoutSParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const TopicActionParamsSchema = EventTopicActionSchema
export const TopicResourceParamsSchema = IdReadOnlySchema
export const TopicResourceTypeParamsSchema = EventTopicResourceTypeSchema
export const TypeParamsSchema = ItemTypeSchema
export const UntilParamsSchema = type('string')
export const UntilCodeParamsSchema = type('string')
export const UntilIdParamsSchema = type('string')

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
  response: {
    '~standard': type({
      'api_key_id?': type('string').describe(
        'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
      ),
      'auth_method?': type("'user_session' | 'internal' | 'static_api_key'").describe(
        'What kind of authentication was used',
      ),
      'authenticated?': type('boolean').describe('Whether or not you are authenticated'),
      'permissions?': type({
        'mutate?': type('boolean').describe('Whether or not this session can mutate resources'),
      }),
      'url?': UrlSchema,
      'user_id?': type('string').describe(
        'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
      ),
    })['~standard'],
  },
})

export const getBlobsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'hash?': 'string',
      'blob_key?': 'string',
      'content_type?': 'string',
      'filename?': 'string',
      'time_last_accessed?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(type({ 'results?': type(BlobSchema).array() }))[
      '~standard'
    ],
  },
})

export const postBlobsHandler = defineHandler({
  json: { '~standard': BlobSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getBlobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BlobSchema['~standard'] },
})

export const deleteBlobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getBlobsIdDownloadFilenameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', filename: 'string' })['~standard'] },
})

export const postBlobsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'topic.resource_type?': EventTopicResourceTypeSchema,
      'topic.action?': EventTopicActionSchema,
      'topic.resource?': IdReadOnlySchema,
      'time_event?': TimeExpireSchema,
      'time_expire?': TimeExpireSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(type({ 'results?': type(EventSchema).array() }))[
      '~standard'
    ],
  },
})

export const getEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'after_code?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'before_code?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'from_code?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'until_code?': 'string',
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'code_hex?': CodeHexSchema,
      'is_present?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'label?': LabelSchema,
      'location?': IdReadOnlySchema,
      'metadata?': 'string',
      'move_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
        ),
      'protocol?': ItemProtocolSchema,
      'sets?': IdReadOnlySchema,
      'technology?': TechnologySchema,
      'text?': 'string',
      'time_last_present?': 'string',
      'time_moved?': TimeMovedSchema,
      'type?': ItemTypeSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(type({ 'results?': type(ItemSchema).array() }))[
      '~standard'
    ],
  },
})

export const postItemsHandler = defineHandler({
  json: { '~standard': ItemSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ItemSchema['~standard'] },
})

export const putItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ItemUpdateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'secret?': 'string',
      'label?': 'string',
      'is_read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(type({ 'results?': type(KeySchema).array() }))[
      '~standard'
    ],
  },
})

export const postKeysHandler = defineHandler({
  json: { '~standard': KeySchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': KeySchema['~standard'] },
})

export const putKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': KeySchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getKvpairsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'kv_key?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(KeyValuePairSchema).array() }),
    )['~standard'],
  },
})

export const postKvpairsHandler = defineHandler({
  json: { '~standard': KeyValuePairSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getKvpairsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': KeyValuePairSchema['~standard'] },
})

export const putKvpairsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': KeyValuePairUpdateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteKvpairsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getLocationrulesHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'label?': LabelSchema,
      'type?': LocationRuleTypeSchema,
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this rule should be in effect (`true`) or on hold (`false`).'),
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(LocationRuleSchema).array() }),
    )['~standard'],
  },
})

export const postLocationrulesHandler = defineHandler({
  json: { '~standard': LocationRuleUpdateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getLocationrulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LocationRuleSchema['~standard'] },
})

export const putLocationrulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LocationRuleUpdateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteLocationrulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getLocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'label?': LabelSchema,
      'metadata?': 'string',
      'text?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(LocationSchema).array() }),
    )['~standard'],
  },
})

export const postLocationsHandler = defineHandler({
  json: { '~standard': LocationSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getLocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const putLocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LocationSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteLocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getPresencesHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'item?': IdReadOnlySchema,
      'location?': IdReadOnlySchema,
      'proximity?': ProximitySchema,
      'technology?': TechnologySchema,
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(PresenceSchema).array() }),
    )['~standard'],
  },
})

export const getPresencesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PresenceSchema['~standard'] },
})

export const getServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'name?': NameSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(ServiceSchema).array() }),
    )['~standard'],
  },
})

export const getServicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const putServicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ServiceSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSetsItemlistsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'label?': LabelSchema,
      'metadata?': 'string',
      'text?': 'string',
      'total?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sha1?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(ItemListSchema).array() }),
    )['~standard'],
  },
})

export const postSetsItemlistsHandler = defineHandler({
  json: { '~standard': ItemListSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSetsItemlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const putSetsItemlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ItemListSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteSetsItemlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSetsItemlistsIdIdsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ListOfItemIdsSchema['~standard'] },
})

export const postSetsItemlistsIdIdsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ListOfItemIdsSchema['~standard'] },
  response: { '~standard': ResponseListResourceSchema['~standard'] },
})

export const deleteSetsItemlistsIdIdsItemIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', itemId: 'string' })['~standard'] },
  response: { '~standard': ResponseListResourceSchema['~standard'] },
})

export const getSetsSpotlistsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'label?': LabelSchema,
      'metadata?': 'string',
      'text?': 'string',
      'total?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(SpotListSchema).array() }),
    )['~standard'],
  },
})

export const postSetsSpotlistsHandler = defineHandler({
  json: { '~standard': ItemListSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSetsSpotlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SpotListSchema['~standard'] },
})

export const putSetsSpotlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SpotListSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteSetsSpotlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSetsSpotlistsIdIdsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ListOfItemIdsSchema['~standard'] },
})

export const postSetsSpotlistsIdIdsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ListOfItemIdsSchema['~standard'] },
  response: { '~standard': ResponseListResourceSchema['~standard'] },
})

export const deleteSetsSpotlistsIdIdsItemIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', itemId: 'string' })['~standard'] },
  response: { '~standard': ResponseListResourceSchema['~standard'] },
})

export const getSpotsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'is_online?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether or not this resource is actively connected to the Brain.'),
      'request_counter?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The total number of HTTP requests that this resource has done.'),
      'serial_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(SpotGetSchema).array() }),
    )['~standard'],
  },
})

export const getSpotsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SpotGetSchema['~standard'] },
})

export const putSpotsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SpotUpdateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSpotsIdSetsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SpotSetSchema['~standard'] },
})

export const postSpotsIdSetsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SpotSetCreateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSpotsIdSetsSetIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', setId: 'string' })['~standard'] },
  response: { '~standard': SpotSetSchema['~standard'] },
})

export const putSpotsIdSetsSetIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', setId: 'string' })['~standard'] },
  json: { '~standard': SpotSetUpdateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSpotsetsHandler = defineHandler({
  response: { '~standard': SpotSetSchema['~standard'] },
})

export const postSpotsetsHandler = defineHandler({
  json: { '~standard': SpotSetCreateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSpotsetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SpotSetSchema['~standard'] },
})

export const putSpotsetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SpotSetUpdateSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'topic_filter?': 'string',
      'description?': 'string',
      'database_hold_time_h?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'verify_target_certificate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(
      type({ 'results?': type(SubscriptionSchema).array() }),
    )['~standard'],
  },
})

export const postSubscriptionsHandler = defineHandler({
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const putSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getSubscriptionsIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'topic.resource_type?': EventTopicResourceTypeSchema,
      'topic.action?': EventTopicActionSchema,
      'topic.resource?': IdReadOnlySchema,
      'time_event?': TimeExpireSchema,
      'time_expire?': TimeExpireSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(type({ 'results?': type(EventSchema).array() }))[
      '~standard'
    ],
  },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': 'string',
      'before?': 'string',
      'before_id?': 'string',
      'from?': 'string',
      'from_id?': 'string',
      'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': 'string',
      'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'until?': 'string',
      'until_id?': 'string',
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'email?': 'string',
      'first_name?': 'string',
      'last_name?': 'string',
      'is_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_locked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(ResponseEnvelopeSchema).and(type({ 'results?': type(UserSchema).array() }))[
      '~standard'
    ],
  },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const getUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})

export const deleteUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResponseDefaultResourceSchema['~standard'] },
})
