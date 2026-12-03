import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const PlaceActionLinkSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the place action link was created.',
      readOnly: true,
    }),
  ),
  isEditable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether this link can be edited by the client.',
      readOnly: true,
    }),
  ),
  isPreferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
    }),
  ),
  placeActionType: Schema.optionalKey(
    Schema.Literals([
      'PLACE_ACTION_TYPE_UNSPECIFIED',
      'APPOINTMENT',
      'ONLINE_APPOINTMENT',
      'DINING_RESERVATION',
      'FOOD_ORDERING',
      'FOOD_DELIVERY',
      'FOOD_TAKEOUT',
      'SHOP_ONLINE',
    ]).annotate({
      description: 'Required. The type of place action that can be performed using this link.',
    }),
  ),
  providerType: Schema.optionalKey(
    Schema.Literals(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P']).annotate({
      description: 'Output only. Specifies the provider type.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the place action link was last modified.',
      readOnly: true,
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
    }),
  ),
})
  .annotate({ description: 'Represents a place action link and its attributes.' })
  .annotate({ identifier: 'PlaceActionLink' })

export type PlaceActionLink = Schema.Schema.Type<typeof PlaceActionLinkSchema>

export const ListPlaceActionLinksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more place action links than the requested page size, then this field is populated with a token to fetch the next page of results.',
    }),
  ),
  placeActionLinks: Schema.optionalKey(
    Schema.Array(PlaceActionLinkSchema).annotate({
      description: 'The returned list of place action links.',
    }),
  ),
})
  .annotate({ description: 'Response message for PlaceActions.ListPlaceActionLinks.' })
  .annotate({ identifier: 'ListPlaceActionLinksResponse' })

export type ListPlaceActionLinksResponse = Schema.Schema.Type<
  typeof ListPlaceActionLinksResponseSchema
>

export const PlaceActionTypeMetadataSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized display name for the attribute, if available; otherwise, the English display name.',
    }),
  ),
  placeActionType: Schema.optionalKey(
    Schema.Literals([
      'PLACE_ACTION_TYPE_UNSPECIFIED',
      'APPOINTMENT',
      'ONLINE_APPOINTMENT',
      'DINING_RESERVATION',
      'FOOD_ORDERING',
      'FOOD_DELIVERY',
      'FOOD_TAKEOUT',
      'SHOP_ONLINE',
    ]).annotate({ description: 'The place action type.' }),
  ),
})
  .annotate({ description: 'Metadata for supported place action types.' })
  .annotate({ identifier: 'PlaceActionTypeMetadata' })

export type PlaceActionTypeMetadata = Schema.Schema.Type<typeof PlaceActionTypeMetadataSchema>

export const ListPlaceActionTypeMetadataResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of action types exceeded the requested page size, this field will be populated with a token to fetch the next page on a subsequent call to `placeActionTypeMetadata.list`. If there are no more results, this field will not be present in the response.',
    }),
  ),
  placeActionTypeMetadata: Schema.optionalKey(
    Schema.Array(PlaceActionTypeMetadataSchema).annotate({
      description: 'A collection of metadata for the available place action types.',
    }),
  ),
})
  .annotate({ description: 'Response message for PlaceActions.ListPlaceActionTypeMetadata.' })
  .annotate({ identifier: 'ListPlaceActionTypeMetadataResponse' })

export type ListPlaceActionTypeMetadataResponse = Schema.Schema.Type<
  typeof ListPlaceActionTypeMetadataResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
