import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SimpleSuccessSchema = v.partial(
  v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
)

export type SimpleSuccess = v.InferOutput<typeof SimpleSuccessSchema>

export const SimpleErrorSchema = v.partial(
  v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Something went wrong'] })) }),
)

export type SimpleError = v.InferOutput<typeof SimpleErrorSchema>

export const ShareLinkEntrySchema = v.partial(
  v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    file: v.pipe(v.string(), v.metadata({ examples: ['invoice.pdf'] })),
    expires: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1735689600] }),
    ),
    password: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['***'] })),
    token: v.pipe(v.string(), v.metadata({ examples: ['0123456789abcdef0123456789abcdef'] })),
    sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })),
    sourceName: v.pipe(v.string(), v.metadata({ examples: ['Local'] })),
  }),
)

export type ShareLinkEntry = v.InferOutput<typeof ShareLinkEntrySchema>

export const ShareLinksMapSchema = v.record(v.string(), ShareLinkEntrySchema)

export type ShareLinksMap = v.InferOutput<typeof ShareLinksMapSchema>

export const ShareFolderLinkEntrySchema = v.partial(
  v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['shared/reports'] })),
    expires: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1735689600] }),
    ),
    password: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['***'] })),
    allowUpload: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    token: v.pipe(v.string(), v.metadata({ examples: ['0123456789abcdef0123456789abcdef'] })),
    sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })),
    sourceName: v.pipe(v.string(), v.metadata({ examples: ['Local'] })),
  }),
)

export type ShareFolderLinkEntry = v.InferOutput<typeof ShareFolderLinkEntrySchema>

export const ShareFolderLinksMapSchema = v.record(v.string(), ShareFolderLinkEntrySchema)

export type ShareFolderLinksMap = v.InferOutput<typeof ShareFolderLinksMapSchema>

export const LoginOptionsPublicSchema = v.partial(
  v.object({
    disableFormLogin: v.boolean(),
    disableBasicAuth: v.boolean(),
    disableOIDCLogin: v.boolean(),
  }),
)

export type LoginOptionsPublic = v.InferOutput<typeof LoginOptionsPublicSchema>

export const LoginOptionsAdminExtraSchema = v.partial(
  v.object({
    authBypass: v.nullable(v.boolean()),
    authHeaderName: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['X-Remote-User'] })),
  }),
)

export type LoginOptionsAdminExtra = v.InferOutput<typeof LoginOptionsAdminExtraSchema>

export const OIDCConfigPublicSchema = v.partial(
  v.object({
    providerUrl: v.pipe(v.string(), v.metadata({ examples: ['https://accounts.example.com'] })),
    redirectUri: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://your.filerise.app/callback'] }),
    ),
  }),
)

export type OIDCConfigPublic = v.InferOutput<typeof OIDCConfigPublicSchema>

export const AdminGetConfigPublicSchema = v.object({
  header_title: v.pipe(v.string(), v.metadata({ examples: ['FileRise'] })),
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: v.string(),
  enableWebDAV: v.boolean(),
  sharedMaxUploadSize: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  uploads: v.partial(
    v.strictObject({
      resumableChunkMb: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0.5),
          v.maxValue(100),
        ),
        v.metadata({ examples: [1.5] }),
      ),
      resumableTtlHours: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0.5),
          v.maxValue(168),
        ),
        v.metadata({ examples: [6] }),
      ),
    }),
  ),
  oidc: OIDCConfigPublicSchema,
})

export type AdminGetConfigPublic = v.InferOutput<typeof AdminGetConfigPublicSchema>

export const AdminGetConfigAdminSchema = v.intersect([
  AdminGetConfigPublicSchema,
  v.partial(
    v.object({
      loginOptions: v.intersect([LoginOptionsPublicSchema, LoginOptionsAdminExtraSchema]),
    }),
  ),
])

export type AdminGetConfigAdmin = v.InferOutput<typeof AdminGetConfigAdminSchema>

