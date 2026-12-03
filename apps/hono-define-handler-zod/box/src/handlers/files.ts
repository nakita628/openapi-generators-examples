import { Hono } from 'hono'
import {
  getFilesFileIdHandler,
  putFilesFileIdHandler,
  postFilesFileIdHandler,
  deleteFilesFileIdHandler,
  getFilesFileIdAppItemAssociationsHandler,
  getFilesFileIdContentHandler,
  postFilesFileIdContentHandler,
  postFilesContentHandler,
  optionsFilesContentHandler,
  postFilesUploadSessionsHandler,
  postFilesFileIdUploadSessionsHandler,
  getFilesUploadSessionsUploadSessionIdHandler,
  putFilesUploadSessionsUploadSessionIdHandler,
  deleteFilesUploadSessionsUploadSessionIdHandler,
  getFilesUploadSessionsUploadSessionIdPartsHandler,
  postFilesUploadSessionsUploadSessionIdPlanHandler,
  postFilesUploadSessionsUploadSessionIdCommitHandler,
  postFilesFileIdCopyHandler,
  getFilesFileIdThumbnailExtensionHandler,
  getFilesFileIdCollaborationsHandler,
  getFilesFileIdCommentsHandler,
  getFilesFileIdTasksHandler,
  getFilesFileIdTrashHandler,
  deleteFilesFileIdTrashHandler,
  getFilesFileIdVersionsHandler,
  getFilesFileIdVersionsFileVersionIdHandler,
  putFilesFileIdVersionsFileVersionIdHandler,
  deleteFilesFileIdVersionsFileVersionIdHandler,
  postFilesFileIdVersionsCurrentHandler,
  getFilesFileIdMetadataHandler,
  getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  getFilesFileIdMetadataScopeTemplateKeyHandler,
  putFilesFileIdMetadataScopeTemplateKeyHandler,
  postFilesFileIdMetadataScopeTemplateKeyHandler,
  deleteFilesFileIdMetadataScopeTemplateKeyHandler,
  getFilesFileIdMetadataGlobalBoxSkillsCardsHandler,
  putFilesFileIdMetadataGlobalBoxSkillsCardsHandler,
  postFilesFileIdMetadataGlobalBoxSkillsCardsHandler,
  deleteFilesFileIdMetadataGlobalBoxSkillsCardsHandler,
  getFilesFileIdWatermarkHandler,
  putFilesFileIdWatermarkHandler,
  deleteFilesFileIdWatermarkHandler,
  getFilesFileIdGetSharedLinkHandler,
  putFilesFileIdAddSharedLinkHandler,
  putFilesFileIdUpdateSharedLinkHandler,
  putFilesFileIdRemoveSharedLinkHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files/:file_id',
    getFilesFileIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id',
    putFilesFileIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:file_id',
    postFilesFileIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:file_id',
    deleteFilesFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/app_item_associations',
    getFilesFileIdAppItemAssociationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/content',
    getFilesFileIdContentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:file_id/content',
    postFilesFileIdContentHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/content',
    postFilesContentHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/files/content',
    optionsFilesContentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/upload_sessions',
    postFilesUploadSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:file_id/upload_sessions',
    postFilesFileIdUploadSessionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/upload_sessions/:upload_session_id',
    getFilesUploadSessionsUploadSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/upload_sessions/:upload_session_id',
    putFilesUploadSessionsUploadSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/upload_sessions/:upload_session_id',
    deleteFilesUploadSessionsUploadSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/upload_sessions/:upload_session_id/parts',
    getFilesUploadSessionsUploadSessionIdPartsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/upload_sessions/:upload_session_id/plan',
    postFilesUploadSessionsUploadSessionIdPlanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/upload_sessions/:upload_session_id/commit',
    postFilesUploadSessionsUploadSessionIdCommitHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:file_id/copy',
    postFilesFileIdCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/thumbnail.:extension',
    getFilesFileIdThumbnailExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/collaborations',
    getFilesFileIdCollaborationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/comments',
    getFilesFileIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/tasks',
    getFilesFileIdTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/trash',
    getFilesFileIdTrashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:file_id/trash',
    deleteFilesFileIdTrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/versions',
    getFilesFileIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/versions/:file_version_id',
    getFilesFileIdVersionsFileVersionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id/versions/:file_version_id',
    putFilesFileIdVersionsFileVersionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:file_id/versions/:file_version_id',
    deleteFilesFileIdVersionsFileVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:file_id/versions/current',
    postFilesFileIdVersionsCurrentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/metadata',
    getFilesFileIdMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/files/:file_id/metadata/:scope/:template_key',
    getFilesFileIdMetadataScopeTemplateKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id/metadata/:scope/:template_key',
    putFilesFileIdMetadataScopeTemplateKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:file_id/metadata/:scope/:template_key',
    postFilesFileIdMetadataScopeTemplateKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:file_id/metadata/:scope/:template_key',
    deleteFilesFileIdMetadataScopeTemplateKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/metadata/global/boxSkillsCards',
    getFilesFileIdMetadataGlobalBoxSkillsCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id/metadata/global/boxSkillsCards',
    putFilesFileIdMetadataGlobalBoxSkillsCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:file_id/metadata/global/boxSkillsCards',
    postFilesFileIdMetadataGlobalBoxSkillsCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:file_id/metadata/global/boxSkillsCards',
    deleteFilesFileIdMetadataGlobalBoxSkillsCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/watermark',
    getFilesFileIdWatermarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id/watermark',
    putFilesFileIdWatermarkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:file_id/watermark',
    deleteFilesFileIdWatermarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id#get_shared_link',
    getFilesFileIdGetSharedLinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id#add_shared_link',
    putFilesFileIdAddSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id#update_shared_link',
    putFilesFileIdUpdateSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:file_id#remove_shared_link',
    putFilesFileIdRemoveSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
