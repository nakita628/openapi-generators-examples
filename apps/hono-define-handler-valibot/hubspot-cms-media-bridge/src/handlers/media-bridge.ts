import { Hono } from 'hono'
import {
  postMediaBridge202609EventsAttentionSpanHandler,
  postMediaBridge202609EventsMediaPlayedHandler,
  postMediaBridge202609EventsMediaPlayedPercentHandler,
  getMediaBridge202609AppIdPropertiesObjectTypeHandler,
  postMediaBridge202609AppIdPropertiesObjectTypeHandler,
  postMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveHandler,
  postMediaBridge202609AppIdPropertiesObjectTypeBatchCreateHandler,
  postMediaBridge202609AppIdPropertiesObjectTypeBatchReadHandler,
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsHandler,
  postMediaBridge202609AppIdPropertiesObjectTypeGroupsHandler,
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameHandler,
  deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameHandler,
  patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameHandler,
  getMediaBridge202609AppIdPropertiesObjectTypePropertyNameHandler,
  deleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameHandler,
  patchMediaBridge202609AppIdPropertiesObjectTypePropertyNameHandler,
  getMediaBridge202609AppIdSchemasHandler,
  getMediaBridge202609AppIdSchemasObjectTypeHandler,
  patchMediaBridge202609AppIdSchemasObjectTypeHandler,
  postMediaBridge202609AppIdSchemasObjectTypeAssociationsHandler,
  deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdHandler,
  putMediaBridge202609AppIdSettingsHandler,
  getMediaBridge202609AppIdSettingsEventVisibilityHandler,
  patchMediaBridge202609AppIdSettingsEventVisibilityHandler,
  postMediaBridge202609AppIdSettingsObjectDefinitionsHandler,
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeHandler,
  getMediaBridge202609AppIdSettingsOembedDomainsHandler,
  postMediaBridge202609AppIdSettingsOembedDomainsHandler,
  deleteMediaBridge202609AppIdSettingsOembedDomainsHandler,
  getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdHandler,
  patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdHandler,
  postMediaBridge202609AppIdSettingsRegisterHandler,
  postMediaBridge202609AppIdSettingsVideoAssociationDefinitionHandler,
} from '../routes'

export const mediaBridgeHandler = new Hono()
  .post(
    '/media-bridge/2026-09/events/attention-span',
    postMediaBridge202609EventsAttentionSpanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/events/media-played',
    postMediaBridge202609EventsMediaPlayedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/events/media-played-percent',
    postMediaBridge202609EventsMediaPlayedPercentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType',
    getMediaBridge202609AppIdPropertiesObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType',
    postMediaBridge202609AppIdPropertiesObjectTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/archive',
    postMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/create',
    postMediaBridge202609AppIdPropertiesObjectTypeBatchCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/read',
    postMediaBridge202609AppIdPropertiesObjectTypeBatchReadHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups',
    getMediaBridge202609AppIdPropertiesObjectTypeGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups',
    postMediaBridge202609AppIdPropertiesObjectTypeGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    getMediaBridge202609AppIdPropertiesObjectTypePropertyNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    deleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    patchMediaBridge202609AppIdPropertiesObjectTypePropertyNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/media-bridge/2026-09/:appId/schemas',
    getMediaBridge202609AppIdSchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media-bridge/2026-09/:appId/schemas/:objectType',
    getMediaBridge202609AppIdSchemasObjectTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/media-bridge/2026-09/:appId/schemas/:objectType',
    patchMediaBridge202609AppIdSchemasObjectTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/:appId/schemas/:objectType/associations',
    postMediaBridge202609AppIdSchemasObjectTypeAssociationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/media-bridge/2026-09/:appId/schemas/:objectType/associations/:associationId',
    deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/media-bridge/2026-09/:appId/settings',
    putMediaBridge202609AppIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/event-visibility',
    getMediaBridge202609AppIdSettingsEventVisibilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/media-bridge/2026-09/:appId/settings/event-visibility',
    patchMediaBridge202609AppIdSettingsEventVisibilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/object-definitions',
    postMediaBridge202609AppIdSettingsObjectDefinitionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/object-definitions/:mediaType',
    getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    getMediaBridge202609AppIdSettingsOembedDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    postMediaBridge202609AppIdSettingsOembedDomainsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    deleteMediaBridge202609AppIdSettingsOembedDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/oembed-domains/:oEmbedDomainId',
    getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/media-bridge/2026-09/:appId/settings/oembed-domains/:oEmbedDomainId',
    patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/register',
    postMediaBridge202609AppIdSettingsRegisterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/video-association-definition',
    postMediaBridge202609AppIdSettingsVideoAssociationDefinitionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
