import { Hono } from 'hono'
import {
  getWikiRestApiAuditHandler,
  postWikiRestApiAuditHandler,
  getWikiRestApiAuditExportHandler,
  getWikiRestApiAuditRetentionHandler,
  putWikiRestApiAuditRetentionHandler,
  getWikiRestApiAuditSinceHandler,
  postWikiRestApiContentArchiveHandler,
  putWikiRestApiContentBlueprintInstanceDraftIdHandler,
  postWikiRestApiContentBlueprintInstanceDraftIdHandler,
  getWikiRestApiContentSearchHandler,
  deleteWikiRestApiContentIdPageTreeHandler,
  putWikiRestApiContentPageIdMovePositionTargetIdHandler,
  putWikiRestApiContentIdChildAttachmentHandler,
  postWikiRestApiContentIdChildAttachmentHandler,
  putWikiRestApiContentIdChildAttachmentAttachmentIdHandler,
  postWikiRestApiContentIdChildAttachmentAttachmentIdDataHandler,
  getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadHandler,
  getWikiRestApiContentIdDescendantHandler,
  getWikiRestApiContentIdDescendantTypeHandler,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdHandler,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToHandler,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToHandler,
  postWikiRestApiContentIdLabelHandler,
  deleteWikiRestApiContentIdLabelHandler,
  deleteWikiRestApiContentIdLabelLabelHandler,
  getWikiRestApiContentIdNotificationChildCreatedHandler,
  getWikiRestApiContentIdNotificationCreatedHandler,
  postWikiRestApiContentIdPagehierarchyCopyHandler,
  postWikiRestApiContentIdCopyHandler,
  postWikiRestApiContentIdPermissionCheckHandler,
  getWikiRestApiContentIdRestrictionHandler,
  putWikiRestApiContentIdRestrictionHandler,
  postWikiRestApiContentIdRestrictionHandler,
  deleteWikiRestApiContentIdRestrictionHandler,
  getWikiRestApiContentIdRestrictionByOperationHandler,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyHandler,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler,
  putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler,
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler,
  putWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler,
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler,
  getWikiRestApiContentIdStateHandler,
  putWikiRestApiContentIdStateHandler,
  deleteWikiRestApiContentIdStateHandler,
  getWikiRestApiContentIdStateAvailableHandler,
  postWikiRestApiContentIdVersionHandler,
  deleteWikiRestApiContentIdVersionVersionNumberHandler,
  getWikiRestApiContentStatesHandler,
  postWikiRestApiContentbodyConvertAsyncToHandler,
  getWikiRestApiContentbodyConvertAsyncIdHandler,
  getWikiRestApiContentbodyConvertAsyncBulkTasksHandler,
  postWikiRestApiContentbodyConvertAsyncBulkTasksHandler,
  getWikiRestApiLabelHandler,
  getWikiRestApiGroupHandler,
  postWikiRestApiGroupHandler,
  getWikiRestApiGroupByIdHandler,
  deleteWikiRestApiGroupByIdHandler,
  getWikiRestApiGroupPickerHandler,
  getWikiRestApiGroupGroupIdMembersByGroupIdHandler,
  postWikiRestApiGroupUserByGroupIdHandler,
  deleteWikiRestApiGroupUserByGroupIdHandler,
  getWikiRestApiLongtaskHandler,
  getWikiRestApiLongtaskIdHandler,
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeHandler,
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler,
  putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler,
  deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler,
  getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeHandler,
  getWikiRestApiSearchHandler,
  getWikiRestApiSearchUserHandler,
  getWikiRestApiSettingsLookandfeelHandler,
  putWikiRestApiSettingsLookandfeelHandler,
  postWikiRestApiSettingsLookandfeelCustomHandler,
  deleteWikiRestApiSettingsLookandfeelCustomHandler,
  getWikiRestApiSettingsSystemInfoHandler,
  getWikiRestApiSettingsThemeHandler,
  getWikiRestApiSettingsThemeSelectedHandler,
  getWikiRestApiSettingsThemeThemeKeyHandler,
  postWikiRestApiSpaceHandler,
  postWikiRestApiSpacePrivateHandler,
  putWikiRestApiSpaceSpaceKeyHandler,
  deleteWikiRestApiSpaceSpaceKeyHandler,
  postWikiRestApiSpaceSpaceKeyPermissionHandler,
  postWikiRestApiSpaceSpaceKeyPermissionCustomContentHandler,
  deleteWikiRestApiSpaceSpaceKeyPermissionIdHandler,
  getWikiRestApiSpaceSpaceKeySettingsHandler,
  putWikiRestApiSpaceSpaceKeySettingsHandler,
  getWikiRestApiSpaceSpaceKeyStateHandler,
  getWikiRestApiSpaceSpaceKeyStateSettingsHandler,
  getWikiRestApiSpaceSpaceKeyStateContentHandler,
  getWikiRestApiSpaceSpaceKeyThemeHandler,
  putWikiRestApiSpaceSpaceKeyThemeHandler,
  deleteWikiRestApiSpaceSpaceKeyThemeHandler,
  getWikiRestApiSpaceSpaceKeyWatchHandler,
  getWikiRestApiSpaceSpaceKeyLabelHandler,
  postWikiRestApiSpaceSpaceKeyLabelHandler,
  deleteWikiRestApiSpaceSpaceKeyLabelHandler,
  putWikiRestApiTemplateHandler,
  postWikiRestApiTemplateHandler,
  getWikiRestApiTemplateBlueprintHandler,
  getWikiRestApiTemplatePageHandler,
  getWikiRestApiTemplateContentTemplateIdHandler,
  deleteWikiRestApiTemplateContentTemplateIdHandler,
  getWikiRestApiUserHandler,
  getWikiRestApiUserAnonymousHandler,
  getWikiRestApiUserCurrentHandler,
  getWikiRestApiUserMemberofHandler,
  getWikiRestApiUserBulkHandler,
  getWikiRestApiUserWatchContentContentIdHandler,
  postWikiRestApiUserWatchContentContentIdHandler,
  deleteWikiRestApiUserWatchContentContentIdHandler,
  getWikiRestApiUserWatchLabelLabelNameHandler,
  postWikiRestApiUserWatchLabelLabelNameHandler,
  deleteWikiRestApiUserWatchLabelLabelNameHandler,
  getWikiRestApiUserWatchSpaceSpaceKeyHandler,
  postWikiRestApiUserWatchSpaceSpaceKeyHandler,
  deleteWikiRestApiUserWatchSpaceSpaceKeyHandler,
  getWikiRestApiUserEmailHandler,
  getWikiRestApiUserEmailBulkHandler,
  getWikiRestAtlassianConnect1AppModuleDynamicHandler,
  postWikiRestAtlassianConnect1AppModuleDynamicHandler,
  deleteWikiRestAtlassianConnect1AppModuleDynamicHandler,
  getWikiRestApiAnalyticsContentContentIdViewsHandler,
  getWikiRestApiAnalyticsContentContentIdViewersHandler,
  getWikiRestApiUserUserIdPropertyHandler,
  getWikiRestApiUserUserIdPropertyKeyHandler,
  putWikiRestApiUserUserIdPropertyKeyHandler,
  postWikiRestApiUserUserIdPropertyKeyHandler,
  deleteWikiRestApiUserUserIdPropertyKeyHandler,
} from '../routes'

