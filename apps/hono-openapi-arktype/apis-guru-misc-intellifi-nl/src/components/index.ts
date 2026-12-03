import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UrlSchema = type('string')
  .describe('Url to the individual resource.')
  .configure({ ref: 'Url' })

export type Url = typeof UrlSchema.infer

export const IdReadOnlySchema = type('string')
  .describe('Unique identifier for resource.')
  .configure({ ref: 'IdReadOnly' })

export type IdReadOnly = typeof IdReadOnlySchema.infer

export const TimeCreatedSchema = type('string')
  .describe(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
  )
  .configure({ ref: 'TimeCreated' })

export type TimeCreated = typeof TimeCreatedSchema.infer

export const TimeLastAccessedSchema = type('string')
  .describe(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was last accessed.',
  )
  .configure({ ref: 'TimeLastAccessed' })

export type TimeLastAccessed = typeof TimeLastAccessedSchema.infer

export const TimeUpdatedSchema = type('string')
  .describe(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
  )
  .configure({ ref: 'TimeUpdated' })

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
}).configure({ ref: 'Blob' })

export type Blob = typeof BlobSchema.infer

export const BootCountSchema = type('number.integer')
  .describe(
    'Is increased with 1 when the service starts. Is never cleared (unless the database is adjusted).',
  )
  .configure({ ref: 'BootCount' })

export type BootCount = typeof BootCountSchema.infer

export const CodeHexSchema = type('string')
  .describe(
    'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
  )
  .configure({ ref: 'CodeHex' })

export type CodeHex = typeof CodeHexSchema.infer

export const ConfigSchema = type({})
  .describe(
    'JSON object with possible settings. Refer to individual service documentation for a good overview.',
  )
  .configure({ ref: 'Config' })

export type Config = typeof ConfigSchema.infer

export const ConfigRequestSchema = type({})
  .describe(
    'Object containing the new configuration. This will be applied automatically when the values are valid.',
  )
  .configure({ ref: 'ConfigRequest' })

export type ConfigRequest = typeof ConfigRequestSchema.infer

export const CustomSchema = type('unknown | null')
  .describe(
    'The `custom` value is only for your custom references, you may use it to save additional attributes. The custom value is not used in any other place. This field may contain any datatype that you like: null (default), string, integer, boolean, object etc...',
  )
  .configure({ ref: 'Custom' })

export type Custom = typeof CustomSchema.infer

export const TimeEventSchema = type('string')
  .describe(
    "[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this event was generated on the device. This is the device's own timestamp. Could be different due to buffering and clock differences.",
  )
  .configure({ ref: 'TimeEvent' })

export type TimeEvent = typeof TimeEventSchema.infer

export const TimeExpireSchema = type('string')
  .describe(
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
  )
  .configure({ ref: 'TimeExpire' })

export type TimeExpire = typeof TimeExpireSchema.infer

export const EventTopicActionSchema = type(
  "'created' | 'updated' | 'deleted' | 'disappeared' | 'connection-rssi-changed'",
)
  .describe(
    "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
  )
  .configure({ ref: 'EventTopicAction' })

export type EventTopicAction = typeof EventTopicActionSchema.infer

export const EventTopicArgumentSchema = type('unknown')
  .describe(
    'Extra arguments may be added to a topic string, it depends on the `resource_type` and the `action` what extra arguments are added.',
  )
  .configure({ ref: 'EventTopicArgument' })

export type EventTopicArgument = typeof EventTopicArgumentSchema.infer

