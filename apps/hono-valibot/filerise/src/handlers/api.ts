import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AdminUpdateConfigRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/acl/getGrants.php',
    sValidator('query', v.object({ user: v.string(), sourceId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/acl/saveGrants.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addUser.php',
    sValidator('query', v.partial(v.object({ setup: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    sValidator(
      'json',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['securepassword'] })),
        isAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/changeUserPassword.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass123'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/clamavTest.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/diskUsageDeleteSnapshot.php',
    sValidator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    sValidator(
      'json',
      v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/diskUsageSummary.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/diskUsageTriggerScan.php',
    sValidator(
      'json',
      v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/downloadProBundle.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/getConfig.php', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/getUsers.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/installProBundle.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator('form', v.object({ bundle: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/oidcDebugInfo.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/oidcTest.php',
    sValidator(
      'json',
      v.partial(
        v.object({
          providerUrl: v.pipe(v.string(), v.metadata({ examples: ['https://issuer.example.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/readMetadata.php',
    sValidator(
      'query',
      v.object({ file: v.picklist(['share_links.json', 'share_folder_links.json']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/removeUser.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/resumableCleanup.php',
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setEncryptionKey.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        action: v.picklist(['generate', 'clear']),
        force: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setLicense.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({ license: v.pipe(v.string(), v.metadata({ examples: ['FRPRO-XXXX-XXXX'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/admin/updateConfig.php', sValidator('json', AdminUpdateConfigRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/updateUserPermissions.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/virusLog.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/auth.php',
    sValidator(
      'json',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['secretpassword'] })),
        remember_me: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        totp_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123456'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/checkAuth.php', (c) => { throw new Error('Not implemented') })
  .get('/api/auth/login_basic.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auth/logout.php',
    sValidator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/token.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/copyFiles.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['userA/projects'] })),
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['report.pdf', 'notes.txt']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createFile.php',
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['new.txt'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createShareLink.php',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteFiles.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['old.docx', 'draft.md']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteShareLink.php',
    sValidator(
      'form',
      v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteTrashFiles.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({ deleteAll: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
        v.object({
          files: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['trash/abc', 'trash/def']] }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/download.php',
    sValidator('query', v.object({ folder: v.string(), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/downloadZip.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/downloadZipFile.php',
    sValidator('query', v.object({ k: v.string(), name: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/extractZip.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        files: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['archive.zip', 'archive.7z']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileList.php',
    sValidator('query', v.object({ folder: v.string(), sourceId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileTag.php',
    sValidator('query', v.partial(v.object({ sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/getShareLinks.php', (c) => { throw new Error('Not implemented') })
  .get('/api/file/getTrashItems.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/moveFiles.php',
    sValidator(
      'json',
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['inbox'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        files: v.array(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/renameFile.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        oldName: v.pipe(v.string(), v.metadata({ examples: ['old.pdf'] })),
        newName: v.pipe(v.string(), v.metadata({ examples: ['new.pdf'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/restoreFiles.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['trash/12345.json']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/saveFile.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        fileName: v.pipe(v.string(), v.metadata({ examples: ['readme.txt'] })),
        content: v.pipe(v.string(), v.metadata({ examples: ['Hello world'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/saveFileTag.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/share.php',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/snippet.php',
    sValidator('query', v.object({ folder: v.optional(v.string()), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/thumbnail.php',
    sValidator('query', v.object({ folder: v.string(), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/zipStatus.php', sValidator('query', v.object({ k: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/capabilities.php',
    sValidator('query', v.partial(v.object({ folder: v.string(), sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createFolder.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folderName: v.pipe(v.string(), v.metadata({ examples: ['reports'] })),
        parent: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Parent folder (default root)'),
            v.metadata({ examples: ['root'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createShareFolderLink.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteFolder.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['userA/reports'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteShareFolderLink.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFile.php',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFolder.php',
    sValidator(
      'query',
      v.object({ token: v.string(), pass: v.optional(v.string()), path: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobStart.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        mode: v.picklist(['encrypt', 'decrypt']),
        totalFiles: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
        totalBytes: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionJobStatus.php',
    sValidator('query', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobTick.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        jobId: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4e5f6'] })),
        maxFiles: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionPlan.php',
    sValidator(
      'query',
      v.partial(v.object({ folder: v.string(), mode: v.picklist(['encrypt', 'decrypt']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getFolderColors.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/getFolderEncryption.php',
    sValidator('query', v.partial(v.object({ folder: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderList.php',
    sValidator('query', v.partial(v.object({ folder: v.string(), sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getShareFolderLinks.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/isEmpty.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/listChildren.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/moveFolder.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['move'] }))),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
        destSourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['s3-main'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/renameFolder.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        oldFolder: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
        newFolder: v.pipe(v.string(), v.metadata({ examples: ['team/quarter-1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/saveFolderColor.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        color: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Empty string clears'),
            v.metadata({ examples: ['#ff9900'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/setFolderEncryption.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        encrypted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/shareFolder.php',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/uploadToSharedFolder.php',
    sValidator(
      'form',
      v.object({
        token: v.pipe(v.string(), v.description('Share token')),
        pass: v.optional(v.pipe(v.string(), v.description('Share password (if required)'))),
        path: v.optional(
          v.pipe(v.string(), v.description('Optional subfolder path within the shared folder')),
        ),
        fileToUpload: v.pipe(v.file(), v.description('File to upload')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getProgress.php',
    sValidator('query', v.object({ folder: v.string(), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getViewedMap.php',
    sValidator('query', v.partial(v.object({ folder: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media/updateProgress.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        file: v.pipe(v.string(), v.metadata({ examples: ['video.mp4'] })),
        seconds: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [42.5] }),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
        completed: v.optional(v.nullable(v.boolean())),
        clear: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/onlyoffice/callback.php',
    sValidator('query', v.partial(v.object({ sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/config.php',
    sValidator(
      'query',
      v.partial(v.object({ folder: v.string(), file: v.string(), sourceId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/signed-download.php',
    sValidator('query', v.object({ tok: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/onlyoffice/status.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/audit/exportCsv.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/audit/list.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageChildren.php',
    sValidator('query', v.partial(v.object({ folder: v.string(), sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFilePermanent.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['root'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['large.zip'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFolderRecursive.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/archive'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageTopFiles.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/groups/list.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pro/groups/save.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator('json', v.object({ groups: v.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/portals/get.php', sValidator('query', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pro/portals/list.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/portals/publicMeta.php',
    sValidator('query', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/save.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator('json', v.object({ portals: v.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/submissions.php',
    sValidator('query', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/submitForm.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/uploadLogo.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'form',
      v.object({
        portal_logo: v.file(),
        slug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['client-portal'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/search/query.php',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/uploadBrandLogo.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator('form', v.object({ brand_logo: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/changePassword.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({
        oldPassword: v.pipe(v.string(), v.metadata({ examples: ['oldpass123'] })),
        newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
        confirmPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/profile/getCurrentUser.php', (c) => { throw new Error('Not implemented') })
  .get('/api/profile/getUserPermissions.php', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/profile/totp_disable.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_recover.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({ recovery_code: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_saveCode.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/totp_setup.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_verify.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({ totp_code: v.pipe(v.string(), v.metadata({ examples: ['123456'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/profile/updateUserPanel.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'json',
      v.object({ totp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/uploadPicture.php',
    sValidator('header', v.object({ 'x-csrf-token': v.string() })),
    sValidator(
      'form',
      v.object({
        profile_picture: v.pipe(
          v.file(),
          v.description('JPEG, PNG, or GIF image. Max size: 2 MB.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/siteConfig.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload/checkExisting.php',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/removeChunks.php',
    sValidator(
      'form',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['resumable_myupload123'] })),
        csrf_token: v.pipe(v.string(), v.description('CSRF token for this session')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/upload.php',
    sValidator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    sValidator(
      'form',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
