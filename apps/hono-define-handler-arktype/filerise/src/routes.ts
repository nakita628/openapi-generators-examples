import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SimpleSuccessSchema = type({ 'success?': 'boolean' })

export type SimpleSuccess = typeof SimpleSuccessSchema.infer

export const SimpleErrorSchema = type({ 'error?': 'string' })

export type SimpleError = typeof SimpleErrorSchema.infer

export const ShareLinkEntrySchema = type({
  'folder?': 'string',
  'file?': 'string',
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'password?': 'string | null',
  'token?': 'string',
  'sourceId?': 'string',
  'sourceName?': 'string',
})

export type ShareLinkEntry = typeof ShareLinkEntrySchema.infer

export const ShareLinksMapSchema = type({ '[string]': ShareLinkEntrySchema })

export type ShareLinksMap = typeof ShareLinksMapSchema.infer

export const ShareFolderLinkEntrySchema = type({
  'folder?': 'string',
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'password?': 'string | null',
  'allowUpload?': 'number.integer',
  'token?': 'string',
  'sourceId?': 'string',
  'sourceName?': 'string',
})

export type ShareFolderLinkEntry = typeof ShareFolderLinkEntrySchema.infer

export const ShareFolderLinksMapSchema = type({ '[string]': ShareFolderLinkEntrySchema })

export type ShareFolderLinksMap = typeof ShareFolderLinksMapSchema.infer

export const LoginOptionsPublicSchema = type({
  'disableFormLogin?': 'boolean',
  'disableBasicAuth?': 'boolean',
  'disableOIDCLogin?': 'boolean',
})

export type LoginOptionsPublic = typeof LoginOptionsPublicSchema.infer

export const LoginOptionsAdminExtraSchema = type({
  'authBypass?': 'boolean | null',
  'authHeaderName?': 'string | null',
})

export type LoginOptionsAdminExtra = typeof LoginOptionsAdminExtraSchema.infer

export const OIDCConfigPublicSchema = type({ 'providerUrl?': 'string', 'redirectUri?': 'string' })

export type OIDCConfigPublic = typeof OIDCConfigPublicSchema.infer

export const AdminGetConfigPublicSchema = type({
  header_title: 'string',
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: 'string',
  enableWebDAV: 'boolean',
  sharedMaxUploadSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  uploads: type({
    'resumableChunkMb?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(100),
    'resumableTtlHours?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(168),
    '+': 'reject',
  }),
  oidc: OIDCConfigPublicSchema,
})

export type AdminGetConfigPublic = typeof AdminGetConfigPublicSchema.infer

export const AdminGetConfigAdminSchema = type(AdminGetConfigPublicSchema).and(
  type({ 'loginOptions?': type(LoginOptionsPublicSchema).and(LoginOptionsAdminExtraSchema) }),
)

export type AdminGetConfigAdmin = typeof AdminGetConfigAdminSchema.infer

export const AdminUpdateConfigRequestSchema = type({
  'header_title?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'loginOptions?': type({
    'disableFormLogin?': 'boolean',
    'disableBasicAuth?': 'boolean',
    'disableOIDCLogin?': type('boolean').describe('false = OIDC enabled'),
    'authBypass?': 'boolean',
    'authHeaderName?': type('string')
      .and(/^[A-Za-z0-9\\-]+$/)
      .describe('Letters/numbers/dashes only'),
    '+': 'reject',
  }),
  'globalOtpauthUrl?': 'string',
  'enableWebDAV?': 'boolean',
  'sharedMaxUploadSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'uploads?': type({
    'resumableChunkMb?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(100),
    'resumableTtlHours?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(168),
    '+': 'reject',
  }),
  'oidc?': type({
    'providerUrl?': 'string.url',
    'clientId?': 'string',
    'clientSecret?': 'string',
    'redirectUri?': 'string.url',
    'groupClaim?': 'string | null',
    'extraScopes?': 'string | null',
    '+': 'reject',
  }).describe(
    'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
  ),
  '+': 'reject',
})

