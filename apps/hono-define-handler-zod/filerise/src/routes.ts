import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SimpleSuccessSchema = z.object({
  success: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type SimpleSuccess = z.infer<typeof SimpleSuccessSchema>

export const SimpleErrorSchema = z.object({
  error: z
    .string()
    .meta({ examples: ['Something went wrong'] })
    .exactOptional(),
})

export type SimpleError = z.infer<typeof SimpleErrorSchema>

export const ShareLinkEntrySchema = z.object({
  folder: z
    .string()
    .meta({ examples: ['root'] })
    .exactOptional(),
  file: z
    .string()
    .meta({ examples: ['invoice.pdf'] })
    .exactOptional(),
  expires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1735689600] })
    .exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ examples: ['***'] })
    .exactOptional(),
  token: z
    .string()
    .meta({ examples: ['0123456789abcdef0123456789abcdef'] })
    .exactOptional(),
  sourceId: z
    .string()
    .meta({ examples: ['local'] })
    .exactOptional(),
  sourceName: z
    .string()
    .meta({ examples: ['Local'] })
    .exactOptional(),
})

export type ShareLinkEntry = z.infer<typeof ShareLinkEntrySchema>

export const ShareLinksMapSchema = z.record(z.string(), ShareLinkEntrySchema)

export type ShareLinksMap = z.infer<typeof ShareLinksMapSchema>

export const ShareFolderLinkEntrySchema = z.object({
  folder: z
    .string()
    .meta({ examples: ['shared/reports'] })
    .exactOptional(),
  expires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1735689600] })
    .exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ examples: ['***'] })
    .exactOptional(),
  allowUpload: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  token: z
    .string()
    .meta({ examples: ['0123456789abcdef0123456789abcdef'] })
    .exactOptional(),
  sourceId: z
    .string()
    .meta({ examples: ['local'] })
    .exactOptional(),
  sourceName: z
    .string()
    .meta({ examples: ['Local'] })
    .exactOptional(),
})

export type ShareFolderLinkEntry = z.infer<typeof ShareFolderLinkEntrySchema>

export const ShareFolderLinksMapSchema = z.record(z.string(), ShareFolderLinkEntrySchema)

export type ShareFolderLinksMap = z.infer<typeof ShareFolderLinksMapSchema>

export const LoginOptionsPublicSchema = z.object({
  disableFormLogin: z.boolean().exactOptional(),
  disableBasicAuth: z.boolean().exactOptional(),
  disableOIDCLogin: z.boolean().exactOptional(),
})

export type LoginOptionsPublic = z.infer<typeof LoginOptionsPublicSchema>

export const LoginOptionsAdminExtraSchema = z.object({
  authBypass: z.boolean().nullable().exactOptional(),
  authHeaderName: z
    .string()
    .nullable()
    .meta({ examples: ['X-Remote-User'] })
    .exactOptional(),
})

export type LoginOptionsAdminExtra = z.infer<typeof LoginOptionsAdminExtraSchema>

export const OIDCConfigPublicSchema = z.object({
  providerUrl: z
    .string()
    .meta({ examples: ['https://accounts.example.com'] })
    .exactOptional(),
  redirectUri: z
    .string()
    .meta({ examples: ['https://your.filerise.app/callback'] })
    .exactOptional(),
})

export type OIDCConfigPublic = z.infer<typeof OIDCConfigPublicSchema>

export const AdminGetConfigPublicSchema = z.object({
  header_title: z.string().meta({ examples: ['FileRise'] }),
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: z.string(),
  enableWebDAV: z.boolean(),
  sharedMaxUploadSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  uploads: z.strictObject({
    resumableChunkMb: z
      .float32()
      .min(0.5)
      .max(100)
      .meta({ examples: [1.5] })
      .exactOptional(),
    resumableTtlHours: z
      .float32()
      .min(0.5)
      .max(168)
      .meta({ examples: [6] })
      .exactOptional(),
  }),
  oidc: OIDCConfigPublicSchema,
})

export type AdminGetConfigPublic = z.infer<typeof AdminGetConfigPublicSchema>

