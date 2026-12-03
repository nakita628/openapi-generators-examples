import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AdminUpdateConfigRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/acl/getGrants.php',
    sValidator('query', z.object({ user: z.string(), sourceId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/acl/saveGrants.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.xor([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addUser.php',
    sValidator('query', z.object({ setup: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-csrf-token': z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        username: z.string().meta({ examples: ['johndoe'] }),
        password: z.string().meta({ examples: ['securepassword'] }),
        isAdmin: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/changeUserPassword.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        username: z.string().meta({ examples: ['johndoe'] }),
        newPassword: z.string().meta({ examples: ['newpass123'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/clamavTest.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/diskUsageDeleteSnapshot.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/diskUsageSummary.php',
    sValidator(
      'query',
      z.object({
        topFolders: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        topFiles: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/diskUsageTriggerScan.php',
    sValidator(
      'json',
      z.object({
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/downloadProBundle.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/getConfig.php', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/getUsers.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/installProBundle.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('form', z.object({ bundle: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/oidcDebugInfo.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/oidcTest.php',
    sValidator(
      'json',
      z.object({
        providerUrl: z
          .string()
          .meta({ examples: ['https://issuer.example.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/readMetadata.php',
    sValidator(
      'query',
      z.object({ file: z.enum(['share_links.json', 'share_folder_links.json']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/removeUser.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('json', z.object({ username: z.string().meta({ examples: ['johndoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/resumableCleanup.php',
    sValidator(
      'json',
      z.object({
        all: z
          .boolean()
          .meta({ description: 'Sweep all sources when supported', examples: [true] })
          .exactOptional(),
        purgeAll: z
          .boolean()
          .meta({
            description: 'Remove all resumable temp folders, ignoring TTL',
            examples: [true],
          })
          .exactOptional(),
        sourceId: z
          .string()
          .meta({ description: 'Optional source id to sweep', examples: ['local'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setEncryptionKey.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        action: z.enum(['generate', 'clear']),
        force: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setLicense.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('json', z.object({ license: z.string().meta({ examples: ['FRPRO-XXXX-XXXX'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/admin/updateConfig.php', sValidator('json', AdminUpdateConfigRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/updateUserPermissions.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/virusLog.php',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        format: z.enum(['json', 'csv']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/auth.php',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/checkAuth.php', (c) => { throw new Error('Not implemented') })
  .get('/api/auth/login_basic.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auth/logout.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/token.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/copyFiles.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        source: z.string().meta({ examples: ['root'] }),
        destination: z.string().meta({ examples: ['userA/projects'] }),
        files: z.array(z.string()).meta({ examples: [['report.pdf', 'notes.txt']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createFile.php',
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        name: z.string().meta({ examples: ['new.txt'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createShareLink.php',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteFiles.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        files: z.array(z.string()).meta({ examples: [['old.docx', 'draft.md']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteShareLink.php',
    sValidator('form', z.object({ token: z.string().meta({ examples: ['abc123'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteTrashFiles.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.xor([
        z.object({ deleteAll: z.boolean().meta({ examples: [true] }) }),
        z.object({ files: z.array(z.string()).meta({ examples: [['trash/abc', 'trash/def']] }) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/download.php',
    sValidator('query', z.object({ folder: z.string(), file: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/downloadZip.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        files: z.array(z.string()).meta({ examples: [['a.jpg', 'b.png']] }),
        format: z
          .enum(['zip', '7z'])
          .meta({ description: 'Archive format', examples: ['zip'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/downloadZipFile.php',
    sValidator('query', z.object({ k: z.string(), name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/extractZip.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        files: z.array(z.string()).meta({ examples: [['archive.zip', 'archive.7z']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileList.php',
    sValidator('query', z.object({ folder: z.string(), sourceId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileTag.php',
    sValidator('query', z.object({ sourceId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/getShareLinks.php', (c) => { throw new Error('Not implemented') })
  .get('/api/file/getTrashItems.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/moveFiles.php',
    sValidator(
      'json',
      z.object({
        source: z.string().meta({ examples: ['inbox'] }),
        destination: z.string().meta({ examples: ['archive'] }),
        files: z.array(z.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/renameFile.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        oldName: z.string().meta({ examples: ['old.pdf'] }),
        newName: z.string().meta({ examples: ['new.pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/restoreFiles.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({ files: z.array(z.string()).meta({ examples: [['trash/12345.json']] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/saveFile.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        fileName: z.string().meta({ examples: ['readme.txt'] }),
        content: z.string().meta({ examples: ['Hello world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/saveFileTag.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/share.php',
    sValidator(
      'query',
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        view: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        inline: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/snippet.php',
    sValidator('query', z.object({ folder: z.string().exactOptional(), file: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/thumbnail.php',
    sValidator('query', z.object({ folder: z.string(), file: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/zipStatus.php', sValidator('query', z.object({ k: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/capabilities.php',
    sValidator(
      'query',
      z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createFolder.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folderName: z.string().meta({ examples: ['reports'] }),
        parent: z
          .string()
          .nullable()
          .meta({ description: 'Parent folder (default root)', examples: ['root'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createShareFolderLink.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteFolder.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['userA/reports'] }),
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteShareFolderLink.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('json', z.object({ token: z.string().meta({ examples: ['sf_abc123'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFile.php',
    sValidator(
      'query',
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        file: z.string().exactOptional(),
        path: z.string().exactOptional(),
        inline: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFolder.php',
    sValidator(
      'query',
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobStart.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionJobStatus.php',
    sValidator('query', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobTick.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        jobId: z.string().meta({ examples: ['a1b2c3d4e5f6'] }),
        maxFiles: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionPlan.php',
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        mode: z.enum(['encrypt', 'decrypt']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getFolderColors.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/getFolderEncryption.php',
    sValidator('query', z.object({ folder: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderList.php',
    sValidator(
      'query',
      z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getShareFolderLinks.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/isEmpty.php',
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        sourceId: z.string().exactOptional(),
        deep: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/listChildren.php',
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/moveFolder.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/renameFolder.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        oldFolder: z.string().meta({ examples: ['team/q1'] }),
        newFolder: z.string().meta({ examples: ['team/quarter-1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/saveFolderColor.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['team/reports'] }),
        color: z
          .string()
          .nullable()
          .meta({ description: 'Empty string clears', examples: ['#ff9900'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/setFolderEncryption.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['team/reports'] }),
        encrypted: z.boolean().meta({ examples: [true] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/shareFolder.php',
    sValidator(
      'query',
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        path: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/uploadToSharedFolder.php',
    sValidator(
      'form',
      z.object({
        token: z.string().meta({ description: 'Share token' }),
        pass: z.string().meta({ description: 'Share password (if required)' }).exactOptional(),
        path: z
          .string()
          .meta({ description: 'Optional subfolder path within the shared folder' })
          .exactOptional(),
        fileToUpload: z.file().meta({ description: 'File to upload' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getProgress.php',
    sValidator('query', z.object({ folder: z.string(), file: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getViewedMap.php',
    sValidator('query', z.object({ folder: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media/updateProgress.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/onlyoffice/callback.php',
    sValidator('query', z.object({ sourceId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/config.php',
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        file: z.string().exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/signed-download.php',
    sValidator('query', z.object({ tok: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/onlyoffice/status.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/audit/exportCsv.php',
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        user: z.string().exactOptional(),
        action: z.string().exactOptional(),
        source: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/audit/list.php',
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        user: z.string().exactOptional(),
        action: z.string().exactOptional(),
        source: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageChildren.php',
    sValidator(
      'query',
      z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFilePermanent.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFolderRecursive.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        folder: z.string().meta({ examples: ['team/archive'] }),
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageTopFiles.php',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/groups/list.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pro/groups/save.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('json', z.object({ groups: z.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/portals/get.php', sValidator('query', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pro/portals/list.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/portals/publicMeta.php',
    sValidator('query', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/save.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('json', z.object({ portals: z.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/submissions.php',
    sValidator('query', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/submitForm.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/uploadLogo.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'form',
      z.object({
        portal_logo: z.file(),
        slug: z
          .string()
          .meta({ examples: ['client-portal'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/search/query.php',
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sourceId: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/uploadBrandLogo.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('form', z.object({ brand_logo: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/changePassword.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({
        oldPassword: z.string().meta({ examples: ['oldpass123'] }),
        newPassword: z.string().meta({ examples: ['newpass456'] }),
        confirmPassword: z.string().meta({ examples: ['newpass456'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/profile/getCurrentUser.php', (c) => { throw new Error('Not implemented') })
  .get('/api/profile/getUserPermissions.php', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/profile/totp_disable.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_recover.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'json',
      z.object({ recovery_code: z.string().meta({ examples: ['ABC123DEF456'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_saveCode.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/totp_setup.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_verify.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('json', z.object({ totp_code: z.string().meta({ examples: ['123456'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/profile/updateUserPanel.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator('json', z.object({ totp_enabled: z.boolean().meta({ examples: [false] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/uploadPicture.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string() })),
    sValidator(
      'form',
      z.object({
        profile_picture: z.file().meta({ description: 'JPEG, PNG, or GIF image. Max size: 2 MB.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/siteConfig.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload/checkExisting.php',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/removeChunks.php',
    sValidator(
      'form',
      z.object({
        folder: z.string().meta({ examples: ['resumable_myupload123'] }),
        csrf_token: z.string().meta({ description: 'CSRF token for this session' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/upload.php',
    sValidator('header', z.object({ 'x-csrf-token': z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        fileToUpload: z.file().meta({ description: 'File or chunk payload.' }),
        folder: z
          .string()
          .meta({
            description: "Target folder (defaults to 'root' if omitted).",
            examples: ['root'],
          })
          .exactOptional(),
        csrf_token: z.string().meta({ description: 'CSRF token (form fallback).' }).exactOptional(),
        upload_token: z
          .string()
          .meta({ description: 'Legacy alias for CSRF token (accepted by server).' })
          .exactOptional(),
        resumableChunkNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resumableTotalChunks: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resumableChunkSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resumableCurrentChunkSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resumableTotalSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resumableType: z.string().exactOptional(),
        resumableIdentifier: z.string().exactOptional(),
        resumableFilename: z.string().exactOptional(),
        resumableRelativePath: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