export const EventTopicResourceTypeSchema = type(
  "'blobs' | 'items' | 'keys' | 'kvpairs' | 'locations' | 'presences' | 'services' | 'spots' | 'subscriptions' | 'users'",
)
  .describe(
    'The The available event topic resources types on the API. Is written in its plural form.',
  )
  .configure({ ref: 'EventTopicResourceType' })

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
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const GeoCoordsSchema = type({
  'lat?': type('number').describe('Latitude angle in degrees'),
  'lng?': type('number').describe('Longitude angle in degrees'),
  'time_updated?': TimeUpdatedSchema,
})
  .describe(
    'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  )
  .configure({ ref: 'GeoCoords' })

export type GeoCoords = typeof GeoCoordsSchema.infer

export const GeoCoordsReadOnlySchema = type({
  'lat?': type('number').describe('Latitude angle in degrees'),
  'lng?': type('number').describe('Longitude angle in degrees'),
  'time_updated?': TimeUpdatedSchema,
})
  .describe(
    'Last known geolocation estimate of this object. Not guaranteed to be included in response.',
  )
  .configure({ ref: 'GeoCoordsReadOnly' })

export type GeoCoordsReadOnly = typeof GeoCoordsReadOnlySchema.infer

export const IdSchema = type('string')
  .describe('Unique identifier for resource.')
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const IsOnlineSchema = type('boolean')
  .describe('Whether or not this resource is actively connected to the Brain.')
  .configure({ ref: 'IsOnline' })

export type IsOnline = typeof IsOnlineSchema.infer

export const LabelSchema = type('string')
  .describe(
    'A name or a label for this resource. This is used in the user interface, may be empty.',
  )
  .configure({ ref: 'Label' })

export type Label = typeof LabelSchema.infer

export const LocationRequestSchema = type('string')
  .describe(
    'Instruction for the location engine to forcibly localize the item at the specified location id as soon as possible. Cleared automatically.',
  )
  .configure({ ref: 'LocationRequest' })

export type LocationRequest = typeof LocationRequestSchema.infer

export const MetadataSchema = type({})
  .describe(
    'Object of searchable metadata for this resource. Can be freely used to store metadata properties.',
  )
  .configure({ ref: 'Metadata' })

export type Metadata = typeof MetadataSchema.infer

export const ItemUpdateSchema = type({
  'config_request?': ConfigRequestSchema,
  'custom?': CustomSchema,
  'label?': LabelSchema,
  'location_request?': LocationRequestSchema,
  'metadata?': MetadataSchema,
}).configure({ ref: 'ItemUpdate' })

export type ItemUpdate = typeof ItemUpdateSchema.infer

export const MoveCountSchema = type('number.integer')
  .describe(
    "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
  )
  .configure({ ref: 'MoveCount' })

export type MoveCount = typeof MoveCountSchema.infer

export const ItemProtocolSchema = type(
  "'altbeacon' | 'uniwear' | 'nfc' | 'generic' | 'eddystone' | 'epcgen2' | 'ibeacon' | 'nanoble'",
)
  .describe('Type of protocol that was used to decode this item.')
  .configure({ ref: 'ItemProtocol' })

export type ItemProtocol = typeof ItemProtocolSchema.infer

export const ListOfSetIdsSchema = type(IdReadOnlySchema)
  .array()
  .describe('List of set ids')
  .configure({ ref: 'ListOfSetIds' })

export type ListOfSetIds = typeof ListOfSetIdsSchema.infer

export const TechnologySchema = type("'bluetooth' | 'optical' | 'rfid'")
  .describe('Type of technology that was used to detect this item.')
  .configure({ ref: 'Technology' })

export type Technology = typeof TechnologySchema.infer

export const TimeMovedSchema = type('string')
  .describe(
    'Last time this item moved. This is the last time that the location for this item was changed.',
  )
  .configure({ ref: 'TimeMoved' })

export type TimeMoved = typeof TimeMovedSchema.infer

export const ItemTypeSchema = type(
  "'barcode' | 'bluetitan' | 'gbtag' | 'relay' | 'smarttag' | 'tag'",
)
  .describe('Type of item.')
  .configure({ ref: 'ItemType' })

export type ItemType = typeof ItemTypeSchema.infer

export const LocationSchema = type({
  'custom?': CustomSchema,
  'id?': IdReadOnlySchema,
  'label?': LabelSchema,
  'metadata?': MetadataSchema,
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'url?': UrlSchema,
}).configure({ ref: 'Location' })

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
)
  .and(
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
  .configure({ ref: 'Item' })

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
}).configure({ ref: 'ItemList' })

export type ItemList = typeof ItemListSchema.infer