export const AdminGetConfigAdminSchema = z.intersection(
  AdminGetConfigPublicSchema,
  z.object({
    loginOptions: z
      .intersection(LoginOptionsPublicSchema, LoginOptionsAdminExtraSchema)
      .exactOptional(),
  }),
)

export type AdminGetConfigAdmin = z.infer<typeof AdminGetConfigAdminSchema>

export const AdminUpdateConfigRequestSchema = z.strictObject({
  header_title: z
    .string()
    .max(100)
    .meta({ examples: ['FileRise'] })
    .exactOptional(),
  loginOptions: z
    .strictObject({
      disableFormLogin: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      disableBasicAuth: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      disableOIDCLogin: z
        .boolean()
        .meta({ description: 'false = OIDC enabled', examples: [true] })
        .exactOptional(),
      authBypass: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      authHeaderName: z
        .string()
        .regex(/^[A-Za-z0-9\\-]+$/)
        .meta({ description: 'Letters/numbers/dashes only', examples: ['X-Remote-User'] })
        .exactOptional(),
    })
    .exactOptional(),
  globalOtpauthUrl: z
    .string()
    .meta({ examples: ['otpauth://totp/{label}?secret={secret}&issuer=FileRise'] })
    .exactOptional(),
  enableWebDAV: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  sharedMaxUploadSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .meta({ examples: [52428800] })
    .exactOptional(),
  uploads: z
    .strictObject({
      resumableChunkMb: z
        .float32()
        .min(0.5)
        .max(100)
        .meta({ examples: [1.5] })
        .exactOptional(),
      resumableTtlHours: z
        .float32()
        .min(0.5)
        .max(168)
        .meta({ examples: [6] })
        .exactOptional(),
    })
    .exactOptional(),
  oidc: z
    .strictObject({
      providerUrl: z
        .url()
        .meta({ examples: ['https://issuer.example.com'] })
        .exactOptional(),
      clientId: z
        .string()
        .meta({ examples: ['my-client-id'] })
        .exactOptional(),
      clientSecret: z
        .string()
        .meta({ examples: ['***'], writeOnly: true })
        .exactOptional(),
      redirectUri: z
        .url()
        .meta({ examples: ['https://app.example.com/auth/callback'] })
        .exactOptional(),
      groupClaim: z
        .string()
        .nullable()
        .meta({ examples: ['groups'] })
        .exactOptional(),
      extraScopes: z
        .string()
        .nullable()
        .meta({ examples: ['groups'] })
        .exactOptional(),
    })
    .meta({
      description:
        'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
    })
    .exactOptional(),
})

export type AdminUpdateConfigRequest = z.infer<typeof AdminUpdateConfigRequestSchema>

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
      schema: z.object({
        source: z.string().meta({ examples: ['inbox'] }),
        destination: z.string().meta({ examples: ['archive'] }),
        files: z.array(z.string()),
      }),
    },
  },
}

export const UnauthorizedResponse = {
  description: 'Unauthorized (no session)',
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .string()
          .meta({ examples: ['Unauthorized'] })
          .exactOptional(),
      }),
    },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden (not enough privileges)',
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .string()
          .meta({ examples: ['Invalid CSRF token.'] })
          .exactOptional(),
      }),
    },
  },
}

export const getApiAdminAclGetGrantsPhpHandler = defineHandler({
  query: z.object({ user: z.string(), sourceId: z.string().exactOptional() }),
  response: z.object({ grants: z.object({}).exactOptional() }),
})

export const postApiAdminAclSaveGrantsPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.xor([
    z.object({
      user: z.string().meta({ examples: ['johndoe'] }),
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
      grants: z.object({}).meta({ description: 'Map of folder -> capabilities' }),
    }),
    z.object({
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
      changes: z.array(
        z.object({ user: z.string().meta({ examples: ['johndoe'] }), grants: z.object({}) }),
      ),
    }),
  ]),
})

