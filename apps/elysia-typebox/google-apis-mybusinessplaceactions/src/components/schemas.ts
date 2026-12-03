import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const PlaceActionLinkSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the place action link was created.',
        readOnly: true,
      }),
    ),
    isEditable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether this link can be edited by the client.',
        readOnly: true,
      }),
    ),
    isPreferred: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
      }),
    ),
    placeActionType: t.Optional(
      t.UnionEnum(
        [
          'PLACE_ACTION_TYPE_UNSPECIFIED',
          'APPOINTMENT',
          'ONLINE_APPOINTMENT',
          'DINING_RESERVATION',
          'FOOD_ORDERING',
          'FOOD_DELIVERY',
          'FOOD_TAKEOUT',
          'SHOP_ONLINE',
        ],
        {
          description: 'Required. The type of place action that can be performed using this link.',
          default: undefined,
        },
      ),
    ),
    providerType: t.ReadonlyOptional(
      t.UnionEnum(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P'], {
        description: 'Output only. Specifies the provider type.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the place action link was last modified.',
        readOnly: true,
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
      }),
    ),
  },
  { description: 'Represents a place action link and its attributes.' },
)

export const ListPlaceActionLinksResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more place action links than the requested page size, then this field is populated with a token to fetch the next page of results.',
      }),
    ),
    placeActionLinks: t.Optional(
      t.Array(PlaceActionLinkSchema, { description: 'The returned list of place action links.' }),
    ),
  },
  { description: 'Response message for PlaceActions.ListPlaceActionLinks.' },
)

export const PlaceActionTypeMetadataSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      }),
    ),
    placeActionType: t.Optional(
      t.UnionEnum(
        [
          'PLACE_ACTION_TYPE_UNSPECIFIED',
          'APPOINTMENT',
          'ONLINE_APPOINTMENT',
          'DINING_RESERVATION',
          'FOOD_ORDERING',
          'FOOD_DELIVERY',
          'FOOD_TAKEOUT',
          'SHOP_ONLINE',
        ],
        { description: 'The place action type.', default: undefined },
      ),
    ),
  },
  { description: 'Metadata for supported place action types.' },
)

export const ListPlaceActionTypeMetadataResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of action types exceeded the requested page size, this field will be populated with a token to fetch the next page on a subsequent call to `placeActionTypeMetadata.list`. If there are no more results, this field will not be present in the response.',
      }),
    ),
    placeActionTypeMetadata: t.Optional(
      t.Array(PlaceActionTypeMetadataSchema, {
        description: 'A collection of metadata for the available place action types.',
      }),
    ),
  },
  { description: 'Response message for PlaceActions.ListPlaceActionTypeMetadata.' },
)