export const KeySchema = type({
  'id?': IdReadOnlySchema,
  'is_read_only?': type('boolean').describe('Whether or not this key can only read and not write.'),
  'label?': type('string').describe('Custom label for this API key.'),
  'secret?': type('string').describe('The secret token for authentication.'),
  'time_created?': TimeCreatedSchema,
  'time_updated?': TimeUpdatedSchema,
  'url?': UrlSchema,
}).configure({ ref: 'Key' })

export type Key = typeof KeySchema.infer

export const KeyValuePairUpdateSchema = type({
  'kv_value?': type('unknown | null').describe('The value of the key value pair.'),
}).configure({ ref: 'KeyValuePairUpdate' })

export type KeyValuePairUpdate = typeof KeyValuePairUpdateSchema.infer

export const KeyValuePairSchema = type(KeyValuePairUpdateSchema)
  .and(
    type({
      'id?': IdReadOnlySchema,
      'kv_key?': type('string').describe('Unique identifier for the value.'),
      'kv_value?': type('unknown | null').describe('The value of the key value pair.'),
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'url?': UrlSchema,
    }),
  )
  .configure({ ref: 'KeyValuePair' })

export type KeyValuePair = typeof KeyValuePairSchema.infer

export const ListOfItemIdsSchema = type(IdReadOnlySchema)
  .array()
  .describe('List of item ids')
  .configure({ ref: 'ListOfItemIds' })

export type ListOfItemIds = typeof ListOfItemIdsSchema.infer

export const RuleEnabledSchema = type('boolean')
  .describe('Whether this rule should be in effect (`true`) or on hold (`false`).')
  .configure({ ref: 'RuleEnabled' })

export type RuleEnabled = typeof RuleEnabledSchema.infer

export const LocationRuleParametersSchema = type({})
  .describe(
    'Parameters for this rule; depends on the rule type. Refer to the rule type specification for details.',
  )
  .configure({ ref: 'LocationRuleParameters' })

export type LocationRuleParameters = typeof LocationRuleParametersSchema.infer

export const LocationRuleTypeSchema = type("'allow' | 'disallow' | 'disappeared' | 'debounce'")
  .describe(
    'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
  )
  .configure({ ref: 'LocationRuleType' })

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
}).configure({ ref: 'LocationRule' })

export type LocationRule = typeof LocationRuleSchema.infer

export const LocationRuleUpdateSchema = type({
  'conditions?': type({ 'from_location?': IdSchema, 'to_location?': IdSchema }).describe(
    'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
  ),
  'enabled?': RuleEnabledSchema,
  'label?': LabelSchema,
  'parameters?': LocationRuleParametersSchema,
  'type?': LocationRuleTypeSchema,
}).configure({ ref: 'LocationRuleUpdate' })

export type LocationRuleUpdate = typeof LocationRuleUpdateSchema.infer

export const NameSchema = type('string')
  .describe('Human readable name for the resource.')
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const ProximitySchema = type("'far' | 'near' | 'immediate'")
  .describe(
    "Strongest proximity of all 'child' presences. This is a rough estimate on the distance from the item to the receiver.",
  )
  .configure({ ref: 'Proximity' })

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
}).configure({ ref: 'Presence' })

export type Presence = typeof PresenceSchema.infer

export const RequestCounterSchema = type('number.integer')
  .describe('The total number of HTTP requests that this resource has done.')
  .configure({ ref: 'RequestCounter' })

export type RequestCounter = typeof RequestCounterSchema.infer

export const ResponseDefaultResourceSchema = type({
  'resource?': type({ 'id?': IdReadOnlySchema, 'url?': UrlSchema }),
  'status?': type('number.integer').describe('Status code'),
}).configure({ ref: 'ResponseDefaultResource' })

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
}).configure({ ref: 'ResponseEnvelope' })

export type ResponseEnvelope = typeof ResponseEnvelopeSchema.infer

export const ResponseListResourceSchema = type({
  'status?': type('number.integer').describe('Status code'),
  'total?': type('number.integer').describe('Total items in the list'),
}).configure({ ref: 'ResponseListResource' })

export type ResponseListResource = typeof ResponseListResourceSchema.infer

export const RestartRequestSchema = type('boolean')
  .describe('Set this to `true` to send a reset request for the specific resource.')
  .configure({ ref: 'RestartRequest' })

