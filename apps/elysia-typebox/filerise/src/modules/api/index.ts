import { Elysia, t } from 'elysia'
import {
  AdminGetConfigAdminSchema,
  AdminGetConfigPublicSchema,
  AdminUpdateConfigRequestSchema,
  LoginOptionsAdminExtraSchema,
  LoginOptionsPublicSchema,
  OIDCConfigPublicSchema,
  ShareFolderLinkEntrySchema,
  ShareFolderLinksMapSchema,
  ShareLinkEntrySchema,
  ShareLinksMapSchema,
  SimpleErrorSchema,
  SimpleSuccessSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AdminGetConfigAdmin: AdminGetConfigAdminSchema,
    AdminGetConfigPublic: AdminGetConfigPublicSchema,
    AdminUpdateConfigRequest: AdminUpdateConfigRequestSchema,
    LoginOptionsAdminExtra: LoginOptionsAdminExtraSchema,
    LoginOptionsPublic: LoginOptionsPublicSchema,
    OIDCConfigPublic: OIDCConfigPublicSchema,
    ShareFolderLinkEntry: ShareFolderLinkEntrySchema,
    ShareFolderLinksMap: ShareFolderLinksMapSchema,
    ShareLinkEntry: ShareLinkEntrySchema,
    ShareLinksMap: ShareLinksMapSchema,
    SimpleError: SimpleErrorSchema,
    SimpleSuccess: SimpleSuccessSchema,
  })
  .get('/api/admin/acl/getGrants.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.adminGetAclGrantsQuery,
    response: {
      200: ApiModel.adminGetAclGrantsResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Get ACL grants for a user',
      description: 'Returns explicit and inherited folder grants for a user.',
      operationId: 'adminGetAclGrants',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/acl/saveGrants.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.adminSaveAclGrantsHeaders,
    body: ApiModel.adminSaveAclGrantsBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Save ACL grants',
      description: 'Saves per-folder ACL grants for one user or a batch of users.',
      operationId: 'adminSaveAclGrants',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/addUser.php', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.addUserQuery,
    headers: ApiModel.addUserHeaders,
    body: ApiModel.addUserBody,
    response: { 200: ApiModel.addUserResponse200, 400: t.Void(), 401: t.Void(), 405: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Add a new user',
      description:
        'Adds a new user to the system. In setup mode (setup=1 with no users), auth/CSRF is not required and the new user is automatically made admin.',
      operationId: 'addUser',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/changeUserPassword.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.adminChangeUserPasswordHeaders,
    body: ApiModel.adminChangeUserPasswordBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Admin reset user password',
      description: "Resets a user's password (admin only).",
      operationId: 'adminChangeUserPassword',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/clamavTest.php', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.adminClamavTestResponse200,
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Run ClamAV connectivity test',
      description: 'Runs a test scan of a temporary file and returns engine info.',
      operationId: 'adminClamavTest',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/diskUsageDeleteSnapshot.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.adminDiskUsageDeleteSnapshotHeaders,
    body: ApiModel.adminDiskUsageDeleteSnapshotBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Delete disk usage snapshot',
      description: 'Deletes the cached disk usage snapshot file.',
      operationId: 'adminDiskUsageDeleteSnapshot',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/admin/diskUsageSummary.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.adminDiskUsageSummaryQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Get disk usage snapshot summary',
      description: 'Returns snapshot summary and optional scan log tail.',
      operationId: 'adminDiskUsageSummary',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/diskUsageTriggerScan.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.adminDiskUsageTriggerScanBody,
    response: { 200: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Trigger disk usage scan',
      description: 'Starts a background disk usage scan to build a new snapshot.',
      operationId: 'adminDiskUsageTriggerScan',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/downloadProBundle.php', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.adminDownloadProBundleHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      413: t.Void(),
      500: t.Void(),
      502: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Download and install latest Pro bundle',
      description: 'Downloads the latest FileRise Pro bundle from filerise.net and installs it.',
      operationId: 'adminDownloadProBundle',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/admin/getConfig.php', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAdminConfigResponse200, 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Get UI configuration',
      description:
        'Returns a public subset for everyone; authenticated admins receive additional loginOptions fields.',
      operationId: 'getAdminConfig',
    },
  })
  .get('/api/admin/getUsers.php', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUsersResponse200, 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a list of users',
      description: 'Returns a JSON array of users. Only available to authenticated admin users.',
      operationId: 'getUsers',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/installProBundle.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.adminInstallProBundleHeaders,
    body: ApiModel.adminInstallProBundleBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      413: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Install Pro bundle',
      description: 'Uploads and installs a FileRise Pro bundle zip.',
      operationId: 'adminInstallProBundle',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/admin/oidcDebugInfo.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Get OIDC debug info',
      description: 'Returns OIDC diagnostics for admins.',
      operationId: 'adminOidcDebugInfo',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/oidcTest.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.adminOidcTestBody,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Test OIDC discovery',
      description: 'Fetches the discovery document for a provider URL.',
      operationId: 'adminOidcTest',
    },
  })
  .get('/api/admin/readMetadata.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.readMetadataQuery,
    response: {
      200: ApiModel.readMetadataResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Read share metadata JSON',
      description: 'Admin-only: returns the cleaned metadata for file or folder share links.',
      operationId: 'readMetadata',
      security: [{ cookieAuth: [] }],
    },
  })
  .delete('/api/admin/removeUser.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.removeUserHeaders,
    body: ApiModel.removeUserBody,
    response: {
      200: ApiModel.removeUserResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Remove a user',
      description:
        'Removes the specified user from the system. Cannot remove the currently logged-in user. Accepts DELETE or POST.',
      operationId: 'removeUser',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/resumableCleanup.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.adminResumableCleanupBody,
    response: {
      200: ApiModel.adminResumableCleanupResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Run resumable upload cleanup sweep',
      description: 'Deletes expired resumable upload temp folders using the configured TTL.',
      operationId: 'adminResumableCleanup',
      security: [{ cookieAuth: [], CsrfHeader: [] }],
    },
  })
  .post('/api/admin/setEncryptionKey.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.adminSetEncryptionKeyHeaders,
    body: ApiModel.adminSetEncryptionKeyBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Admin'],
      summary: 'Configure encryption master key',
      description: 'Generates or clears the encryption master key file.',
      operationId: 'adminSetEncryptionKey',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/admin/setLicense.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.adminSetLicenseHeaders,
    body: ApiModel.adminSetLicenseBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Set Pro license key',
      description: 'Stores the FileRise Pro license key.',
      operationId: 'adminSetLicense',
      security: [{ cookieAuth: [] }],
    },
  })
  .put('/api/admin/updateConfig.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminUpdateConfigRequest',
    response: { 200: 'SimpleSuccess', 400: 'SimpleError', 403: 'SimpleError', 500: 'SimpleError' },
    detail: {
      tags: ['Admin'],
      summary: 'Update admin configuration',
      description:
        'Merges the provided settings into the on-disk configuration and persists them. Requires an authenticated admin session and a valid CSRF token. When OIDC is enabled (disableOIDCLogin=false), `providerUrl`, `redirectUri`, and `clientId` are required and must be HTTPS (HTTP allowed only for localhost).',
      operationId: 'updateAdminConfig',
      security: [{ cookieAuth: [], CsrfHeader: [] }],
    },
  })
  .put('/api/admin/updateUserPermissions.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.updateUserPermissionsHeaders,
    body: ApiModel.updateUserPermissionsBody,
    response: {
      200: ApiModel.updateUserPermissionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Update user permissions',
      description:
        'Updates permissions for users. Only available to authenticated admin users. Accepts PUT or POST.',
      operationId: 'updateUserPermissions',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/admin/virusLog.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.adminVirusLogQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Admin'],
      summary: 'Fetch virus detections log',
      description: 'Returns virus detections as JSON or CSV (Pro only).',
      operationId: 'adminVirusLog',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/auth/auth.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.authUserBody,
    response: { 200: ApiModel.authUserResponse200, 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Authenticate user',
      description:
        'Handles user authentication via OIDC or form-based credentials. For OIDC flows, processes callbacks; otherwise, performs standard authentication with optional TOTP verification.',
      operationId: 'authUser',
    },
  })
  .get('/api/auth/checkAuth.php', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.checkAuthResponse200 },
    detail: { tags: ['Auth'], summary: 'Check authentication status', operationId: 'checkAuth' },
  })
  .get('/api/auth/login_basic.php', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.loginBasicResponse200, 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Authenticate using HTTP Basic Authentication',
      description:
        'Performs HTTP Basic authentication. If credentials are missing, sends a 401 response prompting for Basic auth. On valid credentials, optionally handles TOTP verification and finalizes session login.',
      operationId: 'loginBasic',
    },
  })
  .post('/api/auth/logout.php', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.logoutUserHeaders,
    response: { 302: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Logout user',
      description:
        'Clears the session, removes persistent login tokens, and redirects the user to the login page.',
      operationId: 'logoutUser',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/auth/token.php', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getTokenResponse200 },
    detail: {
      tags: ['Auth'],
      summary: 'Retrieve CSRF token and share URL',
      description: 'Returns the current CSRF token along with the configured share URL.',
      operationId: 'getToken',
    },
  })
  .post('/api/file/copyFiles.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.copyFilesHeaders,
    body: ApiModel.copyFilesBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Copy files between folders',
      description:
        'Requires read access on source and write access on destination. Enforces folder scope and ownership.',
      operationId: 'copyFiles',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/createFile.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createFileBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Create an empty file',
      description: 'Requires write access on the target folder. Enforces folder-only scope.',
      operationId: 'createFile',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/createShareLink.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createShareLinkBody,
    response: {
      200: ApiModel.createShareLinkResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Shares'],
      summary: 'Create a share link for a file',
      description:
        'Requires share permission on the folder. Non-admins must own the file unless bypassOwnership.',
      operationId: 'createShareLink',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/deleteFiles.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteFilesHeaders,
    body: ApiModel.deleteFilesBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Delete files to Trash',
      description:
        'Requires write access on the folder and (for non-admins) ownership of the files.',
      operationId: 'deleteFiles',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/deleteShareLink.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.deleteShareLinkBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Shares'],
      summary: 'Delete a share link by token',
      description:
        'Deletes a share token. Requires an authenticated admin session and a valid CSRF token.',
      operationId: 'deleteShareLink',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/deleteTrashFiles.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteTrashFilesHeaders,
    body: ApiModel.deleteTrashFilesBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Trash'],
      summary: 'Permanently delete Trash items (admin only)',
      operationId: 'deleteTrashFiles',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/download.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.downloadFileQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Download a file',
      description:
        'Requires view access (or own-only with ownership). Streams the file with appropriate Content-Type.',
      operationId: 'downloadFile',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/downloadZip.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.downloadZipHeaders,
    body: ApiModel.downloadZipBody,
    response: {
      200: ApiModel.downloadZipResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Files'],
      summary: 'Queue an archive download',
      description:
        'Queues a background archive build. Requires view access (or own-only with ownership). May be gated by account flag.',
      operationId: 'downloadZip',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/downloadZipFile.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.downloadZipFileQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Download a finished archive by token',
      description: 'Streams the archive once; token is one-shot.',
      operationId: 'downloadZipFile',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/extractZip.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.extractZipHeaders,
    body: ApiModel.extractZipBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Extract archive file(s) into a folder',
      description:
        'Supports ZIP/7Z and RAR extraction via server tools. Requires write access on the target folder.',
      operationId: 'extractZip',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/getFileList.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFileListQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'List files in a folder',
      description: 'Requires view access (full) or read_own (own-only results).',
      operationId: 'getFileList',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/getFileTag.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFileTagQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Get global file tags',
      description: 'Returns tag metadata for the authenticated session.',
      operationId: 'getFileTag',
    },
  })
  .get('/api/file/getShareLinks.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Shares'],
      summary: 'Get (raw) share links file',
      description: 'Returns the full share links JSON. Requires an authenticated admin session.',
      operationId: 'getShareLinks',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/getTrashItems.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Trash'],
      summary: 'List items in Trash (admin only)',
      operationId: 'getTrashItems',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/moveFiles.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.moveFilesBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ApiModel.moveFilesResponse401,
      403: ApiModel.moveFilesResponse403,
    },
    detail: { tags: ['Files'], operationId: 'moveFiles', security: [{ cookieAuth: [] }] },
  })
  .put('/api/file/renameFile.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.renameFileHeaders,
    body: ApiModel.renameFileBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Rename a file',
      description: 'Requires write access; non-admins must own the file.',
      operationId: 'renameFile',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/restoreFiles.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.restoreFilesHeaders,
    body: ApiModel.restoreFilesBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Trash'],
      summary: 'Restore files from Trash (admin only)',
      operationId: 'restoreFiles',
      security: [{ cookieAuth: [] }],
    },
  })
  .put('/api/file/saveFile.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.saveFileHeaders,
    body: ApiModel.saveFileBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Create or overwrite a file’s content',
      description:
        'Requires write access. Overwrite enforces ownership for non-admins. Certain executable extensions are denied.',
      operationId: 'saveFile',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/file/saveFileTag.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.saveFileTagHeaders,
    body: ApiModel.saveFileTagBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Save tags for a file (or delete one)',
      description: 'Requires write access and (for non-admins) ownership when modifying.',
      operationId: 'saveFileTag',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/share.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.shareFileDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Shares'],
      summary: 'Download a shared file',
      description:
        'Returns a shared file stream. If a password is required, an HTML prompt is returned.',
      operationId: 'shareFileDownload',
    },
  })
  .get('/api/file/snippet.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFileSnippetQuery,
    response: {
      200: ApiModel.getFileSnippetResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Files'],
      summary: 'Get a small text snippet from a file for hover previews',
      description:
        'Returns a short UTF-8 text snippet from supported file types (txt, md, csv, code, DOCX, XLSX, PPTX, etc.) for use in quick previews.',
      operationId: 'getFileSnippet',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/thumbnail.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVideoThumbnailQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Get a video thumbnail image',
      description: 'Returns a cached JPEG thumbnail for supported video files.',
      operationId: 'getVideoThumbnail',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/file/zipStatus.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.zipStatusQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Check status of a background archive build',
      description: "Returns status for the authenticated user's token.",
      operationId: 'zipStatus',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/capabilities.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFolderCapabilitiesQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Get folder capabilities',
      description: 'Returns effective permissions and capability flags for a folder.',
      operationId: 'getFolderCapabilities',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/createFolder.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createFolderHeaders,
    body: ApiModel.createFolderBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 405: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Create a new folder',
      description:
        'Requires authentication, CSRF token, and write access to the parent folder. Seeds ACL owner.',
      operationId: 'createFolder',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/createShareFolderLink.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createShareFolderLinkHeaders,
    body: ApiModel.createShareFolderLinkBody,
    response: {
      200: ApiModel.createShareFolderLinkResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Shared Folders'],
      summary: 'Create a share link for a folder',
      description:
        'Requires authentication, CSRF token, and share permission. Non-admins must own the folder (unless bypass) and cannot share root.',
      operationId: 'createShareFolderLink',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/deleteFolder.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteFolderHeaders,
    body: ApiModel.deleteFolderBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 405: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Delete a folder',
      description:
        'Requires authentication, CSRF token, write scope, and (for non-admins) folder ownership.',
      operationId: 'deleteFolder',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/deleteShareFolderLink.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteShareFolderLinkHeaders,
    body: ApiModel.deleteShareFolderLinkBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Shared Folders', 'Admin'],
      summary: 'Delete a shared-folder link by token (admin only)',
      description: 'Requires authentication, CSRF token, and admin privileges.',
      operationId: 'deleteShareFolderLink',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/downloadSharedFile.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.downloadSharedFileQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Shared Folders'],
      summary: 'Download a file from a shared folder (by token)',
      description: 'Public endpoint; validates token and file name, then streams the file.',
      operationId: 'downloadSharedFile',
    },
  })
  .get('/api/folder/downloadSharedFolder.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.downloadSharedFolderQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Shared Folders'],
      summary: 'Download a shared folder as a ZIP',
      description: 'Public endpoint; validates token/path and streams a ZIP archive.',
      operationId: 'downloadSharedFolder',
    },
  })
  .post('/api/folder/encryptionJobStart.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.startFolderEncryptionJobHeaders,
    body: ApiModel.startFolderEncryptionJobBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Start folder encryption/decryption job',
      description: 'Queues an encryption or decryption job for a folder.',
      operationId: 'startFolderEncryptionJob',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/encryptionJobStatus.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFolderEncryptionJobStatusQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Get folder encryption job status',
      operationId: 'getFolderEncryptionJobStatus',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/encryptionJobTick.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.tickFolderEncryptionJobHeaders,
    body: ApiModel.tickFolderEncryptionJobBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Process encryption job tick',
      description: 'Processes a small batch for an active encryption/decryption job.',
      operationId: 'tickFolderEncryptionJob',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/encryptionPlan.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.planFolderEncryptionQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Plan folder encryption/decryption',
      description: 'Scans a folder to estimate file/byte counts for encryption jobs.',
      operationId: 'planFolderEncryption',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/getFolderColors.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Get folder color map',
      operationId: 'getFolderColors',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/getFolderEncryption.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFolderEncryptionQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Get folder encryption capabilities',
      operationId: 'getFolderEncryption',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/getFolderList.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFolderListQuery,
    response: { 200: ApiModel.getFolderListResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'List folders (optionally under a parent)',
      description:
        'Requires authentication. Non-admins see folders for which they have full view or own-only access.',
      operationId: 'getFolderList',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/getShareFolderLinks.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Shared Folders', 'Admin'],
      summary: 'List active shared-folder links (admin only)',
      description: 'Returns all non-expired shared-folder links. Admin-only.',
      operationId: 'getShareFolderLinks',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/isEmpty.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.folderIsEmptyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Check if folder is empty',
      description: 'ACL-aware check used for folder tree icons.',
      operationId: 'folderIsEmpty',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/listChildren.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listFolderChildrenQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'List folder children',
      description: 'Returns a paged list of child folders for tree navigation.',
      operationId: 'listFolderChildren',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/moveFolder.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.moveFolderHeaders,
    body: ApiModel.moveFolderBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Move or copy a folder',
      description: 'Moves (default) or copies a folder into a destination folder.',
      operationId: 'moveFolder',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/renameFolder.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.renameFolderHeaders,
    body: ApiModel.renameFolderBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 405: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Rename or move a folder',
      description:
        'Requires authentication, CSRF token, scope checks on old and new paths, and (for non-admins) ownership of the source folder.',
      operationId: 'renameFolder',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/saveFolderColor.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.saveFolderColorHeaders,
    body: ApiModel.saveFolderColorBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Save folder color',
      description: 'Sets or clears a custom folder color.',
      operationId: 'saveFolderColor',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/folder/setFolderEncryption.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.setFolderEncryptionHeaders,
    body: ApiModel.setFolderEncryptionBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Set folder encryption state',
      description: 'Enables or disables folder encryption (v1 compatibility).',
      operationId: 'setFolderEncryption',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/folder/shareFolder.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.shareFolderQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Shared Folders'],
      summary: 'Open a shared folder by token (HTML UI)',
      description:
        'If the share is password-protected and no password is supplied, an HTML password form is returned. Otherwise renders an HTML listing with optional upload form.',
      operationId: 'shareFolder',
    },
  })
  .post('/api/folder/uploadToSharedFolder.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.uploadToSharedFolderBody,
    response: { 302: t.Void(), 400: t.Void(), 405: t.Void() },
    detail: {
      tags: ['Shared Folders'],
      summary: 'Upload a file into a shared folder (by token)',
      description:
        'Public form-upload endpoint. Only allowed when the share link has uploads enabled. On success responds with a redirect to the share page.',
      operationId: 'uploadToSharedFolder',
    },
  })
  .get('/api/media/getProgress.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMediaProgressQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Media'],
      summary: 'Get media playback progress',
      operationId: 'getMediaProgress',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/media/getViewedMap.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getViewedMediaMapQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Media'],
      summary: 'Get viewed media map',
      operationId: 'getViewedMediaMap',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/media/updateProgress.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.updateMediaProgressHeaders,
    body: ApiModel.updateMediaProgressBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Media'],
      summary: 'Update media playback progress',
      operationId: 'updateMediaProgress',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/onlyoffice/callback.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiOnlyofficeCallbackPhpQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ONLYOFFICE'],
      summary: 'ONLYOFFICE save callback',
      operationId: 'postApiOnlyofficeCallback.php',
    },
  })
  .get('/api/onlyoffice/config.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOnlyofficeConfigPhpQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['ONLYOFFICE'],
      summary: 'Get editor config for a file (signed URLs, callback)',
      operationId: 'getApiOnlyofficeConfig.php',
    },
  })
  .get('/api/onlyoffice/signed-download.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOnlyofficeSignedDownloadPhpQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ONLYOFFICE'],
      summary: 'Serve a signed file blob to ONLYOFFICE',
      operationId: 'getApiOnlyofficeSignedDownload.php',
    },
  })
  .get('/api/onlyoffice/status.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['ONLYOFFICE'],
      summary: 'ONLYOFFICE availability & supported extensions',
      operationId: 'getApiOnlyofficeStatus.php',
    },
  })
  .get('/api/pro/audit/exportCsv.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proAuditExportCsvQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Export audit log as CSV',
      description: 'Exports audit log entries as CSV.',
      operationId: 'proAuditExportCsv',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/audit/list.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proAuditListQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'List audit log entries',
      description: 'Returns audit log entries for admins, or for a specific folder when non-admin.',
      operationId: 'proAuditList',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/diskUsageChildren.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proDiskUsageChildrenQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Get disk usage children',
      description: 'Returns per-folder usage children for the storage explorer (Pro).',
      operationId: 'proDiskUsageChildren',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/pro/diskUsageDeleteFilePermanent.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.proDiskUsageDeleteFilePermanentHeaders,
    body: ApiModel.proDiskUsageDeleteFilePermanentBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Permanently delete a file',
      description: 'Deletes a single file from storage explorer (Pro, admin).',
      operationId: 'proDiskUsageDeleteFilePermanent',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/pro/diskUsageDeleteFolderRecursive.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.proDiskUsageDeleteFolderRecursiveHeaders,
    body: ApiModel.proDiskUsageDeleteFolderRecursiveBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Permanently delete a folder',
      description: 'Recursively deletes a folder from storage explorer (Pro, admin).',
      operationId: 'proDiskUsageDeleteFolderRecursive',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/diskUsageTopFiles.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proDiskUsageTopFilesQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Get top files by size',
      description: 'Returns the largest files across the instance (Pro).',
      operationId: 'proDiskUsageTopFiles',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/groups/list.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'List Pro groups',
      description: 'Returns user groups defined in FileRise Pro.',
      operationId: 'proGroupsList',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/pro/groups/save.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.proGroupsSaveHeaders,
    body: ApiModel.proGroupsSaveBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Save Pro groups',
      description: 'Saves group definitions in FileRise Pro.',
      operationId: 'proGroupsSave',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/portals/get.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proPortalsGetQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Get portal by slug',
      description: 'Returns portal metadata (public).',
      operationId: 'proPortalsGet',
    },
  })
  .get('/api/pro/portals/list.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'List portals',
      description: 'Returns all portals (admin only, Pro).',
      operationId: 'proPortalsList',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/portals/publicMeta.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proPortalsPublicMetaQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 410: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Get public portal metadata',
      description: 'Returns the public metadata needed for the portal login page.',
      operationId: 'proPortalsPublicMeta',
    },
  })
  .post('/api/pro/portals/save.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.proPortalsSaveHeaders,
    body: ApiModel.proPortalsSaveBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Save portals',
      description: 'Saves portal definitions (admin only, Pro).',
      operationId: 'proPortalsSave',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/portals/submissions.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proPortalsSubmissionsQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'List portal submissions',
      description: 'Returns submissions for a portal (admin only, Pro).',
      operationId: 'proPortalsSubmissions',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/pro/portals/submitForm.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.proPortalsSubmitFormHeaders,
    body: ApiModel.proPortalsSubmitFormBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Pro'],
      summary: 'Submit portal form',
      description: 'Submits a portal form payload (requires auth, Pro).',
      operationId: 'proPortalsSubmitForm',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/pro/portals/uploadLogo.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.proPortalsUploadLogoHeaders,
    body: ApiModel.proPortalsUploadLogoBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Upload portal logo',
      description: 'Uploads a portal logo image (admin only, Pro).',
      operationId: 'proPortalsUploadLogo',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/pro/search/query.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.proSearchQueryQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Search files (Pro)',
      description: 'Searches across folders using the Pro search index.',
      operationId: 'proSearchQuery',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/pro/uploadBrandLogo.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.proUploadBrandLogoHeaders,
    body: ApiModel.proUploadBrandLogoBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pro'],
      summary: 'Upload branding logo',
      description: 'Uploads a branding logo image (admin only, Pro).',
      operationId: 'proUploadBrandLogo',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/profile/changePassword.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.changePasswordHeaders,
    body: ApiModel.changePasswordBody,
    response: {
      200: ApiModel.changePasswordResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Change user password',
      description:
        'Allows an authenticated user to change their password by verifying the old password and updating to a new one.',
      operationId: 'changePassword',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/profile/getCurrentUser.php', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getCurrentUserResponse200, 401: ApiModel.getCurrentUserResponse401 },
    detail: { tags: ['Users'], operationId: 'getCurrentUser', security: [{ cookieAuth: [] }] },
  })
  .get('/api/profile/getUserPermissions.php', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUserPermissionsResponse200, 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve user permissions',
      description:
        'Returns the permissions for the current user, or all permissions if the user is an admin.',
      operationId: 'getUserPermissions',
      security: [{ cookieAuth: [] }],
    },
  })
  .put('/api/profile/totp_disable.php', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.disableTOTPHeaders,
    response: {
      200: ApiModel.disableTOTPResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['TOTP'],
      summary: 'Disable TOTP for the authenticated user',
      description:
        'Clears the TOTP secret from the users file for the current user. Accepts PUT or POST.',
      operationId: 'disableTOTP',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/profile/totp_recover.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.recoverTOTPHeaders,
    body: ApiModel.recoverTOTPBody,
    response: {
      200: ApiModel.recoverTOTPResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TOTP'],
      summary: 'Recover TOTP',
      description: 'Verifies a recovery code to disable TOTP and finalize login.',
      operationId: 'recoverTOTP',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/profile/totp_saveCode.php', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.totpSaveCodeHeaders,
    response: {
      200: ApiModel.totpSaveCodeResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['TOTP'],
      summary: 'Generate and save a new TOTP recovery code',
      description:
        'Generates a new TOTP recovery code for the authenticated user, stores its hash, and returns the plain text recovery code.',
      operationId: 'totpSaveCode',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/profile/totp_setup.php', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.setupTOTPHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['TOTP'],
      summary: 'Set up TOTP and generate a QR code',
      description:
        'Generates (or retrieves) the TOTP secret for the user and builds a QR code image for scanning.',
      operationId: 'setupTOTP',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/profile/totp_verify.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.verifyTOTPHeaders,
    body: ApiModel.verifyTOTPBody,
    response: { 200: ApiModel.verifyTOTPResponse200, 400: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['TOTP'],
      summary: 'Verify TOTP code',
      description:
        'Verifies a TOTP code and completes login for pending users or validates TOTP for setup verification.',
      operationId: 'verifyTOTP',
      security: [{ cookieAuth: [] }],
    },
  })
  .put('/api/profile/updateUserPanel.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.updateUserPanelHeaders,
    body: ApiModel.updateUserPanelBody,
    response: {
      200: ApiModel.updateUserPanelResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Update user panel settings',
      description:
        'Updates user panel settings. Accessible to authenticated users. Accepts PUT or POST.',
      operationId: 'updateUserPanel',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/profile/uploadPicture.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.uploadProfilePictureHeaders,
    body: ApiModel.uploadProfilePictureBody,
    response: {
      200: ApiModel.uploadProfilePictureResponse200,
      400: t.Void(),
      401: ApiModel.uploadProfilePictureResponse401,
      403: ApiModel.uploadProfilePictureResponse403,
      500: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: "Upload or replace the current user's profile picture",
      description:
        'Accepts a single image file (JPEG, PNG, or GIF) up to 2&nbsp;MB. Requires a valid session cookie and CSRF token.',
      operationId: 'uploadProfilePicture',
      security: [{ cookieAuth: [] }],
    },
  })
  .get('/api/public/siteConfig.php', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Get public site configuration',
      description: 'Returns the public site configuration used by the frontend.',
      operationId: 'getSiteConfig',
    },
  })
  .post('/api/upload/checkExisting.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.checkUploadExistingBody,
    response: {
      200: ApiModel.checkUploadExistingResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Check for existing files before upload',
      description: 'Checks whether the provided relative paths already exist in the target folder.',
      operationId: 'checkUploadExisting',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/upload/removeChunks.php', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.removeChunksBody,
    response: { 200: ApiModel.removeChunksResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Uploads'],
      summary: 'Remove temporary chunk directory',
      description:
        'Deletes the temporary directory used for a chunked upload. Requires a valid CSRF token in the form field.',
      operationId: 'removeChunks',
      security: [{ cookieAuth: [] }],
    },
  })
  .post('/api/upload/upload.php', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.handleUploadHeaders,
    body: ApiModel.handleUploadBody,
    response: {
      200: ApiModel.handleUploadResponse200,
      302: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Upload a file (supports chunked + full uploads)',
      description:
        'Requires a session (cookie) and a CSRF token (header preferred; falls back to form field). Checks user/account flags and folder-level WRITE ACL, then delegates to the model. Returns JSON for chunked uploads; full uploads may redirect after success.',
      operationId: 'handleUpload',
      security: [{ cookieAuth: [] }],
    },
  })