export const AdminUpdateConfigRequestSchema = v.partial(
  v.strictObject({
    header_title: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.metadata({ examples: ['FileRise'] }),
    ),
    loginOptions: v.partial(
      v.strictObject({
        disableFormLogin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        disableBasicAuth: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        disableOIDCLogin: v.pipe(
          v.boolean(),
          v.description('false = OIDC enabled'),
          v.metadata({ examples: [true] }),
        ),
        authBypass: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        authHeaderName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9\\-]+$/)),
          v.description('Letters/numbers/dashes only'),
          v.metadata({ examples: ['X-Remote-User'] }),
        ),
      }),
    ),
    globalOtpauthUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['otpauth://totp/{label}?secret={secret}&issuer=FileRise'] }),
    ),
    enableWebDAV: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    sharedMaxUploadSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.metadata({ examples: [52428800] }),
    ),
    uploads: v.partial(
      v.strictObject({
        resumableChunkMb: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0.5),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1.5] }),
        ),
        resumableTtlHours: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0.5),
            v.maxValue(168),
          ),
          v.metadata({ examples: [6] }),
        ),
      }),
    ),
    oidc: v.pipe(
      v.partial(
        v.strictObject({
          providerUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://issuer.example.com'] }),
          ),
          clientId: v.pipe(v.string(), v.metadata({ examples: ['my-client-id'] })),
          clientSecret: v.pipe(v.string(), v.metadata({ examples: ['***'], writeOnly: true })),
          redirectUri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://app.example.com/auth/callback'] }),
          ),
          groupClaim: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['groups'] })),
          extraScopes: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['groups'] })),
        }),
      ),
      v.description(
        'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
      ),
    ),
  }),
)

export type AdminUpdateConfigRequest = v.InferOutput<typeof AdminUpdateConfigRequestSchema>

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
      schema: v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['inbox'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        files: v.array(v.string()),
      }),
    },
  },
}

export const UnauthorizedResponse = {
  description: 'Unauthorized (no session)',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })) }),
      ),
    },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden (not enough privileges)',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Invalid CSRF token.'] })) }),
      ),
    },
  },
}

export const getApiAdminAclGetGrantsPhpHandler = defineHandler({
  query: v.object({ user: v.string(), sourceId: v.optional(v.string()) }),
  response: v.partial(v.object({ grants: v.object({}) })),
})

export const postApiAdminAclSaveGrantsPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.union([
    v.object({
      user: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      grants: v.pipe(v.object({}), v.description('Map of folder -> capabilities')),
    }),
    v.object({
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      changes: v.array(
        v.object({
          user: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
          grants: v.object({}),
        }),
      ),
    }),
  ]),
})

export const postApiAdminAddUserPhpHandler = defineHandler({
  query: v.partial(v.object({ setup: v.string() })),
  header: v.partial(v.object({ 'x-csrf-token': v.string() })),
  json: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
    password: v.pipe(v.string(), v.metadata({ examples: ['securepassword'] })),
    isAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.string(), v.metadata({ examples: ['User added successfully'] })),
    }),
  ),
})

export const postApiAdminChangeUserPasswordPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
    newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass123'] })),
  }),
})

export const postApiAdminClamavTestPhpHandler = defineHandler({
  response: v.partial(
    v.object({
      success: v.boolean(),
      command: v.string(),
      engine: v.nullable(v.string()),
      details: v.string(),
      error: v.string(),
    }),
  ),
})

export const postApiAdminDiskUsageDeleteSnapshotPhpHandler = defineHandler({
  header: v.partial(v.object({ 'x-csrf-token': v.string() })),
  json: v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
})

export const getApiAdminDiskUsageSummaryPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      topFolders: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      topFiles: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      sourceId: v.string(),
    }),
  ),
})

export const postApiAdminDiskUsageTriggerScanPhpHandler = defineHandler({
  json: v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
})

export const postApiAdminDownloadProBundlePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
})

export const getApiAdminGetConfigPhpHandler = defineHandler({
  response: v.union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]),
})

export const getApiAdminGetUsersPhpHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
      }),
    ),
  ),
})

export const postApiAdminInstallProBundlePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  form: v.object({ bundle: v.file() }),
})

export const getApiAdminOidcDebugInfoPhpHandler = defineHandler({})

