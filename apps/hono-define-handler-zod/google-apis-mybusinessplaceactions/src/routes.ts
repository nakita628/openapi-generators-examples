import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const PlaceActionLinkSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the place action link was created.',
        readOnly: true,
      })
      .exactOptional(),
    isEditable: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether this link can be edited by the client.',
        readOnly: true,
      })
      .exactOptional(),
    isPreferred: z
      .boolean()
      .meta({
        description:
          'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
      })
      .exactOptional(),
    placeActionType: z
      .enum([
        'PLACE_ACTION_TYPE_UNSPECIFIED',
        'APPOINTMENT',
        'ONLINE_APPOINTMENT',
        'DINING_RESERVATION',
        'FOOD_ORDERING',
        'FOOD_DELIVERY',
        'FOOD_TAKEOUT',
        'SHOP_ONLINE',
      ])
      .meta({
        description: 'Required. The type of place action that can be performed using this link.',
      })
      .exactOptional(),
    providerType: z
      .enum(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P'])
      .meta({ description: 'Output only. Specifies the provider type.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the place action link was last modified.',
        readOnly: true,
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a place action link and its attributes.' })

export type PlaceActionLink = z.infer<typeof PlaceActionLinkSchema>

export const ListPlaceActionLinksResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more place action links than the requested page size, then this field is populated with a token to fetch the next page of results.',
      })
      .exactOptional(),
    placeActionLinks: z
      .array(PlaceActionLinkSchema)
      .meta({ description: 'The returned list of place action links.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PlaceActions.ListPlaceActionLinks.' })

export type ListPlaceActionLinksResponse = z.infer<typeof ListPlaceActionLinksResponseSchema>

export const PlaceActionTypeMetadataSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      })
      .exactOptional(),
    placeActionType: z
      .enum([
        'PLACE_ACTION_TYPE_UNSPECIFIED',
        'APPOINTMENT',
        'ONLINE_APPOINTMENT',
        'DINING_RESERVATION',
        'FOOD_ORDERING',
        'FOOD_DELIVERY',
        'FOOD_TAKEOUT',
        'SHOP_ONLINE',
      ])
      .meta({ description: 'The place action type.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for supported place action types.' })

export type PlaceActionTypeMetadata = z.infer<typeof PlaceActionTypeMetadataSchema>

export const ListPlaceActionTypeMetadataResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of action types exceeded the requested page size, this field will be populated with a token to fetch the next page on a subsequent call to `placeActionTypeMetadata.list`. If there are no more results, this field will not be present in the response.',
      })
      .exactOptional(),
    placeActionTypeMetadata: z
      .array(PlaceActionTypeMetadataSchema)
      .meta({ description: 'A collection of metadata for the available place action types.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PlaceActions.ListPlaceActionTypeMetadata.' })

export type ListPlaceActionTypeMetadataResponse = z.infer<
  typeof ListPlaceActionTypeMetadataResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1PlaceActionTypeMetadataHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPlaceActionTypeMetadataResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlaceActionLinkSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: PlaceActionLinkSchema,
  response: PlaceActionLinkSchema,
})

export const getV1ParentPlaceActionLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPlaceActionLinksResponseSchema,
})

export const postV1ParentPlaceActionLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PlaceActionLinkSchema,
  response: PlaceActionLinkSchema,
})