export const postApiAdminAddUserPhpHandler = defineHandler({
  query: z.object({ setup: z.string().exactOptional() }),
  header: z.object({ 'x-csrf-token': z.string().exactOptional() }),
  json: z.object({
    username: z.string().meta({ examples: ['johndoe'] }),
    password: z.string().meta({ examples: ['securepassword'] }),
    isAdmin: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z.object({
    success: z
      .string()
      .meta({ examples: ['User added successfully'] })
      .exactOptional(),
  }),
})

export const postApiAdminChangeUserPasswordPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    username: z.string().meta({ examples: ['johndoe'] }),
    newPassword: z.string().meta({ examples: ['newpass123'] }),
  }),
})

export const postApiAdminClamavTestPhpHandler = defineHandler({
  response: z.object({
    success: z.boolean().exactOptional(),
    command: z.string().exactOptional(),
    engine: z.string().nullable().exactOptional(),
    details: z.string().exactOptional(),
    error: z.string().exactOptional(),
  }),
})

export const postApiAdminDiskUsageDeleteSnapshotPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string().exactOptional() }),
  json: z.object({
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
  }),
})

export const getApiAdminDiskUsageSummaryPhpHandler = defineHandler({
  query: z.object({
    topFolders: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    topFiles: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    sourceId: z.string().exactOptional(),
  }),
})

export const postApiAdminDiskUsageTriggerScanPhpHandler = defineHandler({
  json: z.object({
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
  }),
})

export const postApiAdminDownloadProBundlePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
})

export const getApiAdminGetConfigPhpHandler = defineHandler({
  response: z.xor([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]),
})

export const getApiAdminGetUsersPhpHandler = defineHandler({
  response: z.array(
    z.object({
      username: z
        .string()
        .meta({ examples: ['johndoe'] })
        .exactOptional(),
      role: z
        .string()
        .meta({ examples: ['admin'] })
        .exactOptional(),
    }),
  ),
})

export const postApiAdminInstallProBundlePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  form: z.object({ bundle: z.file() }),
})

export const getApiAdminOidcDebugInfoPhpHandler = defineHandler({})

export const postApiAdminOidcTestPhpHandler = defineHandler({
  json: z.object({
    providerUrl: z
      .string()
      .meta({ examples: ['https://issuer.example.com'] })
      .exactOptional(),
  }),
})

export const getApiAdminReadMetadataPhpHandler = defineHandler({
  query: z.object({ file: z.enum(['share_links.json', 'share_folder_links.json']) }),
  response: z.xor([ShareLinksMapSchema, ShareFolderLinksMapSchema]),
})

export const deleteApiAdminRemoveUserPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ username: z.string().meta({ examples: ['johndoe'] }) }),
  response: z.object({
    success: z
      .string()
      .meta({ examples: ['User removed successfully'] })
      .exactOptional(),
  }),
})

export const postApiAdminResumableCleanupPhpHandler = defineHandler({
  json: z.object({
    all: z
      .boolean()
      .meta({ description: 'Sweep all sources when supported', examples: [true] })
      .exactOptional(),
    purgeAll: z
      .boolean()
      .meta({ description: 'Remove all resumable temp folders, ignoring TTL', examples: [true] })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({ description: 'Optional source id to sweep', examples: ['local'] })
      .exactOptional(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    checked: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
    removed: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    remaining: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    sources: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  }),
})

export const postApiAdminSetEncryptionKeyPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    action: z.enum(['generate', 'clear']),
    force: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const postApiAdminSetLicensePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ license: z.string().meta({ examples: ['FRPRO-XXXX-XXXX'] }) }),
})

export const putApiAdminUpdateConfigPhpHandler = defineHandler({
  json: AdminUpdateConfigRequestSchema,
  response: SimpleSuccessSchema,
})

export const putApiAdminUpdateUserPermissionsPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    permissions: z.array(
      z.object({
        username: z
          .string()
          .meta({ examples: ['johndoe'] })
          .exactOptional(),
        folderOnly: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        disableUpload: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
  }),
  response: z.object({
    success: z
      .string()
      .meta({ examples: ['User permissions updated successfully.'] })
      .exactOptional(),
  }),
})

export const getApiAdminVirusLogPhpHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    format: z.enum(['json', 'csv']).exactOptional(),
  }),
})

export const postApiAuthAuthPhpHandler = defineHandler({
  json: z.object({
    username: z.string().meta({ examples: ['johndoe'] }),
    password: z.string().meta({ examples: ['secretpassword'] }),
    remember_me: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    totp_code: z
      .string()
      .meta({ examples: ['123456'] })
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    success: z
      .string()
      .meta({ examples: ['Login successful'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['johndoe'] })
      .exactOptional(),
    isAdmin: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getApiAuthCheckAuthPhpHandler = defineHandler({
  response: z.xor([
    z.object({
      authenticated: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      isAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      totp_enabled: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      username: z
        .string()
        .meta({ examples: ['johndoe'] })
        .exactOptional(),
      folderOnly: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
    z.object({
      setup: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  ]),
})

export const getApiAuthLoginBasicPhpHandler = defineHandler({
  response: z.object({
    success: z
      .string()
      .meta({ examples: ['Login successful'] })
      .exactOptional(),
  }),
})

export const postApiAuthLogoutPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string().exactOptional() }),
})

export const getApiAuthTokenPhpHandler = defineHandler({
  response: z.object({
    csrf_token: z
      .string()
      .meta({ examples: ['0123456789abcdef...'] })
      .exactOptional(),
    share_url: z
      .string()
      .meta({ examples: ['https://yourdomain.com/share.php'] })
      .exactOptional(),
  }),
})

export const postApiFileCopyFilesPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    source: z.string().meta({ examples: ['root'] }),
    destination: z.string().meta({ examples: ['userA/projects'] }),
    files: z.array(z.string()).meta({ examples: [['report.pdf', 'notes.txt']] }),
  }),
})

export const postApiFileCreateFilePhpHandler = defineHandler({
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    name: z.string().meta({ examples: ['new.txt'] }),
  }),
})

export const postApiFileCreateShareLinkPhpHandler = defineHandler({
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    file: z.string().meta({ examples: ['invoice.pdf'] }),
    expirationValue: z
      .int()
      .meta({ examples: [60] })
      .exactOptional(),
    expirationUnit: z
      .enum(['seconds', 'minutes', 'hours', 'days'])
      .meta({ examples: ['minutes'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
  }),
  response: z.object({
    token: z
      .string()
      .meta({ examples: ['abc123'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['/api/file/share.php?token=abc123'] })
      .exactOptional(),
    expires: z
      .int()
      .meta({ examples: [1700000000] })
      .exactOptional(),
  }),
})

export const postApiFileDeleteFilesPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    files: z.array(z.string()).meta({ examples: [['old.docx', 'draft.md']] }),
  }),
})

export const postApiFileDeleteShareLinkPhpHandler = defineHandler({
  form: z.object({ token: z.string().meta({ examples: ['abc123'] }) }),
})

export const postApiFileDeleteTrashFilesPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.xor([
    z.object({ deleteAll: z.boolean().meta({ examples: [true] }) }),
    z.object({ files: z.array(z.string()).meta({ examples: [['trash/abc', 'trash/def']] }) }),
  ]),
})

export const getApiFileDownloadPhpHandler = defineHandler({
  query: z.object({ folder: z.string(), file: z.string() }),
})

export const postApiFileDownloadZipPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    files: z.array(z.string()).meta({ examples: [['a.jpg', 'b.png']] }),
    format: z
      .enum(['zip', '7z'])
      .meta({ description: 'Archive format', examples: ['zip'] })
      .exactOptional(),
  }),
  response: z.object({
    ok: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    token: z.string().exactOptional(),
    statusUrl: z.string().exactOptional(),
    downloadUrl: z.string().exactOptional(),
  }),
})

export const getApiFileDownloadZipFilePhpHandler = defineHandler({
  query: z.object({ k: z.string(), name: z.string().exactOptional() }),
})

export const postApiFileExtractZipPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    files: z.array(z.string()).meta({ examples: [['archive.zip', 'archive.7z']] }),
  }),
})

