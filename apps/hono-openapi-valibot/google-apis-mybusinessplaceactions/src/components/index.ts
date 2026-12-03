import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const PlaceActionLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time when the place action link was created.'),
          v.metadata({ readOnly: true }),
        ),
        isEditable: v.pipe(
          v.boolean(),
          v.description('Output only. Indicates whether this link can be edited by the client.'),
          v.metadata({ readOnly: true }),
        ),
        isPreferred: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
          ),
        ),
        placeActionType: v.pipe(
          v.picklist([
            'PLACE_ACTION_TYPE_UNSPECIFIED',
            'APPOINTMENT',
            'ONLINE_APPOINTMENT',
            'DINING_RESERVATION',
            'FOOD_ORDERING',
            'FOOD_DELIVERY',
            'FOOD_TAKEOUT',
            'SHOP_ONLINE',
          ]),
          v.description(
            'Required. The type of place action that can be performed using this link.',
          ),
        ),
        providerType: v.pipe(
          v.picklist(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P']),
          v.description('Output only. Specifies the provider type.'),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time when the place action link was last modified.'),
          v.metadata({ readOnly: true }),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
          ),
        ),
      }),
    ),
    v.description('Represents a place action link and its attributes.'),
  ),
  v.metadata({ ref: 'PlaceActionLink' }),
)

export type PlaceActionLink = v.InferOutput<typeof PlaceActionLinkSchema>

export const ListPlaceActionLinksResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If there are more place action links than the requested page size, then this field is populated with a token to fetch the next page of results.',
          ),
        ),
        placeActionLinks: v.pipe(
          v.array(PlaceActionLinkSchema),
          v.description('The returned list of place action links.'),
        ),
      }),
    ),
    v.description('Response message for PlaceActions.ListPlaceActionLinks.'),
  ),
  v.metadata({ ref: 'ListPlaceActionLinksResponse' }),
)

export type ListPlaceActionLinksResponse = v.InferOutput<typeof ListPlaceActionLinksResponseSchema>

export const PlaceActionTypeMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'The localized display name for the attribute, if available; otherwise, the English display name.',
          ),
        ),
        placeActionType: v.pipe(
          v.picklist([
            'PLACE_ACTION_TYPE_UNSPECIFIED',
            'APPOINTMENT',
            'ONLINE_APPOINTMENT',
            'DINING_RESERVATION',
            'FOOD_ORDERING',
            'FOOD_DELIVERY',
            'FOOD_TAKEOUT',
            'SHOP_ONLINE',
          ]),
          v.description('The place action type.'),
        ),
      }),
    ),
    v.description('Metadata for supported place action types.'),
  ),
  v.metadata({ ref: 'PlaceActionTypeMetadata' }),
)

export type PlaceActionTypeMetadata = v.InferOutput<typeof PlaceActionTypeMetadataSchema>

export const ListPlaceActionTypeMetadataResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If the number of action types exceeded the requested page size, this field will be populated with a token to fetch the next page on a subsequent call to `placeActionTypeMetadata.list`. If there are no more results, this field will not be present in the response.',
          ),
        ),
        placeActionTypeMetadata: v.pipe(
          v.array(PlaceActionTypeMetadataSchema),
          v.description('A collection of metadata for the available place action types.'),
        ),
      }),
    ),
    v.description('Response message for PlaceActions.ListPlaceActionTypeMetadata.'),
  ),
  v.metadata({ ref: 'ListPlaceActionTypeMetadataResponse' }),
)

export type ListPlaceActionTypeMetadataResponse = v.InferOutput<
  typeof ListPlaceActionTypeMetadataResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
