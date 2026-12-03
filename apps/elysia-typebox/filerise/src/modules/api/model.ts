import { t, type UnwrapSchema } from 'elysia'
import {
  AdminGetConfigAdminSchema,
  AdminGetConfigPublicSchema,
  ShareFolderLinksMapSchema,
  ShareLinksMapSchema,
} from '../../components/schemas'

export const ApiModel = {
  adminGetAclGrantsQuery: t.Object({ user: t.String(), sourceId: t.Optional(t.String()) }),
  adminGetAclGrantsResponse200: t.Object({ grants: t.Optional(t.Object({})) }),
  adminSaveAclGrantsHeaders: t.Object({ 'x-csrf-token': t.String() }),
  adminSaveAclGrantsBody: t.Union([
    t.Object({
      user: t.String({ example: 'johndoe' }),
      sourceId: t.Optional(t.String({ example: 'local' })),
      grants: t.Object({}, { description: 'Map of folder -> capabilities' }),
    }),
    t.Object({
      sourceId: t.Optional(t.String({ example: 'local' })),
      changes: t.Array(t.Object({ user: t.String({ example: 'johndoe' }), grants: t.Object({}) })),
    }),
  ]),
  addUserQuery: t.Object({ setup: t.Optional(t.String()) }),
  addUserHeaders: t.Object({ 'x-csrf-token': t.Optional(t.String()) }),
  addUserBody: t.Object({
    username: t.String({ example: 'johndoe' }),
    password: t.String({ example: 'securepassword' }),
    isAdmin: t.Optional(t.Boolean({ example: true })),
  }),
  addUserResponse200: t.Object({
    success: t.Optional(t.String({ example: 'User added successfully' })),
  }),
  adminChangeUserPasswordHeaders: t.Object({ 'x-csrf-token': t.String() }),
  adminChangeUserPasswordBody: t.Object({
    username: t.String({ example: 'johndoe' }),
    newPassword: t.String({ example: 'newpass123' }),
  }),
  adminClamavTestResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    command: t.Optional(t.String()),
    engine: t.Optional(t.Union([t.String(), t.Null()])),
    details: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  adminDiskUsageDeleteSnapshotHeaders: t.Object({ 'x-csrf-token': t.Optional(t.String()) }),
  adminDiskUsageDeleteSnapshotBody: t.Object({
    sourceId: t.Optional(t.String({ example: 'local' })),
  }),
  adminDiskUsageSummaryQuery: t.Object({
    topFolders: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    topFiles: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    sourceId: t.Optional(t.String()),
  }),
  adminDiskUsageTriggerScanBody: t.Object({ sourceId: t.Optional(t.String({ example: 'local' })) }),
  adminDownloadProBundleHeaders: t.Object({ 'x-csrf-token': t.String() }),
  getAdminConfigResponse200: t.Union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]),
  getUsersResponse200: t.Array(
    t.Object({
      username: t.Optional(t.String({ example: 'johndoe' })),
      role: t.Optional(t.String({ example: 'admin' })),
    }),
  ),
  adminInstallProBundleHeaders: t.Object({ 'x-csrf-token': t.String() }),
  adminInstallProBundleBody: t.Form({ bundle: t.File() }),
  adminOidcTestBody: t.Object({
    providerUrl: t.Optional(t.String({ example: 'https://issuer.example.com' })),
  }),
  readMetadataQuery: t.Object({
    file: t.UnionEnum(['share_links.json', 'share_folder_links.json'], { default: undefined }),
  }),
  readMetadataResponse200: t.Union([ShareLinksMapSchema, ShareFolderLinksMapSchema]),
  removeUserHeaders: t.Object({ 'x-csrf-token': t.String() }),
  removeUserBody: t.Object({ username: t.String({ example: 'johndoe' }) }),
  removeUserResponse200: t.Object({
    success: t.Optional(t.String({ example: 'User removed successfully' })),
  }),
  adminResumableCleanupBody: t.Object({
    all: t.Optional(t.Boolean({ example: true, description: 'Sweep all sources when supported' })),
    purgeAll: t.Optional(
      t.Boolean({ example: true, description: 'Remove all resumable temp folders, ignoring TTL' }),
    ),
    sourceId: t.Optional(
      t.String({ example: 'local', description: 'Optional source id to sweep' }),
    ),
  }),
  adminResumableCleanupResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    checked: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    removed: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
    remaining: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    sources: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  adminSetEncryptionKeyHeaders: t.Object({ 'x-csrf-token': t.String() }),
  adminSetEncryptionKeyBody: t.Object({
    action: t.UnionEnum(['generate', 'clear'], { default: undefined }),
    force: t.Optional(t.Boolean({ example: false })),
  }),
  adminSetLicenseHeaders: t.Object({ 'x-csrf-token': t.String() }),
  adminSetLicenseBody: t.Object({ license: t.String({ example: 'FRPRO-XXXX-XXXX' }) }),
  updateUserPermissionsHeaders: t.Object({ 'x-csrf-token': t.String() }),
  updateUserPermissionsBody: t.Object({
    permissions: t.Array(
      t.Object({
        username: t.Optional(t.String({ example: 'johndoe' })),
        folderOnly: t.Optional(t.Boolean({ example: true })),
        readOnly: t.Optional(t.Boolean({ example: false })),
        disableUpload: t.Optional(t.Boolean({ example: false })),
      }),
    ),
  }),
  updateUserPermissionsResponse200: t.Object({
    success: t.Optional(t.String({ example: 'User permissions updated successfully.' })),
  }),
  adminVirusLogQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'csv'], { default: undefined })),
  }),
  authUserBody: t.Object({
    username: t.String({ example: 'johndoe' }),
    password: t.String({ example: 'secretpassword' }),
    remember_me: t.Optional(t.Boolean({ example: true })),
    totp_code: t.Optional(t.String({ example: '123456' })),
  }),
  authUserResponse200: t.Object({
    status: t.Optional(t.String({ example: 'ok' })),
    success: t.Optional(t.String({ example: 'Login successful' })),
    username: t.Optional(t.String({ example: 'johndoe' })),
    isAdmin: t.Optional(t.Boolean({ example: true })),
  }),
  checkAuthResponse200: t.Union([
    t.Object({
      authenticated: t.Optional(t.Boolean({ example: true })),
      isAdmin: t.Optional(t.Boolean({ example: true })),
      totp_enabled: t.Optional(t.Boolean({ example: false })),
      username: t.Optional(t.String({ example: 'johndoe' })),
      folderOnly: t.Optional(t.Boolean({ example: false })),
    }),
    t.Object({ setup: t.Optional(t.Boolean({ example: true })) }),
  ]),
  loginBasicResponse200: t.Object({
    success: t.Optional(t.String({ example: 'Login successful' })),
  }),
  logoutUserHeaders: t.Object({ 'x-csrf-token': t.Optional(t.String()) }),
  getTokenResponse200: t.Object({
    csrf_token: t.Optional(t.String({ example: '0123456789abcdef...' })),
    share_url: t.Optional(t.String({ example: 'https://yourdomain.com/share.php' })),
  }),
  copyFilesHeaders: t.Object({ 'x-csrf-token': t.String() }),
  copyFilesBody: t.Object({
    source: t.String({ example: 'root' }),
    destination: t.String({ example: 'userA/projects' }),
    files: t.Array(t.String(), { example: ['report.pdf', 'notes.txt'] }),
  }),
  createFileBody: t.Object({
    folder: t.String({ example: 'root' }),
    name: t.String({ example: 'new.txt' }),
  }),
  createShareLinkBody: t.Object({
    folder: t.String({ example: 'root' }),
    file: t.String({ example: 'invoice.pdf' }),
    expirationValue: t.Optional(t.Integer({ maximum: 9007199254740991, example: 60 })),
    expirationUnit: t.Optional(
      t.UnionEnum(['seconds', 'minutes', 'hours', 'days'], {
        example: 'minutes',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ example: '' })),
  }),
  createShareLinkResponse200: t.Object({
    token: t.Optional(t.String({ example: 'abc123' })),
    url: t.Optional(t.String({ example: '/api/file/share.php?token=abc123' })),
    expires: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1700000000 })),
  }),
  deleteFilesHeaders: t.Object({ 'x-csrf-token': t.String() }),
  deleteFilesBody: t.Object({
    folder: t.String({ example: 'root' }),
    files: t.Array(t.String(), { example: ['old.docx', 'draft.md'] }),
  }),
  deleteShareLinkBody: t.Object({ token: t.String({ example: 'abc123' }) }),
  deleteTrashFilesHeaders: t.Object({ 'x-csrf-token': t.String() }),
  deleteTrashFilesBody: t.Union([
    t.Object({ deleteAll: t.Boolean({ example: true }) }),
    t.Object({ files: t.Array(t.String(), { example: ['trash/abc', 'trash/def'] }) }),
  ]),
  downloadFileQuery: t.Object({ folder: t.String(), file: t.String() }),
  downloadZipHeaders: t.Object({ 'x-csrf-token': t.String() }),
  downloadZipBody: t.Object({
    folder: t.String({ example: 'root' }),
    files: t.Array(t.String(), { example: ['a.jpg', 'b.png'] }),
    format: t.Optional(
      t.UnionEnum(['zip', '7z'], {
        example: 'zip',
        description: 'Archive format',
        default: undefined,
      }),
    ),
  }),
  downloadZipResponse200: t.Object({
    ok: t.Optional(t.Boolean({ example: true })),
    token: t.Optional(t.String()),
    statusUrl: t.Optional(t.String()),
    downloadUrl: t.Optional(t.String()),
  }),
  downloadZipFileQuery: t.Object({ k: t.String(), name: t.Optional(t.String()) }),
  extractZipHeaders: t.Object({ 'x-csrf-token': t.String() }),
  extractZipBody: t.Object({
    folder: t.String({ example: 'root' }),
    files: t.Array(t.String(), { example: ['archive.zip', 'archive.7z'] }),
  }),
  getFileListQuery: t.Object({ folder: t.String(), sourceId: t.Optional(t.String()) }),
  getFileTagQuery: t.Object({ sourceId: t.Optional(t.String()) }),
  moveFilesBody: t.Object({
    source: t.String({ example: 'inbox' }),
    destination: t.String({ example: 'archive' }),
    files: t.Array(t.String()),
  }),
  moveFilesResponse401: t.Object({ error: t.Optional(t.String({ example: 'Unauthorized' })) }),
  moveFilesResponse403: t.Object({
    error: t.Optional(t.String({ example: 'Invalid CSRF token.' })),
  }),
  renameFileHeaders: t.Object({ 'x-csrf-token': t.String() }),
  renameFileBody: t.Object({
    folder: t.String({ example: 'root' }),
    oldName: t.String({ example: 'old.pdf' }),
    newName: t.String({ example: 'new.pdf' }),
  }),
  restoreFilesHeaders: t.Object({ 'x-csrf-token': t.String() }),
  restoreFilesBody: t.Object({ files: t.Array(t.String(), { example: ['trash/12345.json'] }) }),
  saveFileHeaders: t.Object({ 'x-csrf-token': t.String() }),
  saveFileBody: t.Object({
    folder: t.String({ example: 'root' }),
    fileName: t.String({ example: 'readme.txt' }),
    content: t.String({ example: 'Hello world' }),
  }),
  saveFileTagHeaders: t.Object({ 'x-csrf-token': t.String() }),
  saveFileTagBody: t.Object({
    folder: t.String({ example: 'root' }),
    file: t.String({ example: 'doc.md' }),
    sourceId: t.Optional(t.String({ example: 'local' })),
    tags: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'work' })),
          color: t.Optional(t.String({ example: '#ff0000' })),
        }),
        {
          example: [
            { name: 'work', color: '#ff0000' },
            { name: 'urgent', color: '#00ff00' },
          ],
        },
      ),
    ),
    deleteGlobal: t.Optional(t.Boolean({ example: false })),
    tagToDelete: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  }),
  shareFileDownloadQuery: t.Object({
    token: t.String(),
    pass: t.Optional(t.String()),
    view: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    inline: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getFileSnippetQuery: t.Object({ folder: t.Optional(t.String()), file: t.String() }),
  getFileSnippetResponse200: t.Object({
    snippet: t.Optional(t.String()),
    truncated: t.Optional(t.Boolean()),
  }),
  getVideoThumbnailQuery: t.Object({ folder: t.String(), file: t.String() }),
  zipStatusQuery: t.Object({ k: t.String() }),
  getFolderCapabilitiesQuery: t.Object({
    folder: t.Optional(t.String()),
    sourceId: t.Optional(t.String()),
  }),
  createFolderHeaders: t.Object({ 'x-csrf-token': t.String() }),
  createFolderBody: t.Object({
    folderName: t.String({ example: 'reports' }),
    parent: t.Optional(
      t.Union([
        t.String({ example: 'root', description: 'Parent folder (default root)' }),
        t.Null(),
      ]),
    ),
  }),
  createShareFolderLinkHeaders: t.Object({ 'x-csrf-token': t.String() }),
  createShareFolderLinkBody: t.Object({
    folder: t.String({ example: 'team/reports' }),
    expirationValue: t.Optional(t.Integer({ maximum: 9007199254740991, example: 60 })),
    expirationUnit: t.Optional(
      t.UnionEnum(['seconds', 'minutes', 'hours', 'days'], {
        example: 'minutes',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ example: '' })),
    allowUpload: t.Optional(t.UnionEnum([0, 1], { example: 0, default: undefined })),
    allowSubfolders: t.Optional(t.UnionEnum([0, 1], { example: 0, default: undefined })),
  }),
  createShareFolderLinkResponse200: t.Object({
    token: t.Optional(t.String({ example: 'sf_abc123' })),
    link: t.Optional(t.String({ example: '/api/folder/shareFolder.php?token=sf_abc123' })),
    expires: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1700000000 })),
  }),
  deleteFolderHeaders: t.Object({ 'x-csrf-token': t.String() }),
  deleteFolderBody: t.Object({
    folder: t.String({ example: 'userA/reports' }),
    sourceId: t.Optional(t.String({ example: 'local' })),
  }),
  deleteShareFolderLinkHeaders: t.Object({ 'x-csrf-token': t.String() }),
  deleteShareFolderLinkBody: t.Object({ token: t.String({ example: 'sf_abc123' }) }),
  downloadSharedFileQuery: t.Object({
    token: t.String(),
    pass: t.Optional(t.String()),
    file: t.Optional(t.String()),
    path: t.Optional(t.String()),
    inline: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  downloadSharedFolderQuery: t.Object({
    token: t.String(),
    pass: t.Optional(t.String()),
    path: t.Optional(t.String()),
  }),
  startFolderEncryptionJobHeaders: t.Object({ 'x-csrf-token': t.String() }),
  startFolderEncryptionJobBody: t.Object({
    folder: t.String({ example: 'team/reports' }),
    mode: t.UnionEnum(['encrypt', 'decrypt'], { default: undefined }),
    totalFiles: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    totalBytes: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  }),
  getFolderEncryptionJobStatusQuery: t.Object({ jobId: t.String() }),
  tickFolderEncryptionJobHeaders: t.Object({ 'x-csrf-token': t.String() }),
  tickFolderEncryptionJobBody: t.Object({
    jobId: t.String({ example: 'a1b2c3d4e5f6' }),
    maxFiles: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  }),
  planFolderEncryptionQuery: t.Object({
    folder: t.Optional(t.String()),
    mode: t.Optional(t.UnionEnum(['encrypt', 'decrypt'], { default: undefined })),
  }),
  getFolderEncryptionQuery: t.Object({ folder: t.Optional(t.String()) }),
  getFolderListQuery: t.Object({
    folder: t.Optional(t.String()),
    sourceId: t.Optional(t.String()),
  }),
  getFolderListResponse200: t.Array(
    t.Object({
      folder: t.Optional(t.String({ example: 'team/reports' })),
      fileCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
      metadataFile: t.Optional(t.String({ example: '/path/to/meta.json' })),
    }),
  ),
  folderIsEmptyQuery: t.Object({
    folder: t.Optional(t.String()),
    sourceId: t.Optional(t.String()),
    deep: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listFolderChildrenQuery: t.Object({
    folder: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 2000 })),
    cursor: t.Optional(t.String()),
  }),
  moveFolderHeaders: t.Object({ 'x-csrf-token': t.String() }),
  moveFolderBody: t.Object({
    source: t.String({ example: 'team/q1' }),
    destination: t.String({ example: 'archive' }),
    mode: t.Optional(t.String({ example: 'move' })),
    sourceId: t.Optional(t.String({ example: 'local' })),
    destSourceId: t.Optional(t.String({ example: 's3-main' })),
  }),
  renameFolderHeaders: t.Object({ 'x-csrf-token': t.String() }),
  renameFolderBody: t.Object({
    oldFolder: t.String({ example: 'team/q1' }),
    newFolder: t.String({ example: 'team/quarter-1' }),
  }),
  saveFolderColorHeaders: t.Object({ 'x-csrf-token': t.String() }),
  saveFolderColorBody: t.Object({
    folder: t.String({ example: 'team/reports' }),
    color: t.Optional(
      t.Union([t.String({ example: '#ff9900', description: 'Empty string clears' }), t.Null()]),
    ),
  }),
  setFolderEncryptionHeaders: t.Object({ 'x-csrf-token': t.String() }),
  setFolderEncryptionBody: t.Object({
    folder: t.String({ example: 'team/reports' }),
    encrypted: t.Boolean({ example: true }),
  }),
  shareFolderQuery: t.Object({
    token: t.String(),
    pass: t.Optional(t.String()),
    path: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  uploadToSharedFolderBody: t.Form({
    token: t.String({ description: 'Share token' }),
    pass: t.Optional(t.String({ description: 'Share password (if required)' })),
    path: t.Optional(t.String({ description: 'Optional subfolder path within the shared folder' })),
    fileToUpload: t.File({ description: 'File to upload' }),
  }),
  getMediaProgressQuery: t.Object({ folder: t.String(), file: t.String() }),
  getViewedMediaMapQuery: t.Object({ folder: t.Optional(t.String()) }),
  updateMediaProgressHeaders: t.Object({ 'x-csrf-token': t.String() }),
  updateMediaProgressBody: t.Object({
    folder: t.String({ example: 'root' }),
    file: t.String({ example: 'video.mp4' }),
    seconds: t.Optional(t.Number({ format: 'float', example: 42.5 })),
    duration: t.Optional(t.Union([t.Number({ format: 'float', example: 3600 }), t.Null()])),
    completed: t.Optional(t.Union([t.Boolean(), t.Null()])),
    clear: t.Optional(t.Boolean({ example: false })),
  }),
  postApiOnlyofficeCallbackPhpQuery: t.Object({ sourceId: t.Optional(t.String()) }),
  getApiOnlyofficeConfigPhpQuery: t.Object({
    folder: t.Optional(t.String()),
    file: t.Optional(t.String()),
    sourceId: t.Optional(t.String()),
  }),
  getApiOnlyofficeSignedDownloadPhpQuery: t.Object({ tok: t.String() }),
  proAuditExportCsvQuery: t.Object({
    folder: t.Optional(t.String()),
    user: t.Optional(t.String()),
    action: t.Optional(t.String()),
    source: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000 })),
  }),
  proAuditListQuery: t.Object({
    folder: t.Optional(t.String()),
    user: t.Optional(t.String()),
    action: t.Optional(t.String()),
    source: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
  }),
  proDiskUsageChildrenQuery: t.Object({
    folder: t.Optional(t.String()),
    sourceId: t.Optional(t.String()),
  }),
  proDiskUsageDeleteFilePermanentHeaders: t.Object({ 'x-csrf-token': t.String() }),
  proDiskUsageDeleteFilePermanentBody: t.Object({
    folder: t.Optional(t.String({ example: 'root' })),
    name: t.String({ example: 'large.zip' }),
    sourceId: t.Optional(t.String({ example: 'local' })),
  }),
  proDiskUsageDeleteFolderRecursiveHeaders: t.Object({ 'x-csrf-token': t.String() }),
  proDiskUsageDeleteFolderRecursiveBody: t.Object({
    folder: t.String({ example: 'team/archive' }),
    sourceId: t.Optional(t.String({ example: 'local' })),
  }),
  proDiskUsageTopFilesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sourceId: t.Optional(t.String()),
  }),
  proGroupsSaveHeaders: t.Object({ 'x-csrf-token': t.String() }),
  proGroupsSaveBody: t.Object({ groups: t.Object({}) }),
  proPortalsGetQuery: t.Object({ slug: t.String() }),
  proPortalsPublicMetaQuery: t.Object({ slug: t.String() }),
  proPortalsSaveHeaders: t.Object({ 'x-csrf-token': t.String() }),
  proPortalsSaveBody: t.Object({ portals: t.Object({}) }),
  proPortalsSubmissionsQuery: t.Object({ slug: t.String() }),
  proPortalsSubmitFormHeaders: t.Object({ 'x-csrf-token': t.String() }),
  proPortalsSubmitFormBody: t.Object({
    slug: t.String({ example: 'client-portal' }),
    form: t.Object({
      name: t.Optional(t.String({ example: 'Jane Doe' })),
      email: t.Optional(t.String({ example: 'jane@example.com' })),
      reference: t.Optional(t.String({ example: 'PO-123' })),
      notes: t.Optional(t.String({ example: 'Please review' })),
    }),
  }),
  proPortalsUploadLogoHeaders: t.Object({ 'x-csrf-token': t.String() }),
  proPortalsUploadLogoBody: t.Form({
    portal_logo: t.File(),
    slug: t.Optional(t.String({ example: 'client-portal' })),
  }),
  proSearchQueryQuery: t.Object({
    q: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sourceId: t.Optional(t.String()),
    force: t.Optional(t.Boolean()),
  }),
  proUploadBrandLogoHeaders: t.Object({ 'x-csrf-token': t.String() }),
  proUploadBrandLogoBody: t.Form({ brand_logo: t.File() }),
  changePasswordHeaders: t.Object({ 'x-csrf-token': t.String() }),
  changePasswordBody: t.Object({
    oldPassword: t.String({ example: 'oldpass123' }),
    newPassword: t.String({ example: 'newpass456' }),
    confirmPassword: t.String({ example: 'newpass456' }),
  }),
  changePasswordResponse200: t.Object({
    success: t.Optional(t.String({ example: 'Password updated successfully.' })),
  }),
  getCurrentUserResponse200: t.Object({
    username: t.String({ example: 'ryan' }),
    isAdmin: t.Boolean(),
    totp_enabled: t.Boolean(),
    profile_picture: t.String({ example: '/api/public/profilePic.php?file=ryan.png' }),
  }),
  getCurrentUserResponse401: t.Object({ error: t.Optional(t.String({ example: 'Unauthorized' })) }),
  getUserPermissionsResponse200: t.Object({}),
  disableTOTPHeaders: t.Object({ 'x-csrf-token': t.String() }),
  disableTOTPResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    message: t.Optional(t.String({ example: 'TOTP disabled successfully.' })),
  }),
  recoverTOTPHeaders: t.Object({ 'x-csrf-token': t.String() }),
  recoverTOTPBody: t.Object({ recovery_code: t.String({ example: 'ABC123DEF456' }) }),
  recoverTOTPResponse200: t.Object({ status: t.Optional(t.String({ example: 'ok' })) }),
  totpSaveCodeHeaders: t.Object({ 'x-csrf-token': t.String() }),
  totpSaveCodeResponse200: t.Object({
    status: t.Optional(t.String({ example: 'ok' })),
    recoveryCode: t.Optional(t.String({ example: 'ABC123DEF456' })),
  }),
  setupTOTPHeaders: t.Object({ 'x-csrf-token': t.String() }),
  verifyTOTPHeaders: t.Object({ 'x-csrf-token': t.String() }),
  verifyTOTPBody: t.Object({ totp_code: t.String({ example: '123456' }) }),
  verifyTOTPResponse200: t.Object({
    status: t.Optional(t.String({ example: 'ok' })),
    message: t.Optional(t.String({ example: 'Login successful' })),
  }),
  updateUserPanelHeaders: t.Object({ 'x-csrf-token': t.String() }),
  updateUserPanelBody: t.Object({ totp_enabled: t.Boolean({ example: false }) }),
  updateUserPanelResponse200: t.Object({
    success: t.Optional(t.String({ example: 'User panel updated: TOTP disabled' })),
  }),
  uploadProfilePictureHeaders: t.Object({ 'x-csrf-token': t.String() }),
  uploadProfilePictureBody: t.Form({
    profile_picture: t.File({ description: 'JPEG, PNG, or GIF image. Max size: 2 MB.' }),
  }),
  uploadProfilePictureResponse200: t.Object({
    success: t.Boolean({ example: true }),
    url: t.String({ example: '/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png' }),
  }),
  uploadProfilePictureResponse401: t.Object({
    error: t.Optional(t.String({ example: 'Unauthorized' })),
  }),
  uploadProfilePictureResponse403: t.Object({
    error: t.Optional(t.String({ example: 'Invalid CSRF token.' })),
  }),
  checkUploadExistingBody: t.Object({
    folder: t.String({ example: 'root' }),
    sourceId: t.Optional(t.String({ example: 'local' })),
    files: t.Array(
      t.Object({
        path: t.String({ example: 'team/reports/report.pdf' }),
        size: t.Optional(
          t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456 }),
        ),
      }),
    ),
  }),
  checkUploadExistingResponse200: t.Object({
    existing: t.Optional(
      t.Array(
        t.Object({
          path: t.Optional(t.String()),
          size: t.Optional(
            t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
          ),
          sameSize: t.Optional(t.Union([t.Boolean(), t.Null()])),
        }),
      ),
    ),
  }),
  removeChunksBody: t.Object({
    folder: t.String({ example: 'resumable_myupload123' }),
    csrf_token: t.String({ description: 'CSRF token for this session' }),
  }),
  removeChunksResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    message: t.Optional(t.String({ example: 'Temporary folder removed.' })),
  }),
  handleUploadHeaders: t.Object({ 'x-csrf-token': t.Optional(t.String()) }),
  handleUploadBody: t.Form({
    fileToUpload: t.File({ description: 'File or chunk payload.' }),
    folder: t.Optional(
      t.String({ example: 'root', description: "Target folder (defaults to 'root' if omitted)." }),
    ),
    csrf_token: t.Optional(t.String({ description: 'CSRF token (form fallback).' })),
    upload_token: t.Optional(
      t.String({ description: 'Legacy alias for CSRF token (accepted by server).' }),
    ),
    resumableChunkNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    resumableTotalChunks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    resumableChunkSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    resumableCurrentChunkSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    resumableTotalSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    resumableType: t.Optional(t.String()),
    resumableIdentifier: t.Optional(t.String()),
    resumableFilename: t.Optional(t.String()),
    resumableRelativePath: t.Optional(t.String()),
  }),
  handleUploadResponse200: t.Union([
    t.Object({
      success: t.Optional(t.String({ example: 'File uploaded successfully' })),
      newFilename: t.Optional(t.String({ example: '5f2d7c123a_example.png' })),
    }),
    t.Object({ status: t.Optional(t.String({ example: 'chunk uploaded' })) }),
    t.Object({
      csrf_expired: t.Optional(t.Boolean({ example: true })),
      csrf_token: t.Optional(t.String({ example: 'b1c2...f9' })),
    }),
  ]),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
