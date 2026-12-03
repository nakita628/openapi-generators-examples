import { Hono } from 'hono'
import {
  getFoldersFolderIdHandler,
  putFoldersFolderIdHandler,
  postFoldersFolderIdHandler,
  deleteFoldersFolderIdHandler,
  getFoldersFolderIdAppItemAssociationsHandler,
  getFoldersFolderIdItemsHandler,
  postFoldersHandler,
  postFoldersFolderIdCopyHandler,
  getFoldersFolderIdCollaborationsHandler,
  getFoldersFolderIdTrashHandler,
  deleteFoldersFolderIdTrashHandler,
  getFoldersFolderIdMetadataHandler,
  getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler,
  getFoldersFolderIdMetadataScopeTemplateKeyHandler,
  putFoldersFolderIdMetadataScopeTemplateKeyHandler,
  postFoldersFolderIdMetadataScopeTemplateKeyHandler,
  deleteFoldersFolderIdMetadataScopeTemplateKeyHandler,
  getFoldersTrashItemsHandler,
  getFoldersFolderIdWatermarkHandler,
  putFoldersFolderIdWatermarkHandler,
  deleteFoldersFolderIdWatermarkHandler,
  getFoldersFolderIdGetSharedLinkHandler,
  putFoldersFolderIdAddSharedLinkHandler,
  putFoldersFolderIdUpdateSharedLinkHandler,
  putFoldersFolderIdRemoveSharedLinkHandler,
} from '../routes'

export const foldersHandler = new Hono()
  .get(
    '/folders/:folder_id',
    getFoldersFolderIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:folder_id',
    putFoldersFolderIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders/:folder_id',
    postFoldersFolderIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:folder_id',
    deleteFoldersFolderIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id/app_item_associations',
    getFoldersFolderIdAppItemAssociationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id/items',
    getFoldersFolderIdItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders',
    postFoldersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders/:folder_id/copy',
    postFoldersFolderIdCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id/collaborations',
    getFoldersFolderIdCollaborationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id/trash',
    getFoldersFolderIdTrashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:folder_id/trash',
    deleteFoldersFolderIdTrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id/metadata',
    getFoldersFolderIdMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/folders/:folder_id/metadata/:scope/:template_key',
    getFoldersFolderIdMetadataScopeTemplateKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:folder_id/metadata/:scope/:template_key',
    putFoldersFolderIdMetadataScopeTemplateKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders/:folder_id/metadata/:scope/:template_key',
    postFoldersFolderIdMetadataScopeTemplateKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:folder_id/metadata/:scope/:template_key',
    deleteFoldersFolderIdMetadataScopeTemplateKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/trash/items',
    getFoldersTrashItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id/watermark',
    getFoldersFolderIdWatermarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:folder_id/watermark',
    putFoldersFolderIdWatermarkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:folder_id/watermark',
    deleteFoldersFolderIdWatermarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folders/:folder_id#get_shared_link',
    getFoldersFolderIdGetSharedLinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:folder_id#add_shared_link',
    putFoldersFolderIdAddSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:folder_id#update_shared_link',
    putFoldersFolderIdUpdateSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folders/:folder_id#remove_shared_link',
    putFoldersFolderIdRemoveSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