export const wikiHandler = new Hono()
  .get(
    '/wiki/rest/api/audit',
    getWikiRestApiAuditHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/audit',
    postWikiRestApiAuditHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/audit/export',
    getWikiRestApiAuditExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/audit/retention',
    getWikiRestApiAuditRetentionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/audit/retention',
    putWikiRestApiAuditRetentionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/audit/since',
    getWikiRestApiAuditSinceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/archive',
    postWikiRestApiContentArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    putWikiRestApiContentBlueprintInstanceDraftIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    postWikiRestApiContentBlueprintInstanceDraftIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/search',
    getWikiRestApiContentSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/content/:id/pageTree',
    deleteWikiRestApiContentIdPageTreeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/content/:pageId/move/:position/:targetId',
    putWikiRestApiContentPageIdMovePositionTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment',
    putWikiRestApiContentIdChildAttachmentHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment',
    postWikiRestApiContentIdChildAttachmentHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId',
    putWikiRestApiContentIdChildAttachmentAttachmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/data',
    postWikiRestApiContentIdChildAttachmentAttachmentIdDataHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/download',
    getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/content/:id/descendant',
    getWikiRestApiContentIdDescendantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/descendant/:type',
    getWikiRestApiContentIdDescendantTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId',
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/:to',
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/async/:to',
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/wiki/rest/api/content/:id/label',
    postWikiRestApiContentIdLabelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/content/:id/label',
    deleteWikiRestApiContentIdLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/content/:id/label/:label',
    deleteWikiRestApiContentIdLabelLabelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/notification/child-created',
    getWikiRestApiContentIdNotificationChildCreatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/notification/created',
    getWikiRestApiContentIdNotificationCreatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/:id/pagehierarchy/copy',
    postWikiRestApiContentIdPagehierarchyCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/:id/copy',
    postWikiRestApiContentIdCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/:id/permission/check',
    postWikiRestApiContentIdPermissionCheckHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/restriction',
    getWikiRestApiContentIdRestrictionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/content/:id/restriction',
    putWikiRestApiContentIdRestrictionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/:id/restriction',
    postWikiRestApiContentIdRestrictionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction',
    deleteWikiRestApiContentIdRestrictionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation',
    getWikiRestApiContentIdRestrictionByOperationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey',
    getWikiRestApiContentIdRestrictionByOperationOperationKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    getWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    putWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/content/:id/state',
    getWikiRestApiContentIdStateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/content/:id/state',
    putWikiRestApiContentIdStateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/content/:id/state',
    deleteWikiRestApiContentIdStateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content/:id/state/available',
    getWikiRestApiContentIdStateAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/content/:id/version',
    postWikiRestApiContentIdVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/content/:id/version/:versionNumber',
    deleteWikiRestApiContentIdVersionVersionNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/content-states',
    getWikiRestApiContentStatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/contentbody/convert/async/:to',
    postWikiRestApiContentbodyConvertAsyncToHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/:id',
    getWikiRestApiContentbodyConvertAsyncIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    getWikiRestApiContentbodyConvertAsyncBulkTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    postWikiRestApiContentbodyConvertAsyncBulkTasksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/label',
    getWikiRestApiLabelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/group',
    getWikiRestApiGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/group',
    postWikiRestApiGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/group/by-id',
    getWikiRestApiGroupByIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/group/by-id',
    deleteWikiRestApiGroupByIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/group/picker',
    getWikiRestApiGroupPickerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/group/:groupId/membersByGroupId',
    getWikiRestApiGroupGroupIdMembersByGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/group/userByGroupId',
    postWikiRestApiGroupUserByGroupIdHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/group/userByGroupId',
    deleteWikiRestApiGroupUserByGroupIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/longtask',
    getWikiRestApiLongtaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/longtask/:id',
    getWikiRestApiLongtaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType',
    getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType',
    getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wiki/rest/api/search',
    getWikiRestApiSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/search/user',
    getWikiRestApiSearchUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/settings/lookandfeel',
    getWikiRestApiSettingsLookandfeelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/settings/lookandfeel',
    putWikiRestApiSettingsLookandfeelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/settings/lookandfeel/custom',
    postWikiRestApiSettingsLookandfeelCustomHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/settings/lookandfeel/custom',
    deleteWikiRestApiSettingsLookandfeelCustomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/settings/systemInfo',
    getWikiRestApiSettingsSystemInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/settings/theme',
    getWikiRestApiSettingsThemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/settings/theme/selected',
    getWikiRestApiSettingsThemeSelectedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/settings/theme/:themeKey',
    getWikiRestApiSettingsThemeThemeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/space',
    postWikiRestApiSpaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/space/_private',
    postWikiRestApiSpacePrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/space/:spaceKey',
    putWikiRestApiSpaceSpaceKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey',
    deleteWikiRestApiSpaceSpaceKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission',
    postWikiRestApiSpaceSpaceKeyPermissionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission/custom-content',
    postWikiRestApiSpaceSpaceKeyPermissionCustomContentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/permission/:id',
    deleteWikiRestApiSpaceSpaceKeyPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/settings',
    getWikiRestApiSpaceSpaceKeySettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/settings',
    putWikiRestApiSpaceSpaceKeySettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state',
    getWikiRestApiSpaceSpaceKeyStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/settings',
    getWikiRestApiSpaceSpaceKeyStateSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/content',
    getWikiRestApiSpaceSpaceKeyStateContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/theme',
    getWikiRestApiSpaceSpaceKeyThemeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/theme',
    putWikiRestApiSpaceSpaceKeyThemeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/theme',
    deleteWikiRestApiSpaceSpaceKeyThemeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/watch',
    getWikiRestApiSpaceSpaceKeyWatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/label',
    getWikiRestApiSpaceSpaceKeyLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/label',
    postWikiRestApiSpaceSpaceKeyLabelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/label',
    deleteWikiRestApiSpaceSpaceKeyLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/template',
    putWikiRestApiTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/template',
    postWikiRestApiTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/template/blueprint',
    getWikiRestApiTemplateBlueprintHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/template/page',
    getWikiRestApiTemplatePageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/template/:contentTemplateId',
    getWikiRestApiTemplateContentTemplateIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/template/:contentTemplateId',
    deleteWikiRestApiTemplateContentTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user',
    getWikiRestApiUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/anonymous',
    getWikiRestApiUserAnonymousHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/current',
    getWikiRestApiUserCurrentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/memberof',
    getWikiRestApiUserMemberofHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/bulk',
    getWikiRestApiUserBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/watch/content/:contentId',
    getWikiRestApiUserWatchContentContentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/user/watch/content/:contentId',
    postWikiRestApiUserWatchContentContentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/user/watch/content/:contentId',
    deleteWikiRestApiUserWatchContentContentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/watch/label/:labelName',
    getWikiRestApiUserWatchLabelLabelNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/user/watch/label/:labelName',
    postWikiRestApiUserWatchLabelLabelNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/user/watch/label/:labelName',
    deleteWikiRestApiUserWatchLabelLabelNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    getWikiRestApiUserWatchSpaceSpaceKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    postWikiRestApiUserWatchSpaceSpaceKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    deleteWikiRestApiUserWatchSpaceSpaceKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/email',
    getWikiRestApiUserEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/email/bulk',
    getWikiRestApiUserEmailBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    getWikiRestAtlassianConnect1AppModuleDynamicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    postWikiRestAtlassianConnect1AppModuleDynamicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    deleteWikiRestAtlassianConnect1AppModuleDynamicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/views',
    getWikiRestApiAnalyticsContentContentIdViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/viewers',
    getWikiRestApiAnalyticsContentContentIdViewersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/:userId/property',
    getWikiRestApiUserUserIdPropertyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wiki/rest/api/user/:userId/property/:key',
    getWikiRestApiUserUserIdPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wiki/rest/api/user/:userId/property/:key',
    putWikiRestApiUserUserIdPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wiki/rest/api/user/:userId/property/:key',
    postWikiRestApiUserUserIdPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wiki/rest/api/user/:userId/property/:key',
    deleteWikiRestApiUserUserIdPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