export const postApiAdminOidcTestPhpHandler = defineHandler({
  json: v.partial(
    v.object({
      providerUrl: v.pipe(v.string(), v.metadata({ examples: ['https://issuer.example.com'] })),
    }),
  ),
})

export const getApiAdminReadMetadataPhpHandler = defineHandler({
  query: v.object({ file: v.picklist(['share_links.json', 'share_folder_links.json']) }),
  response: v.union([ShareLinksMapSchema, ShareFolderLinksMapSchema]),
})

export const deleteApiAdminRemoveUserPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })) }),
  response: v.partial(
    v.object({
      success: v.pipe(v.string(), v.metadata({ examples: ['User removed successfully'] })),
    }),
  ),
})

export const postApiAdminResumableCleanupPhpHandler = defineHandler({
  json: v.partial(
    v.object({
      all: v.pipe(
        v.boolean(),
        v.description('Sweep all sources when supported'),
        v.metadata({ examples: [true] }),
      ),
      purgeAll: v.pipe(
        v.boolean(),
        v.description('Remove all resumable temp folders, ignoring TTL'),
        v.metadata({ examples: [true] }),
      ),
      sourceId: v.pipe(
        v.string(),
        v.description('Optional source id to sweep'),
        v.metadata({ examples: ['local'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      checked: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
      removed: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
      remaining: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      sources: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiAdminSetEncryptionKeyPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    action: v.picklist(['generate', 'clear']),
    force: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  }),
})

export const postApiAdminSetLicensePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ license: v.pipe(v.string(), v.metadata({ examples: ['FRPRO-XXXX-XXXX'] })) }),
})

export const putApiAdminUpdateConfigPhpHandler = defineHandler({
  json: AdminUpdateConfigRequestSchema,
  response: SimpleSuccessSchema,
})

export const putApiAdminUpdateUserPermissionsPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    permissions: v.array(
      v.partial(
        v.object({
          username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
          folderOnly: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          readOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          disableUpload: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(
        v.string(),
        v.metadata({ examples: ['User permissions updated successfully.'] }),
      ),
    }),
  ),
})

export const getApiAdminVirusLogPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      format: v.picklist(['json', 'csv']),
    }),
  ),
})

export const postApiAuthAuthPhpHandler = defineHandler({
  json: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
    password: v.pipe(v.string(), v.metadata({ examples: ['secretpassword'] })),
    remember_me: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
    totp_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123456'] }))),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      success: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
      username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
      isAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
})

export const getApiAuthCheckAuthPhpHandler = defineHandler({
  response: v.union([
    v.partial(
      v.object({
        authenticated: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        totp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        folderOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
    v.partial(v.object({ setup: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
  ]),
})

export const getApiAuthLoginBasicPhpHandler = defineHandler({
  response: v.partial(
    v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })) }),
  ),
})

export const postApiAuthLogoutPhpHandler = defineHandler({
  header: v.partial(v.object({ 'x-csrf-token': v.string() })),
})

export const getApiAuthTokenPhpHandler = defineHandler({
  response: v.partial(
    v.object({
      csrf_token: v.pipe(v.string(), v.metadata({ examples: ['0123456789abcdef...'] })),
      share_url: v.pipe(v.string(), v.metadata({ examples: ['https://yourdomain.com/share.php'] })),
    }),
  ),
})

export const postApiFileCopyFilesPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    source: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    destination: v.pipe(v.string(), v.metadata({ examples: ['userA/projects'] })),
    files: v.pipe(v.array(v.string()), v.metadata({ examples: [['report.pdf', 'notes.txt']] })),
  }),
})

export const postApiFileCreateFilePhpHandler = defineHandler({
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['new.txt'] })),
  }),
})

export const postApiFileCreateShareLinkPhpHandler = defineHandler({
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    file: v.pipe(v.string(), v.metadata({ examples: ['invoice.pdf'] })),
    expirationValue: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
    ),
    expirationUnit: v.optional(
      v.pipe(
        v.picklist(['seconds', 'minutes', 'hours', 'days']),
        v.metadata({ examples: ['minutes'] }),
      ),
    ),
    password: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
  }),
  response: v.partial(
    v.object({
      token: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['/api/file/share.php?token=abc123'] })),
      expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1700000000] })),
    }),
  ),
})

export const postApiFileDeleteFilesPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    files: v.pipe(v.array(v.string()), v.metadata({ examples: [['old.docx', 'draft.md']] })),
  }),
})

export const postApiFileDeleteShareLinkPhpHandler = defineHandler({
  form: v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
})

export const postApiFileDeleteTrashFilesPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.union([
    v.object({ deleteAll: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
    v.object({
      files: v.pipe(v.array(v.string()), v.metadata({ examples: [['trash/abc', 'trash/def']] })),
    }),
  ]),
})

export const getApiFileDownloadPhpHandler = defineHandler({
  query: v.object({ folder: v.string(), file: v.string() }),
})

export const postApiFileDownloadZipPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    files: v.pipe(v.array(v.string()), v.metadata({ examples: [['a.jpg', 'b.png']] })),
    format: v.optional(
      v.pipe(
        v.picklist(['zip', '7z']),
        v.description('Archive format'),
        v.metadata({ examples: ['zip'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      ok: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      token: v.string(),
      statusUrl: v.string(),
      downloadUrl: v.string(),
    }),
  ),
})

export const getApiFileDownloadZipFilePhpHandler = defineHandler({
  query: v.object({ k: v.string(), name: v.optional(v.string()) }),
})

export const postApiFileExtractZipPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    files: v.pipe(v.array(v.string()), v.metadata({ examples: [['archive.zip', 'archive.7z']] })),
  }),
})

export const getApiFileGetFileListPhpHandler = defineHandler({
  query: v.object({ folder: v.string(), sourceId: v.optional(v.string()) }),
})

export const getApiFileGetFileTagPhpHandler = defineHandler({
  query: v.partial(v.object({ sourceId: v.string() })),
})

export const getApiFileGetShareLinksPhpHandler = defineHandler({})

export const getApiFileGetTrashItemsPhpHandler = defineHandler({})

export const postApiFileMoveFilesPhpHandler = defineHandler({
  json: v.object({
    source: v.pipe(v.string(), v.metadata({ examples: ['inbox'] })),
    destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
    files: v.array(v.string()),
  }),
})

export const putApiFileRenameFilePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    oldName: v.pipe(v.string(), v.metadata({ examples: ['old.pdf'] })),
    newName: v.pipe(v.string(), v.metadata({ examples: ['new.pdf'] })),
  }),
})

export const postApiFileRestoreFilesPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    files: v.pipe(v.array(v.string()), v.metadata({ examples: [['trash/12345.json']] })),
  }),
})

export const putApiFileSaveFilePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    fileName: v.pipe(v.string(), v.metadata({ examples: ['readme.txt'] })),
    content: v.pipe(v.string(), v.metadata({ examples: ['Hello world'] })),
  }),
})

export const postApiFileSaveFileTagPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    file: v.pipe(v.string(), v.metadata({ examples: ['doc.md'] })),
    sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
    tags: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['work'] })),
              color: v.pipe(v.string(), v.metadata({ examples: ['#ff0000'] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              { name: 'work', color: '#ff0000' },
              { name: 'urgent', color: '#00ff00' },
            ],
          ],
        }),
      ),
    ),
    deleteGlobal: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    tagToDelete: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
  }),
})

export const getApiFileSharePhpHandler = defineHandler({
  query: v.object({
    token: v.string(),
    pass: v.optional(v.string()),
    view: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1)]),
      ),
    ),
    inline: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1)]),
      ),
    ),
  }),
})

export const getApiFileSnippetPhpHandler = defineHandler({
  query: v.object({ folder: v.optional(v.string()), file: v.string() }),
  response: v.partial(v.object({ snippet: v.string(), truncated: v.boolean() })),
})

export const getApiFileThumbnailPhpHandler = defineHandler({
  query: v.object({ folder: v.string(), file: v.string() }),
})

export const getApiFileZipStatusPhpHandler = defineHandler({ query: v.object({ k: v.string() }) })