export const getApiFileGetFileListPhpHandler = defineHandler({
  query: z.object({ folder: z.string(), sourceId: z.string().exactOptional() }),
})

export const getApiFileGetFileTagPhpHandler = defineHandler({
  query: z.object({ sourceId: z.string().exactOptional() }),
})

export const getApiFileGetShareLinksPhpHandler = defineHandler({})

export const getApiFileGetTrashItemsPhpHandler = defineHandler({})

export const postApiFileMoveFilesPhpHandler = defineHandler({
  json: z.object({
    source: z.string().meta({ examples: ['inbox'] }),
    destination: z.string().meta({ examples: ['archive'] }),
    files: z.array(z.string()),
  }),
})

export const putApiFileRenameFilePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    oldName: z.string().meta({ examples: ['old.pdf'] }),
    newName: z.string().meta({ examples: ['new.pdf'] }),
  }),
})

export const postApiFileRestoreFilesPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ files: z.array(z.string()).meta({ examples: [['trash/12345.json']] }) }),
})

export const putApiFileSaveFilePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    fileName: z.string().meta({ examples: ['readme.txt'] }),
    content: z.string().meta({ examples: ['Hello world'] }),
  }),
})

export const postApiFileSaveFileTagPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    file: z.string().meta({ examples: ['doc.md'] }),
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
    tags: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ examples: ['work'] })
            .exactOptional(),
          color: z
            .string()
            .meta({ examples: ['#ff0000'] })
            .exactOptional(),
        }),
      )
      .meta({
        examples: [
          [
            { name: 'work', color: '#ff0000' },
            { name: 'urgent', color: '#00ff00' },
          ],
        ],
      })
      .exactOptional(),
    deleteGlobal: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    tagToDelete: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const getApiFileSharePhpHandler = defineHandler({
  query: z.object({
    token: z.string(),
    pass: z.string().exactOptional(),
    view: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .exactOptional(),
    inline: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .exactOptional(),
  }),
})

export const getApiFileSnippetPhpHandler = defineHandler({
  query: z.object({ folder: z.string().exactOptional(), file: z.string() }),
  response: z.object({
    snippet: z.string().exactOptional(),
    truncated: z.boolean().exactOptional(),
  }),
})

export const getApiFileThumbnailPhpHandler = defineHandler({
  query: z.object({ folder: z.string(), file: z.string() }),
})

export const getApiFileZipStatusPhpHandler = defineHandler({ query: z.object({ k: z.string() }) })

export const getApiFolderCapabilitiesPhpHandler = defineHandler({
  query: z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }),
})

export const postApiFolderCreateFolderPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folderName: z.string().meta({ examples: ['reports'] }),
    parent: z
      .string()
      .nullable()
      .meta({ description: 'Parent folder (default root)', examples: ['root'] })
      .exactOptional(),
  }),
})

export const postApiFolderCreateShareFolderLinkPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['team/reports'] }),
    expirationValue: z
      .int()
      .meta({ examples: [60] })
      .exactOptional(),
    expirationUnit: z
      .enum(['seconds', 'minutes', 'hours', 'days'])
      .meta({ examples: ['minutes'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    allowUpload: z
      .union([z.literal(0), z.literal(1)])
      .meta({ examples: [0] })
      .exactOptional(),
    allowSubfolders: z
      .union([z.literal(0), z.literal(1)])
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    token: z
      .string()
      .meta({ examples: ['sf_abc123'] })
      .exactOptional(),
    link: z
      .string()
      .meta({ examples: ['/api/folder/shareFolder.php?token=sf_abc123'] })
      .exactOptional(),
    expires: z
      .int()
      .meta({ examples: [1700000000] })
      .exactOptional(),
  }),
})

export const postApiFolderDeleteFolderPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['userA/reports'] }),
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
  }),
})

export const postApiFolderDeleteShareFolderLinkPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ token: z.string().meta({ examples: ['sf_abc123'] }) }),
})