export type AdminUpdateConfigRequest = typeof AdminUpdateConfigRequestSchema.infer

export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  description: 'Session cookie used for authenticated endpoints',
  name: 'PHPSESSID',
  in: 'cookie',
}
export const CsrfHeaderSecurityScheme = {
  type: 'apiKey',
  description: 'CSRF token header required for state-changing requests',
  name: 'X-CSRF-Token',
  in: 'header',
}

export const MoveFilesRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type({ source: 'string', destination: 'string', files: 'string[]' }),
    },
  },
}

export const UnauthorizedResponse = {
  description: 'Unauthorized (no session)',
  content: { 'application/json': { schema: type({ 'error?': 'string' }) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden (not enough privileges)',
  content: { 'application/json': { schema: type({ 'error?': 'string' }) } },
}

export const getApiAdminAclGetGrantsPhpHandler = defineHandler({
  query: { '~standard': type({ user: 'string', 'sourceId?': 'string' })['~standard'] },
  response: { '~standard': type({ 'grants?': type({}) })['~standard'] },
})

export const postApiAdminAclSaveGrantsPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
})

export const postApiAdminAddUserPhpHandler = defineHandler({
  query: { '~standard': type({ 'setup?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-csrf-token?': 'string' })['~standard'] },
  json: {
    '~standard': type({ username: 'string', password: 'string', 'isAdmin?': 'boolean' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const postApiAdminChangeUserPasswordPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ username: 'string', newPassword: 'string' })['~standard'] },
})

export const postApiAdminClamavTestPhpHandler = defineHandler({
  response: {
    '~standard': type({
      'success?': 'boolean',
      'command?': 'string',
      'engine?': 'string | null',
      'details?': 'string',
      'error?': 'string',
    })['~standard'],
  },
})

export const postApiAdminDiskUsageDeleteSnapshotPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token?': 'string' })['~standard'] },
  json: { '~standard': type({ 'sourceId?': 'string' })['~standard'] },
})

export const getApiAdminDiskUsageSummaryPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'topFolders?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'topFiles?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sourceId?': 'string',
    })['~standard'],
  },
})

export const postApiAdminDiskUsageTriggerScanPhpHandler = defineHandler({
  json: { '~standard': type({ 'sourceId?': 'string' })['~standard'] },
})

export const postApiAdminDownloadProBundlePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
})

export const getApiAdminGetConfigPhpHandler = defineHandler({
  response: {
    '~standard': type(AdminGetConfigPublicSchema).or(AdminGetConfigAdminSchema)['~standard'],
  },
})

export const getApiAdminGetUsersPhpHandler = defineHandler({
  response: {
    '~standard': type(type({ 'username?': 'string', 'role?': 'string' })).array()['~standard'],
  },
})

export const postApiAdminInstallProBundlePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  form: { '~standard': type({ bundle: 'File' })['~standard'] },
})

export const getApiAdminOidcDebugInfoPhpHandler = defineHandler({})

export const postApiAdminOidcTestPhpHandler = defineHandler({
  json: { '~standard': type({ 'providerUrl?': 'string' })['~standard'] },
})

export const getApiAdminReadMetadataPhpHandler = defineHandler({
  query: {
    '~standard': type({ file: "'share_links.json' | 'share_folder_links.json'" })['~standard'],
  },
  response: { '~standard': type(ShareLinksMapSchema).or(ShareFolderLinksMapSchema)['~standard'] },
})

export const deleteApiAdminRemoveUserPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const postApiAdminResumableCleanupPhpHandler = defineHandler({
  json: {
    '~standard': type({
      'all?': type('boolean').describe('Sweep all sources when supported'),
      'purgeAll?': type('boolean').describe('Remove all resumable temp folders, ignoring TTL'),
      'sourceId?': type('string').describe('Optional source id to sweep'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'checked?': 'number.integer',
      'removed?': 'number.integer',
      'remaining?': 'number.integer',
      'sources?': 'number.integer',
    })['~standard'],
  },
})

export const postApiAdminSetEncryptionKeyPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ action: "'generate' | 'clear'", 'force?': 'boolean' })['~standard'] },
})