export const getApiFolderCapabilitiesPhpHandler = defineHandler({
  query: v.partial(v.object({ folder: v.string(), sourceId: v.string() })),
})

export const postApiFolderCreateFolderPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folderName: v.pipe(v.string(), v.metadata({ examples: ['reports'] })),
    parent: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Parent folder (default root)'),
        v.metadata({ examples: ['root'] }),
      ),
    ),
  }),
})

export const postApiFolderCreateShareFolderLinkPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
    expirationValue: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
    ),
    expirationUnit: v.optional(
      v.pipe(
        v.picklist(['seconds', 'minutes', 'hours', 'days']),
        v.metadata({ examples: ['minutes'] }),
      ),
    ),
    password: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
    allowUpload: v.optional(
      v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [0] })),
    ),
    allowSubfolders: v.optional(
      v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [0] })),
    ),
  }),
  response: v.partial(
    v.object({
      token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })),
      link: v.pipe(
        v.string(),
        v.metadata({ examples: ['/api/folder/shareFolder.php?token=sf_abc123'] }),
      ),
      expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1700000000] })),
    }),
  ),
})

export const postApiFolderDeleteFolderPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['userA/reports'] })),
    sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
  }),
})

export const postApiFolderDeleteShareFolderLinkPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })) }),
})

export const getApiFolderDownloadSharedFilePhpHandler = defineHandler({
  query: v.object({
    token: v.string(),
    pass: v.optional(v.string()),
    file: v.optional(v.string()),
    path: v.optional(v.string()),
    inline: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1)]),
      ),
    ),
  }),
})

export const getApiFolderDownloadSharedFolderPhpHandler = defineHandler({
  query: v.object({
    token: v.string(),
    pass: v.optional(v.string()),
    path: v.optional(v.string()),
  }),
})

export const postApiFolderEncryptionJobStartPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
    mode: v.picklist(['encrypt', 'decrypt']),
    totalFiles: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] }))),
    totalBytes: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] }))),
  }),
})

export const getApiFolderEncryptionJobStatusPhpHandler = defineHandler({
  query: v.object({ jobId: v.string() }),
})

export const postApiFolderEncryptionJobTickPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    jobId: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4e5f6'] })),
    maxFiles: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] }))),
  }),
})

export const getApiFolderEncryptionPlanPhpHandler = defineHandler({
  query: v.partial(v.object({ folder: v.string(), mode: v.picklist(['encrypt', 'decrypt']) })),
})

export const getApiFolderGetFolderColorsPhpHandler = defineHandler({})

export const getApiFolderGetFolderEncryptionPhpHandler = defineHandler({
  query: v.partial(v.object({ folder: v.string() })),
})

export const getApiFolderGetFolderListPhpHandler = defineHandler({
  query: v.partial(v.object({ folder: v.string(), sourceId: v.string() })),
  response: v.array(
    v.partial(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        fileCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        metadataFile: v.pipe(v.string(), v.metadata({ examples: ['/path/to/meta.json'] })),
      }),
    ),
  ),
})

export const getApiFolderGetShareFolderLinksPhpHandler = defineHandler({})

export const getApiFolderIsEmptyPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      folder: v.string(),
      sourceId: v.string(),
      deep: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      depth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getApiFolderListChildrenPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      folder: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2000),
      ),
      cursor: v.string(),
    }),
  ),
})

export const postApiFolderMoveFolderPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    source: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
    destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
    mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['move'] }))),
    sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
    destSourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['s3-main'] }))),
  }),
})

export const postApiFolderRenameFolderPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    oldFolder: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
    newFolder: v.pipe(v.string(), v.metadata({ examples: ['team/quarter-1'] })),
  }),
})

export const postApiFolderSaveFolderColorPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
    color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Empty string clears'),
        v.metadata({ examples: ['#ff9900'] }),
      ),
    ),
  }),
})

export const postApiFolderSetFolderEncryptionPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
    encrypted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const getApiFolderShareFolderPhpHandler = defineHandler({
  query: v.object({
    token: v.string(),
    pass: v.optional(v.string()),
    path: v.optional(v.string()),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
})

export const postApiFolderUploadToSharedFolderPhpHandler = defineHandler({
  form: v.object({
    token: v.pipe(v.string(), v.description('Share token')),
    pass: v.optional(v.pipe(v.string(), v.description('Share password (if required)'))),
    path: v.optional(
      v.pipe(v.string(), v.description('Optional subfolder path within the shared folder')),
    ),
    fileToUpload: v.pipe(v.file(), v.description('File to upload')),
  }),
})

export const getApiMediaGetProgressPhpHandler = defineHandler({
  query: v.object({ folder: v.string(), file: v.string() }),
})

export const getApiMediaGetViewedMapPhpHandler = defineHandler({
  query: v.partial(v.object({ folder: v.string() })),
})

export const postApiMediaUpdateProgressPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    file: v.pipe(v.string(), v.metadata({ examples: ['video.mp4'] })),
    seconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [42.5] }),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.metadata({ examples: [3600] }),
      ),
    ),
    completed: v.optional(v.nullable(v.boolean())),
    clear: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  }),
})

export const postApiOnlyofficeCallbackPhpHandler = defineHandler({
  query: v.partial(v.object({ sourceId: v.string() })),
})

export const getApiOnlyofficeConfigPhpHandler = defineHandler({
  query: v.partial(v.object({ folder: v.string(), file: v.string(), sourceId: v.string() })),
})

export const getApiOnlyofficeSignedDownloadPhpHandler = defineHandler({
  query: v.object({ tok: v.string() }),
})

export const getApiOnlyofficeStatusPhpHandler = defineHandler({})

export const getApiProAuditExportCsvPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      folder: v.string(),
      user: v.string(),
      action: v.string(),
      source: v.string(),
      storage: v.string(),
      from: v.string(),
      to: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(5000),
      ),
    }),
  ),
})

export const getApiProAuditListPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      folder: v.string(),
      user: v.string(),
      action: v.string(),
      source: v.string(),
      storage: v.string(),
      from: v.string(),
      to: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    }),
  ),
})

export const getApiProDiskUsageChildrenPhpHandler = defineHandler({
  query: v.partial(v.object({ folder: v.string(), sourceId: v.string() })),
})

export const postApiProDiskUsageDeleteFilePermanentPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['root'] }))),
    name: v.pipe(v.string(), v.metadata({ examples: ['large.zip'] })),
    sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
  }),
})

export const postApiProDiskUsageDeleteFolderRecursivePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['team/archive'] })),
    sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
  }),
})

export const getApiProDiskUsageTopFilesPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      sourceId: v.string(),
    }),
  ),
})

export const getApiProGroupsListPhpHandler = defineHandler({})

export const postApiProGroupsSavePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ groups: v.object({}) }),
})

export const getApiProPortalsGetPhpHandler = defineHandler({
  query: v.object({ slug: v.string() }),
})

export const getApiProPortalsListPhpHandler = defineHandler({})

export const getApiProPortalsPublicMetaPhpHandler = defineHandler({
  query: v.object({ slug: v.string() }),
})

export const postApiProPortalsSavePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ portals: v.object({}) }),
})

export const getApiProPortalsSubmissionsPhpHandler = defineHandler({
  query: v.object({ slug: v.string() }),
})

export const postApiProPortalsSubmitFormPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    slug: v.pipe(v.string(), v.metadata({ examples: ['client-portal'] })),
    form: v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
        email: v.pipe(v.string(), v.metadata({ examples: ['jane@example.com'] })),
        reference: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
        notes: v.pipe(v.string(), v.metadata({ examples: ['Please review'] })),
      }),
    ),
  }),
})

export const postApiProPortalsUploadLogoPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  form: v.object({
    portal_logo: v.file(),
    slug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['client-portal'] }))),
  }),
})

export const getApiProSearchQueryPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      q: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      sourceId: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postApiProUploadBrandLogoPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  form: v.object({ brand_logo: v.file() }),
})

export const postApiProfileChangePasswordPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({
    oldPassword: v.pipe(v.string(), v.metadata({ examples: ['oldpass123'] })),
    newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
    confirmPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.string(), v.metadata({ examples: ['Password updated successfully.'] })),
    }),
  ),
})