export const getApiFolderDownloadSharedFilePhpHandler = defineHandler({
  query: z.object({
    token: z.string(),
    pass: z.string().exactOptional(),
    file: z.string().exactOptional(),
    path: z.string().exactOptional(),
    inline: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .exactOptional(),
  }),
})

export const getApiFolderDownloadSharedFolderPhpHandler = defineHandler({
  query: z.object({
    token: z.string(),
    pass: z.string().exactOptional(),
    path: z.string().exactOptional(),
  }),
})

export const postApiFolderEncryptionJobStartPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['team/reports'] }),
    mode: z.enum(['encrypt', 'decrypt']),
    totalFiles: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    totalBytes: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
  }),
})

export const getApiFolderEncryptionJobStatusPhpHandler = defineHandler({
  query: z.object({ jobId: z.string() }),
})

export const postApiFolderEncryptionJobTickPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    jobId: z.string().meta({ examples: ['a1b2c3d4e5f6'] }),
    maxFiles: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
  }),
})

export const getApiFolderEncryptionPlanPhpHandler = defineHandler({
  query: z.object({
    folder: z.string().exactOptional(),
    mode: z.enum(['encrypt', 'decrypt']).exactOptional(),
  }),
})

export const getApiFolderGetFolderColorsPhpHandler = defineHandler({})

export const getApiFolderGetFolderEncryptionPhpHandler = defineHandler({
  query: z.object({ folder: z.string().exactOptional() }),
})

export const getApiFolderGetFolderListPhpHandler = defineHandler({
  query: z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }),
  response: z.array(
    z.object({
      folder: z
        .string()
        .meta({ examples: ['team/reports'] })
        .exactOptional(),
      fileCount: z
        .int()
        .meta({ examples: [12] })
        .exactOptional(),
      metadataFile: z
        .string()
        .meta({ examples: ['/path/to/meta.json'] })
        .exactOptional(),
    }),
  ),
})

export const getApiFolderGetShareFolderLinksPhpHandler = defineHandler({})

export const getApiFolderIsEmptyPhpHandler = defineHandler({
  query: z.object({
    folder: z.string().exactOptional(),
    sourceId: z.string().exactOptional(),
    deep: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    depth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getApiFolderListChildrenPhpHandler = defineHandler({
  query: z.object({
    folder: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
})

export const postApiFolderMoveFolderPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    source: z.string().meta({ examples: ['team/q1'] }),
    destination: z.string().meta({ examples: ['archive'] }),
    mode: z
      .string()
      .meta({ examples: ['move'] })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
    destSourceId: z
      .string()
      .meta({ examples: ['s3-main'] })
      .exactOptional(),
  }),
})

export const postApiFolderRenameFolderPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    oldFolder: z.string().meta({ examples: ['team/q1'] }),
    newFolder: z.string().meta({ examples: ['team/quarter-1'] }),
  }),
})

export const postApiFolderSaveFolderColorPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['team/reports'] }),
    color: z
      .string()
      .nullable()
      .meta({ description: 'Empty string clears', examples: ['#ff9900'] })
      .exactOptional(),
  }),
})

export const postApiFolderSetFolderEncryptionPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['team/reports'] }),
    encrypted: z.boolean().meta({ examples: [true] }),
  }),
})

