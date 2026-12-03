import { Hono } from 'hono'
import {
  getApiAdminAclGetGrantsPhpHandler,
  postApiAdminAclSaveGrantsPhpHandler,
  postApiAdminAddUserPhpHandler,
  postApiAdminChangeUserPasswordPhpHandler,
  postApiAdminClamavTestPhpHandler,
  postApiAdminDiskUsageDeleteSnapshotPhpHandler,
  getApiAdminDiskUsageSummaryPhpHandler,
  postApiAdminDiskUsageTriggerScanPhpHandler,
  postApiAdminDownloadProBundlePhpHandler,
  getApiAdminGetConfigPhpHandler,
  getApiAdminGetUsersPhpHandler,
  postApiAdminInstallProBundlePhpHandler,
  getApiAdminOidcDebugInfoPhpHandler,
  postApiAdminOidcTestPhpHandler,
  getApiAdminReadMetadataPhpHandler,
  deleteApiAdminRemoveUserPhpHandler,
  postApiAdminResumableCleanupPhpHandler,
  postApiAdminSetEncryptionKeyPhpHandler,
  postApiAdminSetLicensePhpHandler,
  putApiAdminUpdateConfigPhpHandler,
  putApiAdminUpdateUserPermissionsPhpHandler,
  getApiAdminVirusLogPhpHandler,
  postApiAuthAuthPhpHandler,
  getApiAuthCheckAuthPhpHandler,
  getApiAuthLoginBasicPhpHandler,
  postApiAuthLogoutPhpHandler,
  getApiAuthTokenPhpHandler,
  postApiFileCopyFilesPhpHandler,
  postApiFileCreateFilePhpHandler,
  postApiFileCreateShareLinkPhpHandler,
  postApiFileDeleteFilesPhpHandler,
  postApiFileDeleteShareLinkPhpHandler,
  postApiFileDeleteTrashFilesPhpHandler,
  getApiFileDownloadPhpHandler,
  postApiFileDownloadZipPhpHandler,
  getApiFileDownloadZipFilePhpHandler,
  postApiFileExtractZipPhpHandler,
  getApiFileGetFileListPhpHandler,
  getApiFileGetFileTagPhpHandler,
  getApiFileGetShareLinksPhpHandler,
  getApiFileGetTrashItemsPhpHandler,
  postApiFileMoveFilesPhpHandler,
  putApiFileRenameFilePhpHandler,
  postApiFileRestoreFilesPhpHandler,
  putApiFileSaveFilePhpHandler,
  postApiFileSaveFileTagPhpHandler,
  getApiFileSharePhpHandler,
  getApiFileSnippetPhpHandler,
  getApiFileThumbnailPhpHandler,
  getApiFileZipStatusPhpHandler,
  getApiFolderCapabilitiesPhpHandler,
  postApiFolderCreateFolderPhpHandler,
  postApiFolderCreateShareFolderLinkPhpHandler,
  postApiFolderDeleteFolderPhpHandler,
  postApiFolderDeleteShareFolderLinkPhpHandler,
  getApiFolderDownloadSharedFilePhpHandler,
  getApiFolderDownloadSharedFolderPhpHandler,
  postApiFolderEncryptionJobStartPhpHandler,
  getApiFolderEncryptionJobStatusPhpHandler,
  postApiFolderEncryptionJobTickPhpHandler,
  getApiFolderEncryptionPlanPhpHandler,
  getApiFolderGetFolderColorsPhpHandler,
  getApiFolderGetFolderEncryptionPhpHandler,
  getApiFolderGetFolderListPhpHandler,
  getApiFolderGetShareFolderLinksPhpHandler,
  getApiFolderIsEmptyPhpHandler,
  getApiFolderListChildrenPhpHandler,
  postApiFolderMoveFolderPhpHandler,
  postApiFolderRenameFolderPhpHandler,
  postApiFolderSaveFolderColorPhpHandler,
  postApiFolderSetFolderEncryptionPhpHandler,
  getApiFolderShareFolderPhpHandler,
  postApiFolderUploadToSharedFolderPhpHandler,
  getApiMediaGetProgressPhpHandler,
  getApiMediaGetViewedMapPhpHandler,
  postApiMediaUpdateProgressPhpHandler,
  postApiOnlyofficeCallbackPhpHandler,
  getApiOnlyofficeConfigPhpHandler,
  getApiOnlyofficeSignedDownloadPhpHandler,
  getApiOnlyofficeStatusPhpHandler,
  getApiProAuditExportCsvPhpHandler,
  getApiProAuditListPhpHandler,
  getApiProDiskUsageChildrenPhpHandler,
  postApiProDiskUsageDeleteFilePermanentPhpHandler,
  postApiProDiskUsageDeleteFolderRecursivePhpHandler,
  getApiProDiskUsageTopFilesPhpHandler,
  getApiProGroupsListPhpHandler,
  postApiProGroupsSavePhpHandler,
  getApiProPortalsGetPhpHandler,
  getApiProPortalsListPhpHandler,
  getApiProPortalsPublicMetaPhpHandler,
  postApiProPortalsSavePhpHandler,
  getApiProPortalsSubmissionsPhpHandler,
  postApiProPortalsSubmitFormPhpHandler,
  postApiProPortalsUploadLogoPhpHandler,
  getApiProSearchQueryPhpHandler,
  postApiProUploadBrandLogoPhpHandler,
  postApiProfileChangePasswordPhpHandler,
  getApiProfileGetCurrentUserPhpHandler,
  getApiProfileGetUserPermissionsPhpHandler,
  putApiProfileTotpDisablePhpHandler,
  postApiProfileTotpRecoverPhpHandler,
  postApiProfileTotpSaveCodePhpHandler,
  getApiProfileTotpSetupPhpHandler,
  postApiProfileTotpVerifyPhpHandler,
  putApiProfileUpdateUserPanelPhpHandler,
  postApiProfileUploadPicturePhpHandler,
  getApiPublicSiteConfigPhpHandler,
  postApiUploadCheckExistingPhpHandler,
  postApiUploadRemoveChunksPhpHandler,
  postApiUploadUploadPhpHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/admin/acl/getGrants.php',
    getApiAdminAclGetGrantsPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/acl/saveGrants.php',
    postApiAdminAclSaveGrantsPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/addUser.php',
    postApiAdminAddUserPhpHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/changeUserPassword.php',
    postApiAdminChangeUserPasswordPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/clamavTest.php',
    postApiAdminClamavTestPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/diskUsageDeleteSnapshot.php',
    postApiAdminDiskUsageDeleteSnapshotPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/diskUsageSummary.php',
    getApiAdminDiskUsageSummaryPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/diskUsageTriggerScan.php',
    postApiAdminDiskUsageTriggerScanPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/downloadProBundle.php',
    postApiAdminDownloadProBundlePhpHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/getConfig.php',
    getApiAdminGetConfigPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/getUsers.php',
    getApiAdminGetUsersPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/installProBundle.php',
    postApiAdminInstallProBundlePhpHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/oidcDebugInfo.php',
    getApiAdminOidcDebugInfoPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/oidcTest.php',
    postApiAdminOidcTestPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/readMetadata.php',
    getApiAdminReadMetadataPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/removeUser.php',
    deleteApiAdminRemoveUserPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/resumableCleanup.php',
    postApiAdminResumableCleanupPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/setEncryptionKey.php',
    postApiAdminSetEncryptionKeyPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/setLicense.php',
    postApiAdminSetLicensePhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/updateConfig.php',
    putApiAdminUpdateConfigPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/updateUserPermissions.php',
    putApiAdminUpdateUserPermissionsPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/virusLog.php',
    getApiAdminVirusLogPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/auth.php',
    postApiAuthAuthPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/checkAuth.php',
    getApiAuthCheckAuthPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/login_basic.php',
    getApiAuthLoginBasicPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/logout.php',
    postApiAuthLogoutPhpHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/token.php',
    getApiAuthTokenPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/copyFiles.php',
    postApiFileCopyFilesPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/createFile.php',
    postApiFileCreateFilePhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/createShareLink.php',
    postApiFileCreateShareLinkPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/deleteFiles.php',
    postApiFileDeleteFilesPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/deleteShareLink.php',
    postApiFileDeleteShareLinkPhpHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/deleteTrashFiles.php',
    postApiFileDeleteTrashFilesPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/download.php',
    getApiFileDownloadPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/downloadZip.php',
    postApiFileDownloadZipPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/downloadZipFile.php',
    getApiFileDownloadZipFilePhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/extractZip.php',
    postApiFileExtractZipPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/getFileList.php',
    getApiFileGetFileListPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/getFileTag.php',
    getApiFileGetFileTagPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/getShareLinks.php',
    getApiFileGetShareLinksPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/getTrashItems.php',
    getApiFileGetTrashItemsPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/moveFiles.php',
    postApiFileMoveFilesPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/file/renameFile.php',
    putApiFileRenameFilePhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/restoreFiles.php',
    postApiFileRestoreFilesPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/file/saveFile.php',
    putApiFileSaveFilePhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/file/saveFileTag.php',
    postApiFileSaveFileTagPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/share.php',
    getApiFileSharePhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/snippet.php',
    getApiFileSnippetPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/thumbnail.php',
    getApiFileThumbnailPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/file/zipStatus.php',
    getApiFileZipStatusPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/capabilities.php',
    getApiFolderCapabilitiesPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/createFolder.php',
    postApiFolderCreateFolderPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/createShareFolderLink.php',
    postApiFolderCreateShareFolderLinkPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/deleteFolder.php',
    postApiFolderDeleteFolderPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/deleteShareFolderLink.php',
    postApiFolderDeleteShareFolderLinkPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/downloadSharedFile.php',
    getApiFolderDownloadSharedFilePhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/downloadSharedFolder.php',
    getApiFolderDownloadSharedFolderPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/encryptionJobStart.php',
    postApiFolderEncryptionJobStartPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/encryptionJobStatus.php',
    getApiFolderEncryptionJobStatusPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/encryptionJobTick.php',
    postApiFolderEncryptionJobTickPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/encryptionPlan.php',
    getApiFolderEncryptionPlanPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/getFolderColors.php',
    getApiFolderGetFolderColorsPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/getFolderEncryption.php',
    getApiFolderGetFolderEncryptionPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/getFolderList.php',
    getApiFolderGetFolderListPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/getShareFolderLinks.php',
    getApiFolderGetShareFolderLinksPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/isEmpty.php',
    getApiFolderIsEmptyPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/listChildren.php',
    getApiFolderListChildrenPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/moveFolder.php',
    postApiFolderMoveFolderPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/renameFolder.php',
    postApiFolderRenameFolderPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/saveFolderColor.php',
    postApiFolderSaveFolderColorPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/setFolderEncryption.php',
    postApiFolderSetFolderEncryptionPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/shareFolder.php',
    getApiFolderShareFolderPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/uploadToSharedFolder.php',
    postApiFolderUploadToSharedFolderPhpHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/media/getProgress.php',
    getApiMediaGetProgressPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/media/getViewedMap.php',
    getApiMediaGetViewedMapPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/media/updateProgress.php',
    postApiMediaUpdateProgressPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/onlyoffice/callback.php',
    postApiOnlyofficeCallbackPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/onlyoffice/config.php',
    getApiOnlyofficeConfigPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/onlyoffice/signed-download.php',
    getApiOnlyofficeSignedDownloadPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/onlyoffice/status.php',
    getApiOnlyofficeStatusPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/audit/exportCsv.php',
    getApiProAuditExportCsvPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/audit/list.php',
    getApiProAuditListPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/diskUsageChildren.php',
    getApiProDiskUsageChildrenPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pro/diskUsageDeleteFilePermanent.php',
    postApiProDiskUsageDeleteFilePermanentPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pro/diskUsageDeleteFolderRecursive.php',
    postApiProDiskUsageDeleteFolderRecursivePhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/diskUsageTopFiles.php',
    getApiProDiskUsageTopFilesPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/groups/list.php',
    getApiProGroupsListPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pro/groups/save.php',
    postApiProGroupsSavePhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/portals/get.php',
    getApiProPortalsGetPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/portals/list.php',
    getApiProPortalsListPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/portals/publicMeta.php',
    getApiProPortalsPublicMetaPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pro/portals/save.php',
    postApiProPortalsSavePhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/portals/submissions.php',
    getApiProPortalsSubmissionsPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pro/portals/submitForm.php',
    postApiProPortalsSubmitFormPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pro/portals/uploadLogo.php',
    postApiProPortalsUploadLogoPhpHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pro/search/query.php',
    getApiProSearchQueryPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pro/uploadBrandLogo.php',
    postApiProUploadBrandLogoPhpHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/profile/changePassword.php',
    postApiProfileChangePasswordPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/profile/getCurrentUser.php',
    getApiProfileGetCurrentUserPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/profile/getUserPermissions.php',
    getApiProfileGetUserPermissionsPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/profile/totp_disable.php',
    putApiProfileTotpDisablePhpHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/profile/totp_recover.php',
    postApiProfileTotpRecoverPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/profile/totp_saveCode.php',
    postApiProfileTotpSaveCodePhpHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/profile/totp_setup.php',
    getApiProfileTotpSetupPhpHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/profile/totp_verify.php',
    postApiProfileTotpVerifyPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/profile/updateUserPanel.php',
    putApiProfileUpdateUserPanelPhpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/profile/uploadPicture.php',
    postApiProfileUploadPicturePhpHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/siteConfig.php',
    getApiPublicSiteConfigPhpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/upload/checkExisting.php',
    postApiUploadCheckExistingPhpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/upload/removeChunks.php',
    postApiUploadRemoveChunksPhpHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/upload/upload.php',
    postApiUploadUploadPhpHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