export const getApiProfileGetCurrentUserPhpHandler = defineHandler({
  response: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['ryan'] })),
    isAdmin: v.boolean(),
    totp_enabled: v.boolean(),
    profile_picture: v.pipe(
      v.string(),
      v.metadata({ examples: ['/api/public/profilePic.php?file=ryan.png'] }),
    ),
  }),
})

export const getApiProfileGetUserPermissionsPhpHandler = defineHandler({ response: v.object({}) })

export const putApiProfileTotpDisablePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['TOTP disabled successfully.'] })),
    }),
  ),
})

export const postApiProfileTotpRecoverPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ recovery_code: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })) }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
})

export const postApiProfileTotpSaveCodePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  response: v.partial(
    v.object({
      status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      recoveryCode: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })),
    }),
  ),
})

export const getApiProfileTotpSetupPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
})

export const postApiProfileTotpVerifyPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ totp_code: v.pipe(v.string(), v.metadata({ examples: ['123456'] })) }),
  response: v.partial(
    v.object({
      status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
    }),
  ),
})

export const putApiProfileUpdateUserPanelPhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  json: v.object({ totp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }),
  response: v.partial(
    v.object({
      success: v.pipe(v.string(), v.metadata({ examples: ['User panel updated: TOTP disabled'] })),
    }),
  ),
})

export const postApiProfileUploadPicturePhpHandler = defineHandler({
  header: v.object({ 'x-csrf-token': v.string() }),
  form: v.object({
    profile_picture: v.pipe(v.file(), v.description('JPEG, PNG, or GIF image. Max size: 2 MB.')),
  }),
  response: v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    url: v.pipe(
      v.string(),
      v.metadata({ examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'] }),
    ),
  }),
})

export const getApiPublicSiteConfigPhpHandler = defineHandler({})

export const postApiUploadCheckExistingPhpHandler = defineHandler({
  json: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
    files: v.array(
      v.object({
        path: v.pipe(v.string(), v.metadata({ examples: ['team/reports/report.pdf'] })),
        size: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [123456] }),
          ),
        ),
      }),
    ),
  }),
  response: v.partial(
    v.object({
      existing: v.array(
        v.partial(
          v.object({
            path: v.string(),
            size: v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            sameSize: v.nullable(v.boolean()),
          }),
        ),
      ),
    }),
  ),
})

export const postApiUploadRemoveChunksPhpHandler = defineHandler({
  form: v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['resumable_myupload123'] })),
    csrf_token: v.pipe(v.string(), v.description('CSRF token for this session')),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Temporary folder removed.'] })),
    }),
  ),
})

export const postApiUploadUploadPhpHandler = defineHandler({
  header: v.partial(v.object({ 'x-csrf-token': v.string() })),
  form: v.object({
    fileToUpload: v.pipe(v.file(), v.description('File or chunk payload.')),
    folder: v.optional(
      v.pipe(
        v.string(),
        v.description("Target folder (defaults to 'root' if omitted)."),
        v.metadata({ examples: ['root'] }),
      ),
    ),
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRF token (form fallback).'))),
    upload_token: v.optional(
      v.pipe(v.string(), v.description('Legacy alias for CSRF token (accepted by server).')),
    ),
    resumableChunkNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    resumableTotalChunks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    resumableChunkSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    resumableCurrentChunkSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    resumableTotalSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    resumableType: v.optional(v.string()),
    resumableIdentifier: v.optional(v.string()),
    resumableFilename: v.optional(v.string()),
    resumableRelativePath: v.optional(v.string()),
  }),
  response: v.union([
    v.partial(
      v.object({
        success: v.pipe(v.string(), v.metadata({ examples: ['File uploaded successfully'] })),
        newFilename: v.pipe(v.string(), v.metadata({ examples: ['5f2d7c123a_example.png'] })),
      }),
    ),
    v.partial(
      v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['chunk uploaded'] })) }),
    ),
    v.partial(
      v.object({
        csrf_expired: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        csrf_token: v.pipe(v.string(), v.metadata({ examples: ['b1c2...f9'] })),
      }),
    ),
  ]),
})