export const getApiFolderShareFolderPhpHandler = defineHandler({
  query: z.object({
    token: z.string(),
    pass: z.string().exactOptional(),
    path: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
})

export const postApiFolderUploadToSharedFolderPhpHandler = defineHandler({
  form: z.object({
    token: z.string().meta({ description: 'Share token' }),
    pass: z.string().meta({ description: 'Share password (if required)' }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'Optional subfolder path within the shared folder' })
      .exactOptional(),
    fileToUpload: z.file().meta({ description: 'File to upload' }),
  }),
})

export const getApiMediaGetProgressPhpHandler = defineHandler({
  query: z.object({ folder: z.string(), file: z.string() }),
})

export const getApiMediaGetViewedMapPhpHandler = defineHandler({
  query: z.object({ folder: z.string().exactOptional() }),
})

export const postApiMediaUpdateProgressPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    file: z.string().meta({ examples: ['video.mp4'] }),
    seconds: z
      .float32()
      .meta({ examples: [42.5] })
      .exactOptional(),
    duration: z
      .float32()
      .nullable()
      .meta({ examples: [3600] })
      .exactOptional(),
    completed: z.boolean().nullable().exactOptional(),
    clear: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const postApiOnlyofficeCallbackPhpHandler = defineHandler({
  query: z.object({ sourceId: z.string().exactOptional() }),
})

export const getApiOnlyofficeConfigPhpHandler = defineHandler({
  query: z.object({
    folder: z.string().exactOptional(),
    file: z.string().exactOptional(),
    sourceId: z.string().exactOptional(),
  }),
})

export const getApiOnlyofficeSignedDownloadPhpHandler = defineHandler({
  query: z.object({ tok: z.string() }),
})

export const getApiOnlyofficeStatusPhpHandler = defineHandler({})

export const getApiProAuditExportCsvPhpHandler = defineHandler({
  query: z.object({
    folder: z.string().exactOptional(),
    user: z.string().exactOptional(),
    action: z.string().exactOptional(),
    source: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .exactOptional(),
  }),
})

export const getApiProAuditListPhpHandler = defineHandler({
  query: z.object({
    folder: z.string().exactOptional(),
    user: z.string().exactOptional(),
    action: z.string().exactOptional(),
    source: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
  }),
})

export const getApiProDiskUsageChildrenPhpHandler = defineHandler({
  query: z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }),
})

export const postApiProDiskUsageDeleteFilePermanentPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z
      .string()
      .meta({ examples: ['root'] })
      .exactOptional(),
    name: z.string().meta({ examples: ['large.zip'] }),
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
  }),
})

export const postApiProDiskUsageDeleteFolderRecursivePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    folder: z.string().meta({ examples: ['team/archive'] }),
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
  }),
})

export const getApiProDiskUsageTopFilesPhpHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    sourceId: z.string().exactOptional(),
  }),
})

export const getApiProGroupsListPhpHandler = defineHandler({})

export const postApiProGroupsSavePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ groups: z.object({}) }),
})

export const getApiProPortalsGetPhpHandler = defineHandler({
  query: z.object({ slug: z.string() }),
})

export const getApiProPortalsListPhpHandler = defineHandler({})

export const getApiProPortalsPublicMetaPhpHandler = defineHandler({
  query: z.object({ slug: z.string() }),
})

export const postApiProPortalsSavePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ portals: z.object({}) }),
})

export const getApiProPortalsSubmissionsPhpHandler = defineHandler({
  query: z.object({ slug: z.string() }),
})

export const postApiProPortalsSubmitFormPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    slug: z.string().meta({ examples: ['client-portal'] }),
    form: z.object({
      name: z
        .string()
        .meta({ examples: ['Jane Doe'] })
        .exactOptional(),
      email: z
        .string()
        .meta({ examples: ['jane@example.com'] })
        .exactOptional(),
      reference: z
        .string()
        .meta({ examples: ['PO-123'] })
        .exactOptional(),
      notes: z
        .string()
        .meta({ examples: ['Please review'] })
        .exactOptional(),
    }),
  }),
})

export const postApiProPortalsUploadLogoPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  form: z.object({
    portal_logo: z.file(),
    slug: z
      .string()
      .meta({ examples: ['client-portal'] })
      .exactOptional(),
  }),
})

export const getApiProSearchQueryPhpHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    sourceId: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
})

export const postApiProUploadBrandLogoPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  form: z.object({ brand_logo: z.file() }),
})

export const postApiProfileChangePasswordPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({
    oldPassword: z.string().meta({ examples: ['oldpass123'] }),
    newPassword: z.string().meta({ examples: ['newpass456'] }),
    confirmPassword: z.string().meta({ examples: ['newpass456'] }),
  }),
  response: z.object({
    success: z
      .string()
      .meta({ examples: ['Password updated successfully.'] })
      .exactOptional(),
  }),
})