export const postApiAdminSetLicensePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ license: 'string' })['~standard'] },
})

export const putApiAdminUpdateConfigPhpHandler = defineHandler({
  json: { '~standard': AdminUpdateConfigRequestSchema['~standard'] },
  response: { '~standard': SimpleSuccessSchema['~standard'] },
})

export const putApiAdminUpdateUserPermissionsPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      permissions: type(
        type({
          'username?': 'string',
          'folderOnly?': 'boolean',
          'readOnly?': 'boolean',
          'disableUpload?': 'boolean',
        }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const getApiAdminVirusLogPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'format?': "'json' | 'csv'",
    })['~standard'],
  },
})

export const postApiAuthAuthPhpHandler = defineHandler({
  json: {
    '~standard': type({
      username: 'string',
      password: 'string',
      'remember_me?': 'boolean',
      'totp_code?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': 'string',
      'success?': 'string',
      'username?': 'string',
      'isAdmin?': 'boolean',
    })['~standard'],
  },
})

export const getApiAuthCheckAuthPhpHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'authenticated?': 'boolean',
        'isAdmin?': 'boolean',
        'totp_enabled?': 'boolean',
        'username?': 'string',
        'folderOnly?': 'boolean',
      }),
    ).or(type({ 'setup?': 'boolean' }))['~standard'],
  },
})

export const getApiAuthLoginBasicPhpHandler = defineHandler({
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const postApiAuthLogoutPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token?': 'string' })['~standard'] },
})

export const getApiAuthTokenPhpHandler = defineHandler({
  response: { '~standard': type({ 'csrf_token?': 'string', 'share_url?': 'string' })['~standard'] },
})

export const postApiFileCopyFilesPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ source: 'string', destination: 'string', files: 'string[]' })['~standard'],
  },
})

export const postApiFileCreateFilePhpHandler = defineHandler({
  json: { '~standard': type({ folder: 'string', name: 'string' })['~standard'] },
})

export const postApiFileCreateShareLinkPhpHandler = defineHandler({
  json: {
    '~standard': type({
      folder: 'string',
      file: 'string',
      'expirationValue?': 'number.integer',
      'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
      'password?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'token?': 'string', 'url?': 'string', 'expires?': 'number.integer' })[
      '~standard'
    ],
  },
})

export const postApiFileDeleteFilesPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ folder: 'string', files: 'string[]' })['~standard'] },
})

export const postApiFileDeleteShareLinkPhpHandler = defineHandler({
  form: { '~standard': type({ token: 'string' })['~standard'] },
})

export const postApiFileDeleteTrashFilesPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type(type({ deleteAll: 'boolean' })).or(type({ files: 'string[]' }))['~standard'],
  },
})

export const getApiFileDownloadPhpHandler = defineHandler({
  query: { '~standard': type({ folder: 'string', file: 'string' })['~standard'] },
})

export const postApiFileDownloadZipPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      folder: 'string',
      files: 'string[]',
      'format?': type("'zip' | '7z'").describe('Archive format'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'ok?': 'boolean',
      'token?': 'string',
      'statusUrl?': 'string',
      'downloadUrl?': 'string',
    })['~standard'],
  },
})

export const getApiFileDownloadZipFilePhpHandler = defineHandler({
  query: { '~standard': type({ k: 'string', 'name?': 'string' })['~standard'] },
})

export const postApiFileExtractZipPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ folder: 'string', files: 'string[]' })['~standard'] },
})

export const getApiFileGetFileListPhpHandler = defineHandler({
  query: { '~standard': type({ folder: 'string', 'sourceId?': 'string' })['~standard'] },
})

