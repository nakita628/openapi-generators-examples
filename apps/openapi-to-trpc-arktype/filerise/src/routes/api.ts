import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminGetConfigAdminSchema,
  AdminGetConfigPublicSchema,
  AdminUpdateConfigRequestSchema,
  ShareFolderLinksMapSchema,
  ShareLinksMapSchema,
  SimpleSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAdminAclGetGrantsPhp: t.procedure
    .input(type({ user: 'string', 'sourceId?': 'string' }))
    .output(type({ 'grants?': type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAclSaveGrantsPhp: t.procedure
    .input(
      type(
        type({
          user: 'string',
          'sourceId?': 'string',
          grants: type({}).describe('Map of folder -> capabilities'),
        }),
      ).or(
        type({
          'sourceId?': 'string',
          changes: type(type({ user: 'string', grants: type({}) })).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAddUserPhp: t.procedure
    .input(
      type({ 'setup?': 'string', username: 'string', password: 'string', 'isAdmin?': 'boolean' }),
    )
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminChangeUserPasswordPhp: t.procedure
    .input(type({ username: 'string', newPassword: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminClamavTestPhp: t.procedure
    .output(
      type({
        'success?': 'boolean',
        'command?': 'string',
        'engine?': 'string | null',
        'details?': 'string',
        'error?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageDeleteSnapshotPhp: t.procedure
    .input(type({ 'sourceId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminDiskUsageSummaryPhp: t.procedure
    .input(
      type({
        'topFolders?': 'number.integer >= 1',
        'topFiles?': 'number.integer >= 0',
        'sourceId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageTriggerScanPhp: t.procedure
    .input(type({ 'sourceId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDownloadProBundlePhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminGetConfigPhp: t.procedure
    .output(type(AdminGetConfigPublicSchema).or(AdminGetConfigAdminSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminGetUsersPhp: t.procedure
    .output(type(type({ 'username?': 'string', 'role?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminInstallProBundlePhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminOidcDebugInfoPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminOidcTestPhp: t.procedure.input(type({ 'providerUrl?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminReadMetadataPhp: t.procedure
    .input(type({ file: "'share_links.json' | 'share_folder_links.json'" }))
    .output(type(ShareLinksMapSchema).or(ShareFolderLinksMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRemoveUserPhp: t.procedure
    .input(type({ username: 'string' }))
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminResumableCleanupPhp: t.procedure
    .input(
      type({
        'all?': type('boolean').describe('Sweep all sources when supported'),
        'purgeAll?': type('boolean').describe('Remove all resumable temp folders, ignoring TTL'),
        'sourceId?': type('string').describe('Optional source id to sweep'),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'checked?': 'number.integer',
        'removed?': 'number.integer',
        'remaining?': 'number.integer',
        'sources?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetEncryptionKeyPhp: t.procedure
    .input(type({ action: "'generate' | 'clear'", 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetLicensePhp: t.procedure.input(type({ license: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiAdminUpdateConfigPhp: t.procedure
    .input(AdminUpdateConfigRequestSchema)
    .output(SimpleSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUpdateUserPermissionsPhp: t.procedure
    .input(
      type({
        permissions: type(
          type({
            'username?': 'string',
            'folderOnly?': 'boolean',
            'readOnly?': 'boolean',
            'disableUpload?': 'boolean',
          }),
        ).array(),
      }),
    )
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminVirusLogPhp: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'format?': "'json' | 'csv'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthAuthPhp: t.procedure
    .input(
      type({
        username: 'string',
        password: 'string',
        'remember_me?': 'boolean',
        'totp_code?': 'string',
      }),
    )
    .output(
      type({
        'status?': 'string',
        'success?': 'string',
        'username?': 'string',
        'isAdmin?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthCheckAuthPhp: t.procedure
    .output(
      type(
        type({
          'authenticated?': 'boolean',
          'isAdmin?': 'boolean',
          'totp_enabled?': 'boolean',
          'username?': 'string',
          'folderOnly?': 'boolean',
        }),
      ).or(type({ 'setup?': 'boolean' })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthLoginBasicPhp: t.procedure.output(type({ 'success?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAuthLogoutPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuthTokenPhp: t.procedure
    .output(type({ 'csrf_token?': 'string', 'share_url?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCopyFilesPhp: t.procedure
    .input(type({ source: 'string', destination: 'string', files: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateFilePhp: t.procedure
    .input(type({ folder: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateShareLinkPhp: t.procedure
    .input(
      type({
        folder: 'string',
        file: 'string',
        'expirationValue?': 'number.integer',
        'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
        'password?': 'string',
      }),
    )
    .output(type({ 'token?': 'string', 'url?': 'string', 'expires?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDeleteFilesPhp: t.procedure
    .input(type({ folder: 'string', files: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDeleteShareLinkPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFileDeleteTrashFilesPhp: t.procedure
    .input(type(type({ deleteAll: 'boolean' })).or(type({ files: 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadPhp: t.procedure.input(type({ folder: 'string', file: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFileDownloadZipPhp: t.procedure
    .input(
      type({
        folder: 'string',
        files: 'string[]',
        'format?': type("'zip' | '7z'").describe('Archive format'),
      }),
    )
    .output(
      type({
        'ok?': 'boolean',
        'token?': 'string',
        'statusUrl?': 'string',
        'downloadUrl?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadZipFilePhp: t.procedure
    .input(type({ k: 'string', 'name?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileExtractZipPhp: t.procedure
    .input(type({ folder: 'string', files: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileListPhp: t.procedure
    .input(type({ folder: 'string', 'sourceId?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileTagPhp: t.procedure.input(type({ 'sourceId?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFileGetShareLinksPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFileGetTrashItemsPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFileMoveFilesPhp: t.procedure
    .input(type({ source: 'string', destination: 'string', files: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFileRenameFilePhp: t.procedure
    .input(type({ folder: 'string', oldName: 'string', newName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileRestoreFilesPhp: t.procedure.input(type({ files: 'string[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiFileSaveFilePhp: t.procedure
    .input(type({ folder: 'string', fileName: 'string', content: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileSaveFileTagPhp: t.procedure
    .input(
      type({
        folder: 'string',
        file: 'string',
        'sourceId?': 'string',
        'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
        'deleteGlobal?': 'boolean',
        'tagToDelete?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSharePhp: t.procedure
    .input(type({ token: 'string', 'pass?': 'string', 'view?': '0 | 1', 'inline?': '0 | 1' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSnippetPhp: t.procedure
    .input(type({ 'folder?': 'string', file: 'string' }))
    .output(type({ 'snippet?': 'string', 'truncated?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileThumbnailPhp: t.procedure
    .input(type({ folder: 'string', file: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileZipStatusPhp: t.procedure.input(type({ k: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderCapabilitiesPhp: t.procedure
    .input(type({ 'folder?': 'string', 'sourceId?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateFolderPhp: t.procedure
    .input(
      type({
        folderName: 'string',
        'parent?': type('string | null').describe('Parent folder (default root)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateShareFolderLinkPhp: t.procedure
    .input(
      type({
        folder: 'string',
        'expirationValue?': 'number.integer',
        'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
        'password?': 'string',
        'allowUpload?': '0 | 1',
        'allowSubfolders?': '0 | 1',
      }),
    )
    .output(type({ 'token?': 'string', 'link?': 'string', 'expires?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteFolderPhp: t.procedure
    .input(type({ folder: 'string', 'sourceId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteShareFolderLinkPhp: t.procedure
    .input(type({ token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFilePhp: t.procedure
    .input(
      type({
        token: 'string',
        'pass?': 'string',
        'file?': 'string',
        'path?': 'string',
        'inline?': '0 | 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFolderPhp: t.procedure
    .input(type({ token: 'string', 'pass?': 'string', 'path?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderEncryptionJobStartPhp: t.procedure
    .input(
      type({
        folder: 'string',
        mode: "'encrypt' | 'decrypt'",
        'totalFiles?': 'number.integer',
        'totalBytes?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionJobStatusPhp: t.procedure.input(type({ jobId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFolderEncryptionJobTickPhp: t.procedure
    .input(type({ jobId: 'string', 'maxFiles?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionPlanPhp: t.procedure
    .input(type({ 'folder?': 'string', 'mode?': "'encrypt' | 'decrypt'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetFolderColorsPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderGetFolderEncryptionPhp: t.procedure.input(type({ 'folder?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderGetFolderListPhp: t.procedure
    .input(type({ 'folder?': 'string', 'sourceId?': 'string' }))
    .output(
      type(
        type({ 'folder?': 'string', 'fileCount?': 'number.integer', 'metadataFile?': 'string' }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetShareFolderLinksPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderIsEmptyPhp: t.procedure
    .input(
      type({
        'folder?': 'string',
        'sourceId?': 'string',
        'deep?': 'number.integer',
        'depth?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderListChildrenPhp: t.procedure
    .input(
      type({
        'folder?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 2000',
        'cursor?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderMoveFolderPhp: t.procedure
    .input(
      type({
        source: 'string',
        destination: 'string',
        'mode?': 'string',
        'sourceId?': 'string',
        'destSourceId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderRenameFolderPhp: t.procedure
    .input(type({ oldFolder: 'string', newFolder: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSaveFolderColorPhp: t.procedure
    .input(
      type({ folder: 'string', 'color?': type('string | null').describe('Empty string clears') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSetFolderEncryptionPhp: t.procedure
    .input(type({ folder: 'string', encrypted: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderShareFolderPhp: t.procedure
    .input(
      type({
        token: 'string',
        'pass?': 'string',
        'path?': 'string',
        'page?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderUploadToSharedFolderPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMediaGetProgressPhp: t.procedure
    .input(type({ folder: 'string', file: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaGetViewedMapPhp: t.procedure.input(type({ 'folder?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMediaUpdateProgressPhp: t.procedure
    .input(
      type({
        folder: 'string',
        file: 'string',
        'seconds?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'duration?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ).or('null'),
        'completed?': 'boolean | null',
        'clear?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOnlyofficeCallbackPhp: t.procedure.input(type({ 'sourceId?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOnlyofficeConfigPhp: t.procedure
    .input(type({ 'folder?': 'string', 'file?': 'string', 'sourceId?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeSignedDownloadPhp: t.procedure.input(type({ tok: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOnlyofficeStatusPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProAuditExportCsvPhp: t.procedure
    .input(
      type({
        'folder?': 'string',
        'user?': 'string',
        'action?': 'string',
        'source?': 'string',
        'storage?': 'string',
        'from?': 'string',
        'to?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProAuditListPhp: t.procedure
    .input(
      type({
        'folder?': 'string',
        'user?': 'string',
        'action?': 'string',
        'source?': 'string',
        'storage?': 'string',
        'from?': 'string',
        'to?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageChildrenPhp: t.procedure
    .input(type({ 'folder?': 'string', 'sourceId?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFilePermanentPhp: t.procedure
    .input(type({ 'folder?': 'string', name: 'string', 'sourceId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFolderRecursivePhp: t.procedure
    .input(type({ folder: 'string', 'sourceId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageTopFilesPhp: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'sourceId?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProGroupsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProGroupsSavePhp: t.procedure.input(type({ groups: type({}) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsGetPhp: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsPublicMetaPhp: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProPortalsSavePhp: t.procedure.input(type({ portals: type({}) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsSubmissionsPhp: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProPortalsSubmitFormPhp: t.procedure
    .input(
      type({
        slug: 'string',
        form: type({
          'name?': 'string',
          'email?': 'string',
          'reference?': 'string',
          'notes?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProPortalsUploadLogoPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProSearchQueryPhp: t.procedure
    .input(
      type({
        'q?': 'string',
        'limit?': 'number.integer >= 1',
        'sourceId?': 'string',
        'force?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProUploadBrandLogoPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProfileChangePasswordPhp: t.procedure
    .input(type({ oldPassword: 'string', newPassword: 'string', confirmPassword: 'string' }))
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetCurrentUserPhp: t.procedure
    .output(
      type({
        username: 'string',
        isAdmin: 'boolean',
        totp_enabled: 'boolean',
        profile_picture: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetUserPermissionsPhp: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiProfileTotpDisablePhp: t.procedure
    .output(type({ 'success?': 'boolean', 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpRecoverPhp: t.procedure
    .input(type({ recovery_code: 'string' }))
    .output(type({ 'status?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpSaveCodePhp: t.procedure
    .output(type({ 'status?': 'string', 'recoveryCode?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileTotpSetupPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProfileTotpVerifyPhp: t.procedure
    .input(type({ totp_code: 'string' }))
    .output(type({ 'status?': 'string', 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProfileUpdateUserPanelPhp: t.procedure
    .input(type({ totp_enabled: 'boolean' }))
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileUploadPicturePhp: t.procedure
    .output(type({ success: 'boolean', url: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSiteConfigPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadCheckExistingPhp: t.procedure
    .input(
      type({
        folder: 'string',
        'sourceId?': 'string',
        files: type(
          type({
            path: 'string',
            'size?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    )
    .output(
      type({
        'existing?': type(
          type({
            'path?': 'string',
            'size?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).or('null'),
            'sameSize?': 'boolean | null',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadRemoveChunksPhp: t.procedure
    .output(type({ 'success?': 'boolean', 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadPhp: t.procedure
    .output(
      type(
        type(type({ 'success?': 'string', 'newFilename?': 'string' })).or(
          type({ 'status?': 'string' }),
        ),
      ).or(type({ 'csrf_expired?': 'boolean', 'csrf_token?': 'string' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
