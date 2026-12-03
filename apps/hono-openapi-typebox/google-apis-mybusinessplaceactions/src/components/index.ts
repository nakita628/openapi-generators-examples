import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const PlaceActionLinkSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the place action link was created.',
        readOnly: true,
      }),
    ),
    isEditable: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether this link can be edited by the client.',
        readOnly: true,
      }),
    ),
    isPreferred: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
      }),
    ),
    placeActionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLACE_ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('APPOINTMENT'),
          Type.Literal('ONLINE_APPOINTMENT'),
          Type.Literal('DINING_RESERVATION'),
          Type.Literal('FOOD_ORDERING'),
          Type.Literal('FOOD_DELIVERY'),
          Type.Literal('FOOD_TAKEOUT'),
          Type.Literal('SHOP_ONLINE'),
        ],
        {
          description: 'Required. The type of place action that can be performed using this link.',
        },
      ),
    ),
    providerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROVIDER_TYPE_UNSPECIFIED'),
          Type.Literal('MERCHANT'),
          Type.Literal('AGGREGATOR_3P'),
        ],
        { description: 'Output only. Specifies the provider type.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the place action link was last modified.',
        readOnly: true,
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
      }),
    ),
  },
  { ref: 'PlaceActionLink', description: 'Represents a place action link and its attributes.' },
)

export type PlaceActionLink = Static<typeof PlaceActionLinkSchema>

export const ListPlaceActionLinksResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more place action links than the requested page size, then this field is populated with a token to fetch the next page of results.',
      }),
    ),
    placeActionLinks: Type.Optional(
      Type.Array(PlaceActionLinkSchema, {
        description: 'The returned list of place action links.',
      }),
    ),
  },
  {
    ref: 'ListPlaceActionLinksResponse',
    description: 'Response message for PlaceActions.ListPlaceActionLinks.',
  },
)

export type ListPlaceActionLinksResponse = Static<typeof ListPlaceActionLinksResponseSchema>

export const PlaceActionTypeMetadataSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      }),
    ),
    placeActionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLACE_ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('APPOINTMENT'),
          Type.Literal('ONLINE_APPOINTMENT'),
          Type.Literal('DINING_RESERVATION'),
          Type.Literal('FOOD_ORDERING'),
          Type.Literal('FOOD_DELIVERY'),
          Type.Literal('FOOD_TAKEOUT'),
          Type.Literal('SHOP_ONLINE'),
        ],
        { description: 'The place action type.' },
      ),
    ),
  },
  { ref: 'PlaceActionTypeMetadata', description: 'Metadata for supported place action types.' },
)

export type PlaceActionTypeMetadata = Static<typeof PlaceActionTypeMetadataSchema>

export const ListPlaceActionTypeMetadataResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of action types exceeded the requested page size, this field will be populated with a token to fetch the next page on a subsequent call to `placeActionTypeMetadata.list`. If there are no more results, this field will not be present in the response.',
      }),
    ),
    placeActionTypeMetadata: Type.Optional(
      Type.Array(PlaceActionTypeMetadataSchema, {
        description: 'A collection of metadata for the available place action types.',
      }),
    ),
  },
  {
    ref: 'ListPlaceActionTypeMetadataResponse',
    description: 'Response message for PlaceActions.ListPlaceActionTypeMetadata.',
  },
)

export type ListPlaceActionTypeMetadataResponse = Static<
  typeof ListPlaceActionTypeMetadataResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