export const getApiProfileGetCurrentUserPhpHandler = defineHandler({
  response: z.object({
    username: z.string().meta({ examples: ['ryan'] }),
    isAdmin: z.boolean(),
    totp_enabled: z.boolean(),
    profile_picture: z.string().meta({ examples: ['/api/public/profilePic.php?file=ryan.png'] }),
  }),
})

export const getApiProfileGetUserPermissionsPhpHandler = defineHandler({ response: z.object({}) })

export const putApiProfileTotpDisablePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['TOTP disabled successfully.'] })
      .exactOptional(),
  }),
})

export const postApiProfileTotpRecoverPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ recovery_code: z.string().meta({ examples: ['ABC123DEF456'] }) }),
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postApiProfileTotpSaveCodePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    recoveryCode: z
      .string()
      .meta({ examples: ['ABC123DEF456'] })
      .exactOptional(),
  }),
})

export const getApiProfileTotpSetupPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
})

export const postApiProfileTotpVerifyPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ totp_code: z.string().meta({ examples: ['123456'] }) }),
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Login successful'] })
      .exactOptional(),
  }),
})

export const putApiProfileUpdateUserPanelPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  json: z.object({ totp_enabled: z.boolean().meta({ examples: [false] }) }),
  response: z.object({
    success: z
      .string()
      .meta({ examples: ['User panel updated: TOTP disabled'] })
      .exactOptional(),
  }),
})

export const postApiProfileUploadPicturePhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string() }),
  form: z.object({
    profile_picture: z.file().meta({ description: 'JPEG, PNG, or GIF image. Max size: 2 MB.' }),
  }),
  response: z.object({
    success: z.boolean().meta({ examples: [true] }),
    url: z.string().meta({ examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'] }),
  }),
})

export const getApiPublicSiteConfigPhpHandler = defineHandler({})

export const postApiUploadCheckExistingPhpHandler = defineHandler({
  json: z.object({
    folder: z.string().meta({ examples: ['root'] }),
    sourceId: z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
    files: z.array(
      z.object({
        path: z.string().meta({ examples: ['team/reports/report.pdf'] }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [123456] })
          .exactOptional(),
      }),
    ),
  }),
  response: z.object({
    existing: z
      .array(
        z.object({
          path: z.string().exactOptional(),
          size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          sameSize: z.boolean().nullable().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postApiUploadRemoveChunksPhpHandler = defineHandler({
  form: z.object({
    folder: z.string().meta({ examples: ['resumable_myupload123'] }),
    csrf_token: z.string().meta({ description: 'CSRF token for this session' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Temporary folder removed.'] })
      .exactOptional(),
  }),
})

export const postApiUploadUploadPhpHandler = defineHandler({
  header: z.object({ 'x-csrf-token': z.string().exactOptional() }),
  form: z.object({
    fileToUpload: z.file().meta({ description: 'File or chunk payload.' }),
    folder: z
      .string()
      .meta({ description: "Target folder (defaults to 'root' if omitted).", examples: ['root'] })
      .exactOptional(),
    csrf_token: z.string().meta({ description: 'CSRF token (form fallback).' }).exactOptional(),
    upload_token: z
      .string()
      .meta({ description: 'Legacy alias for CSRF token (accepted by server).' })
      .exactOptional(),
    resumableChunkNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resumableTotalChunks: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resumableChunkSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resumableCurrentChunkSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resumableTotalSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resumableType: z.string().exactOptional(),
    resumableIdentifier: z.string().exactOptional(),
    resumableFilename: z.string().exactOptional(),
    resumableRelativePath: z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      success: z
        .string()
        .meta({ examples: ['File uploaded successfully'] })
        .exactOptional(),
      newFilename: z
        .string()
        .meta({ examples: ['5f2d7c123a_example.png'] })
        .exactOptional(),
    }),
    z.object({
      status: z
        .string()
        .meta({ examples: ['chunk uploaded'] })
        .exactOptional(),
    }),
    z.object({
      csrf_expired: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      csrf_token: z
        .string()
        .meta({ examples: ['b1c2...f9'] })
        .exactOptional(),
    }),
  ]),
})