export const getApiFileGetFileTagPhpHandler = defineHandler({
  query: { '~standard': type({ 'sourceId?': 'string' })['~standard'] },
})

export const getApiFileGetShareLinksPhpHandler = defineHandler({})

export const getApiFileGetTrashItemsPhpHandler = defineHandler({})

export const postApiFileMoveFilesPhpHandler = defineHandler({
  json: {
    '~standard': type({ source: 'string', destination: 'string', files: 'string[]' })['~standard'],
  },
})

export const putApiFileRenameFilePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ folder: 'string', oldName: 'string', newName: 'string' })['~standard'],
  },
})

export const postApiFileRestoreFilesPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ files: 'string[]' })['~standard'] },
})

export const putApiFileSaveFilePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ folder: 'string', fileName: 'string', content: 'string' })['~standard'],
  },
})

export const postApiFileSaveFileTagPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      folder: 'string',
      file: 'string',
      'sourceId?': 'string',
      'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
      'deleteGlobal?': 'boolean',
      'tagToDelete?': 'string | null',
    })['~standard'],
  },
})

export const getApiFileSharePhpHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'pass?': 'string',
      'view?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'inline?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
})

export const getApiFileSnippetPhpHandler = defineHandler({
  query: { '~standard': type({ 'folder?': 'string', file: 'string' })['~standard'] },
  response: { '~standard': type({ 'snippet?': 'string', 'truncated?': 'boolean' })['~standard'] },
})

export const getApiFileThumbnailPhpHandler = defineHandler({
  query: { '~standard': type({ folder: 'string', file: 'string' })['~standard'] },
})

export const getApiFileZipStatusPhpHandler = defineHandler({
  query: { '~standard': type({ k: 'string' })['~standard'] },
})

export const getApiFolderCapabilitiesPhpHandler = defineHandler({
  query: { '~standard': type({ 'folder?': 'string', 'sourceId?': 'string' })['~standard'] },
})

export const postApiFolderCreateFolderPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      folderName: 'string',
      'parent?': type('string | null').describe('Parent folder (default root)'),
    })['~standard'],
  },
})

export const postApiFolderCreateShareFolderLinkPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      folder: 'string',
      'expirationValue?': 'number.integer',
      'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
      'password?': 'string',
      'allowUpload?': '0 | 1',
      'allowSubfolders?': '0 | 1',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'token?': 'string', 'link?': 'string', 'expires?': 'number.integer' })[
      '~standard'
    ],
  },
})

export const postApiFolderDeleteFolderPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ folder: 'string', 'sourceId?': 'string' })['~standard'] },
})

export const postApiFolderDeleteShareFolderLinkPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getApiFolderDownloadSharedFilePhpHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'pass?': 'string',
      'file?': 'string',
      'path?': 'string',
      'inline?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
})

export const getApiFolderDownloadSharedFolderPhpHandler = defineHandler({
  query: {
    '~standard': type({ token: 'string', 'pass?': 'string', 'path?': 'string' })['~standard'],
  },
})

export const postApiFolderEncryptionJobStartPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      folder: 'string',
      mode: "'encrypt' | 'decrypt'",
      'totalFiles?': 'number.integer',
      'totalBytes?': 'number.integer',
    })['~standard'],
  },
})

export const getApiFolderEncryptionJobStatusPhpHandler = defineHandler({
  query: { '~standard': type({ jobId: 'string' })['~standard'] },
})

export const postApiFolderEncryptionJobTickPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ jobId: 'string', 'maxFiles?': 'number.integer' })['~standard'] },
})

export const getApiFolderEncryptionPlanPhpHandler = defineHandler({
  query: {
    '~standard': type({ 'folder?': 'string', 'mode?': "'encrypt' | 'decrypt'" })['~standard'],
  },
})

export const getApiFolderGetFolderColorsPhpHandler = defineHandler({})

