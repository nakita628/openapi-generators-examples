import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'Empty' })

export type Empty = typeof EmptySchema.infer

export const PlaceActionLinkSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time when the place action link was created.',
  ),
  'isEditable?': type('boolean').describe(
    'Output only. Indicates whether this link can be edited by the client.',
  ),
  'isPreferred?': type('boolean').describe(
    'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
  ),
  'name?': type('string').describe(
    'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
  ),
  'placeActionType?': type(
    "'PLACE_ACTION_TYPE_UNSPECIFIED' | 'APPOINTMENT' | 'ONLINE_APPOINTMENT' | 'DINING_RESERVATION' | 'FOOD_ORDERING' | 'FOOD_DELIVERY' | 'FOOD_TAKEOUT' | 'SHOP_ONLINE'",
  ).describe('Required. The type of place action that can be performed using this link.'),
  'providerType?': type("'PROVIDER_TYPE_UNSPECIFIED' | 'MERCHANT' | 'AGGREGATOR_3P'").describe(
    'Output only. Specifies the provider type.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the place action link was last modified.',
  ),
  'uri?': type('string').describe(
    'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
  ),
})
  .describe('Represents a place action link and its attributes.')
  .configure({ ref: 'PlaceActionLink' })

export type PlaceActionLink = typeof PlaceActionLinkSchema.infer

export const ListPlaceActionLinksResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If there are more place action links than the requested page size, then this field is populated with a token to fetch the next page of results.',
  ),
  'placeActionLinks?': type(PlaceActionLinkSchema)
    .array()
    .describe('The returned list of place action links.'),
})
  .describe('Response message for PlaceActions.ListPlaceActionLinks.')
  .configure({ ref: 'ListPlaceActionLinksResponse' })

export type ListPlaceActionLinksResponse = typeof ListPlaceActionLinksResponseSchema.infer

export const PlaceActionTypeMetadataSchema = type({
  'displayName?': type('string').describe(
    'The localized display name for the attribute, if available; otherwise, the English display name.',
  ),
  'placeActionType?': type(
    "'PLACE_ACTION_TYPE_UNSPECIFIED' | 'APPOINTMENT' | 'ONLINE_APPOINTMENT' | 'DINING_RESERVATION' | 'FOOD_ORDERING' | 'FOOD_DELIVERY' | 'FOOD_TAKEOUT' | 'SHOP_ONLINE'",
  ).describe('The place action type.'),
})
  .describe('Metadata for supported place action types.')
  .configure({ ref: 'PlaceActionTypeMetadata' })

export type PlaceActionTypeMetadata = typeof PlaceActionTypeMetadataSchema.infer

export const ListPlaceActionTypeMetadataResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the number of action types exceeded the requested page size, this field will be populated with a token to fetch the next page on a subsequent call to `placeActionTypeMetadata.list`. If there are no more results, this field will not be present in the response.',
  ),
  'placeActionTypeMetadata?': type(PlaceActionTypeMetadataSchema)
    .array()
    .describe('A collection of metadata for the available place action types.'),
})
  .describe('Response message for PlaceActions.ListPlaceActionTypeMetadata.')
  .configure({ ref: 'ListPlaceActionTypeMetadataResponse' })

export type ListPlaceActionTypeMetadataResponse =
  typeof ListPlaceActionTypeMetadataResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
