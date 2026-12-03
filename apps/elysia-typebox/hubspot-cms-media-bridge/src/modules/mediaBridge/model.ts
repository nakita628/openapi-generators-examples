import { t, type UnwrapSchema } from 'elysia'

export const MediaBridgeModel = {
  getMediaBridge202609AppIdPropertiesObjectTypeParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  getMediaBridge202609AppIdPropertiesObjectTypeQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    properties: t.Optional(t.String({ example: null })),
  }),
  postMediaBridge202609AppIdPropertiesObjectTypeParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchCreateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchReadParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  postMediaBridge202609AppIdPropertiesObjectTypeGroupsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    groupName: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    groupName: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    groupName: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  getMediaBridge202609AppIdPropertiesObjectTypePropertyNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
    propertyName: t.String({ example: null }),
  }),
  getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    properties: t.Optional(t.String({ example: null })),
  }),
  deleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
    propertyName: t.String({ example: null }),
  }),
  patchMediaBridge202609AppIdPropertiesObjectTypePropertyNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
    propertyName: t.String({ example: null }),
  }),
  getMediaBridge202609AppIdSchemasParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getMediaBridge202609AppIdSchemasQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  getMediaBridge202609AppIdSchemasObjectTypeParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  patchMediaBridge202609AppIdSchemasObjectTypeParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  postMediaBridge202609AppIdSchemasObjectTypeAssociationsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    objectType: t.String({ example: null }),
  }),
  deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    associationId: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  putMediaBridge202609AppIdSettingsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getMediaBridge202609AppIdSettingsEventVisibilityParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  patchMediaBridge202609AppIdSettingsEventVisibilityParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postMediaBridge202609AppIdSettingsObjectDefinitionsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    mediaType: t.UnionEnum(['AUDIO', 'DOCUMENT', 'IMAGE', 'OTHER', 'VIDEO'], {
      example: null,
      default: undefined,
    }),
  }),
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQuery: t.Object({
    includeFullDefinition: t.Optional(t.Boolean({ example: null })),
  }),
  getMediaBridge202609AppIdSettingsOembedDomainsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getMediaBridge202609AppIdSettingsOembedDomainsQuery: t.Object({
    domainPortalId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: -1,
      }),
    ),
  }),
  postMediaBridge202609AppIdSettingsOembedDomainsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  deleteMediaBridge202609AppIdSettingsOembedDomainsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  deleteMediaBridge202609AppIdSettingsOembedDomainsQuery: t.Object({
    domainPortalId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: -1,
      }),
    ),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
  }),
  getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    oEmbedDomainId: t.String({ example: null }),
  }),
  patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    oEmbedDomainId: t.String({ example: null }),
  }),
  postMediaBridge202609AppIdSettingsRegisterParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postMediaBridge202609AppIdSettingsVideoAssociationDefinitionMediaBridgeV1AppIdSettingsVideoAssociationDefinitionParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
    }),
} as const

export type MediaBridgeModel = {
  [k in keyof typeof MediaBridgeModel]: UnwrapSchema<(typeof MediaBridgeModel)[k]>
}