export const getApiFolderGetFolderEncryptionPhpHandler = defineHandler({
  query: { '~standard': type({ 'folder?': 'string' })['~standard'] },
})

export const getApiFolderGetFolderListPhpHandler = defineHandler({
  query: { '~standard': type({ 'folder?': 'string', 'sourceId?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'folder?': 'string', 'fileCount?': 'number.integer', 'metadataFile?': 'string' }),
    ).array()['~standard'],
  },
})

export const getApiFolderGetShareFolderLinksPhpHandler = defineHandler({})

export const getApiFolderIsEmptyPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'folder?': 'string',
      'sourceId?': 'string',
      'deep?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiFolderListChildrenPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'folder?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'cursor?': 'string',
    })['~standard'],
  },
})

export const postApiFolderMoveFolderPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      source: 'string',
      destination: 'string',
      'mode?': 'string',
      'sourceId?': 'string',
      'destSourceId?': 'string',
    })['~standard'],
  },
})

export const postApiFolderRenameFolderPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ oldFolder: 'string', newFolder: 'string' })['~standard'] },
})

export const postApiFolderSaveFolderColorPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      folder: 'string',
      'color?': type('string | null').describe('Empty string clears'),
    })['~standard'],
  },
})

export const postApiFolderSetFolderEncryptionPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ folder: 'string', encrypted: 'boolean' })['~standard'] },
})

export const getApiFolderShareFolderPhpHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'pass?': 'string',
      'path?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
})

export const postApiFolderUploadToSharedFolderPhpHandler = defineHandler({
  form: {
    '~standard': type({
      token: type('string').describe('Share token'),
      'pass?': type('string').describe('Share password (if required)'),
      'path?': type('string').describe('Optional subfolder path within the shared folder'),
      fileToUpload: type('File').describe('File to upload'),
    })['~standard'],
  },
})

export const getApiMediaGetProgressPhpHandler = defineHandler({
  query: { '~standard': type({ folder: 'string', file: 'string' })['~standard'] },
})

export const getApiMediaGetViewedMapPhpHandler = defineHandler({
  query: { '~standard': type({ 'folder?': 'string' })['~standard'] },
})

export const postApiMediaUpdateProgressPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      folder: 'string',
      file: 'string',
      'seconds?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'duration?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      ).or('null'),
      'completed?': 'boolean | null',
      'clear?': 'boolean',
    })['~standard'],
  },
})

export const postApiOnlyofficeCallbackPhpHandler = defineHandler({
  query: { '~standard': type({ 'sourceId?': 'string' })['~standard'] },
})

export const getApiOnlyofficeConfigPhpHandler = defineHandler({
  query: {
    '~standard': type({ 'folder?': 'string', 'file?': 'string', 'sourceId?': 'string' })[
      '~standard'
    ],
  },
})

export const getApiOnlyofficeSignedDownloadPhpHandler = defineHandler({
  query: { '~standard': type({ tok: 'string' })['~standard'] },
})

export const getApiOnlyofficeStatusPhpHandler = defineHandler({})

export const getApiProAuditExportCsvPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'folder?': 'string',
      'user?': 'string',
      'action?': 'string',
      'source?': 'string',
      'storage?': 'string',
      'from?': 'string',
      'to?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
    })['~standard'],
  },
})

export const getApiProAuditListPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'folder?': 'string',
      'user?': 'string',
      'action?': 'string',
      'source?': 'string',
      'storage?': 'string',
      'from?': 'string',
      'to?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
})

export const getApiProDiskUsageChildrenPhpHandler = defineHandler({
  query: { '~standard': type({ 'folder?': 'string', 'sourceId?': 'string' })['~standard'] },
})

export const postApiProDiskUsageDeleteFilePermanentPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'folder?': 'string', name: 'string', 'sourceId?': 'string' })['~standard'],
  },
})

export const postApiProDiskUsageDeleteFolderRecursivePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ folder: 'string', 'sourceId?': 'string' })['~standard'] },
})

export const getApiProDiskUsageTopFilesPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'sourceId?': 'string',
    })['~standard'],
  },
})

export const getApiProGroupsListPhpHandler = defineHandler({})

export const postApiProGroupsSavePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ groups: type({}) })['~standard'] },
})

export const getApiProPortalsGetPhpHandler = defineHandler({
  query: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getApiProPortalsListPhpHandler = defineHandler({})

export const getApiProPortalsPublicMetaPhpHandler = defineHandler({
  query: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postApiProPortalsSavePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ portals: type({}) })['~standard'] },
})

export const getApiProPortalsSubmissionsPhpHandler = defineHandler({
  query: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postApiProPortalsSubmitFormPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      slug: 'string',
      form: type({
        'name?': 'string',
        'email?': 'string',
        'reference?': 'string',
        'notes?': 'string',
      }),
    })['~standard'],
  },
})

export const postApiProPortalsUploadLogoPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  form: { '~standard': type({ portal_logo: 'File', 'slug?': 'string' })['~standard'] },
})

export const getApiProSearchQueryPhpHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'sourceId?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiProUploadBrandLogoPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  form: { '~standard': type({ brand_logo: 'File' })['~standard'] },
})

export const postApiProfileChangePasswordPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ oldPassword: 'string', newPassword: 'string', confirmPassword: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const getApiProfileGetCurrentUserPhpHandler = defineHandler({
  response: {
    '~standard': type({
      username: 'string',
      isAdmin: 'boolean',
      totp_enabled: 'boolean',
      profile_picture: 'string',
    })['~standard'],
  },
})

export const getApiProfileGetUserPermissionsPhpHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiProfileTotpDisablePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean', 'message?': 'string' })['~standard'] },
})

export const postApiProfileTotpRecoverPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ recovery_code: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const postApiProfileTotpSaveCodePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': 'string', 'recoveryCode?': 'string' })['~standard'] },
})

export const getApiProfileTotpSetupPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
})

export const postApiProfileTotpVerifyPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ totp_code: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': 'string', 'message?': 'string' })['~standard'] },
})

export const putApiProfileUpdateUserPanelPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  json: { '~standard': type({ totp_enabled: 'boolean' })['~standard'] },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const postApiProfileUploadPicturePhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token': 'string' })['~standard'] },
  form: {
    '~standard': type({
      profile_picture: type('File').describe('JPEG, PNG, or GIF image. Max size: 2 MB.'),
    })['~standard'],
  },
  response: { '~standard': type({ success: 'boolean', url: 'string' })['~standard'] },
})

export const getApiPublicSiteConfigPhpHandler = defineHandler({})

export const postApiUploadCheckExistingPhpHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiUploadRemoveChunksPhpHandler = defineHandler({
  form: {
    '~standard': type({
      folder: 'string',
      csrf_token: type('string').describe('CSRF token for this session'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean', 'message?': 'string' })['~standard'] },
})

export const postApiUploadUploadPhpHandler = defineHandler({
  header: { '~standard': type({ 'x-csrf-token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      fileToUpload: type('File').describe('File or chunk payload.'),
      'folder?': type('string').describe("Target folder (defaults to 'root' if omitted)."),
      'csrf_token?': type('string').describe('CSRF token (form fallback).'),
      'upload_token?': type('string').describe('Legacy alias for CSRF token (accepted by server).'),
      'resumableChunkNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resumableTotalChunks?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resumableChunkSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resumableCurrentChunkSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resumableTotalSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resumableType?': 'string',
      'resumableIdentifier?': 'string',
      'resumableFilename?': 'string',
      'resumableRelativePath?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type({ 'success?': 'string', 'newFilename?': 'string' })).or(
        type({ 'status?': 'string' }),
      ),
    ).or(type({ 'csrf_expired?': 'boolean', 'csrf_token?': 'string' }))['~standard'],
  },
})