export type RestartRequest = typeof RestartRequestSchema.infer

export const SensesSchema = type({})
  .describe(
    'Senses are values that in most cases are generated inside the spot (number of presences, spot booted etc.). We also have a few senses that can be controlled by the brain. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
  )
  .configure({ ref: 'Senses' })

export type Senses = typeof SensesSchema.infer

export const SensesRequestSchema = type({})
  .describe(
    'Object containing the new senses configuration. See [Sense & Control](https://intellifi.zendesk.com/hc/en-us/sections/360001568254) documentation for more information.',
  )
  .configure({ ref: 'SensesRequest' })

export type SensesRequest = typeof SensesRequestSchema.infer

export const SerialNumberSchema = type('number.integer')
  .describe(
    "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
  )
  .configure({ ref: 'SerialNumber' })

export type SerialNumber = typeof SerialNumberSchema.infer

export const VersionSchema = type('string')
  .describe('Current running version of the resource.')
  .configure({ ref: 'Version' })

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
}).configure({ ref: 'Service' })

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
}).configure({ ref: 'SpotBase' })

export type SpotBase = typeof SpotBaseSchema.infer

export const SpotGetSchema = type(SpotBaseSchema)
  .and(
    type(
      type(type({ 'report_location?': LocationSchema })).or(
        type({ 'report_location_id?': IdReadOnlySchema }),
      ),
    ).or(type({ 'report_location_url?': UrlSchema })),
  )
  .configure({ ref: 'SpotGet' })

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
}).configure({ ref: 'SpotList' })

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
}).configure({ ref: 'SpotSetBase' })

export type SpotSetBase = typeof SpotSetBaseSchema.infer

export const SpotSetTypeAnySchema = type({
  'type?': type("'any'").describe('Spot set type `any`; A wildcard that matches all type of items'),
}).configure({ ref: 'SpotSetTypeAny' })

export type SpotSetTypeAny = typeof SpotSetTypeAnySchema.infer

export const SpotSetTypeAreacodeSchema = type({
  'area_code?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Area Code'),
  'type?': type("'areacode'").describe(
    'Spot set type `areacode`; Matches Item with the same Area Code as specified by this set',
  ),
}).configure({ ref: 'SpotSetTypeAreacode' })

export type SpotSetTypeAreacode = typeof SpotSetTypeAreacodeSchema.infer

export const SpotSetTypeCodelengthSchema = type({
  'length_bits?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The length of the item code in bits'),
  'type?': type("'codelength'").describe(
    'Spot set type `codelength`; Matches all Item codes that have the exact same length in bits as specified by this value',
  ),
}).configure({ ref: 'SpotSetTypeCodelength' })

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
}).configure({ ref: 'SpotSetTypeCodemask' })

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
}).configure({ ref: 'SpotSetTypeCoderange' })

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
}).configure({ ref: 'SpotSetTypeExtended' })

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
}).configure({ ref: 'SpotSetTypeList' })

export type SpotSetTypeList = typeof SpotSetTypeListSchema.infer

export const SpotSetTypeProtocolSchema = type({
  'item_protocol?': ItemProtocolSchema,
  'type?': type("'protocol'").describe(
    'Spot set type `protocol`; Matches Items with the same Protocol as specified by this set.',
  ),
}).configure({ ref: 'SpotSetTypeProtocol' })

export type SpotSetTypeProtocol = typeof SpotSetTypeProtocolSchema.infer

export const SpotSetTypeTechnologySchema = type({
  'item_technology?': TechnologySchema,
  'type?': type("'technology'").describe(
    'Spot set type `technology`; Matches Items with the same Technology as specified by this set.',
  ),
}).configure({ ref: 'SpotSetTypeTechnology' })

export type SpotSetTypeTechnology = typeof SpotSetTypeTechnologySchema.infer

export const SpotSetTypeTypeSchema = type({
  'item_type?': ItemTypeSchema,
  'type?': type("'type'").describe(
    'Spot set type `type`; Matches Items with the same Type as specified by this set.',
  ),
}).configure({ ref: 'SpotSetTypeType' })

export type SpotSetTypeType = typeof SpotSetTypeTypeSchema.infer

export const SpotSetSchema = type(SpotSetBaseSchema)
  .and(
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
  .configure({ ref: 'SpotSet' })

export type SpotSet = typeof SpotSetSchema.infer

export const SpotSetCreateSchema = type(SpotSetBaseSchema)
  .and(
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
  .configure({ ref: 'SpotSetCreate' })

export type SpotSetCreate = typeof SpotSetCreateSchema.infer

export const SpotSetUpdateSchema = type({
  'delete?': type('boolean').describe(
    'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
  ),
}).configure({ ref: 'SpotSetUpdate' })

export type SpotSetUpdate = typeof SpotSetUpdateSchema.infer

export const SpotUpdateSchema = type(SpotBaseSchema)
  .and(type({ 'report_location?': IdSchema }))
  .configure({ ref: 'SpotUpdate' })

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
}).configure({ ref: 'Subscription' })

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
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const AfterParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const AfterCodeParamsSchema = resolver(type('string'))
export const AfterIdParamsSchema = resolver(type('string'))
export const BeforeParamsSchema = resolver(type('string'))
export const BeforeCodeParamsSchema = resolver(type('string'))
export const BeforeIdParamsSchema = resolver(type('string'))
export const CodeHexParamsSchema = resolver(CodeHexSchema)
export const FromParamsSchema = resolver(type('string'))
export const FromCodeParamsSchema = resolver(type('string'))
export const FromIdParamsSchema = resolver(type('string'))
export const IdParamsSchema = resolver(IdReadOnlySchema)
export const IdOnlyParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === '' ? undefined : data),
    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
    ),
  ),
)
export const IsOnlineParamsSchema = resolver(IsOnlineSchema)
export const IsPresentParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ItemParamsSchema = resolver(IdReadOnlySchema)
export const LabelParamsSchema = resolver(LabelSchema)
export const LimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const LocationParamsSchema = resolver(IdReadOnlySchema)
export const LocationRuleTypeParamsSchema = resolver(LocationRuleTypeSchema)
export const MetadataParamsSchema = resolver(type('string'))
export const MoveCountParamsSchema = resolver(MoveCountSchema)
export const NameParamsSchema = resolver(NameSchema)
export const PathIdParamsSchema = resolver(type('string'))
export const PopulateParamsSchema = resolver(type('string'))
export const ProtocolParamsSchema = resolver(ItemProtocolSchema)
export const ProximityParamsSchema = resolver(ProximitySchema)
export const RequestCounterParamsSchema = resolver(RequestCounterSchema)
export const ResultsOnlyParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === '' ? undefined : data),
    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
    ),
  ),
)
export const RuleEnabledParamsSchema = resolver(RuleEnabledSchema)
export const SelectParamsSchema = resolver(type('string'))
export const SerialNumberParamsSchema = resolver(SerialNumberSchema)
export const SetsParamsSchema = resolver(IdReadOnlySchema)
export const SortParamsSchema = resolver(type('string'))
export const TechnologyParamsSchema = resolver(TechnologySchema)
export const TextParamsSchema = resolver(type('string'))
export const TimeCreatedParamsSchema = resolver(TimeCreatedSchema)
export const TimeEventParamsSchema = resolver(TimeExpireSchema)
export const TimeExpireParamsSchema = resolver(TimeExpireSchema)
export const TimeLastPresentParamsSchema = resolver(type('string'))
export const TimeMovedParamsSchema = resolver(TimeMovedSchema)
export const TimeUpdatedParamsSchema = resolver(TimeUpdatedSchema)
export const TimeoutSParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const TopicActionParamsSchema = resolver(EventTopicActionSchema)
export const TopicResourceParamsSchema = resolver(IdReadOnlySchema)
export const TopicResourceTypeParamsSchema = resolver(EventTopicResourceTypeSchema)
export const TypeParamsSchema = resolver(ItemTypeSchema)
export const UntilParamsSchema = resolver(type('string'))
export const UntilCodeParamsSchema = resolver(type('string'))
export const UntilIdParamsSchema = resolver(type('string'))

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
