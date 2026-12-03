import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AdminUpdateConfigRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/acl/getGrants.php',
    tbValidator(
      'query',
      Type.Object({ user: Type.String(), sourceId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/acl/saveGrants.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          user: Type.String({ examples: ['johndoe'] }),
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
          grants: Type.Object({}, { description: 'Map of folder -> capabilities' }),
        }),
        Type.Object({
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
          changes: Type.Array(
            Type.Object({ user: Type.String({ examples: ['johndoe'] }), grants: Type.Object({}) }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addUser.php',
    tbValidator('query', Type.Object({ setup: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({ examples: ['johndoe'] }),
        password: Type.String({ examples: ['securepassword'] }),
        isAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/changeUserPassword.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({ examples: ['johndoe'] }),
        newPassword: Type.String({ examples: ['newpass123'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/clamavTest.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/diskUsageDeleteSnapshot.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ sourceId: Type.Optional(Type.String({ examples: ['local'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/diskUsageSummary.php',
    tbValidator(
      'query',
      Type.Object({
        topFolders: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        topFiles: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sourceId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/diskUsageTriggerScan.php',
    tbValidator(
      'json',
      Type.Object({ sourceId: Type.Optional(Type.String({ examples: ['local'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/downloadProBundle.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/getConfig.php', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/getUsers.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/installProBundle.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('form', Type.Object({ bundle: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/oidcDebugInfo.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/oidcTest.php',
    tbValidator(
      'json',
      Type.Object({
        providerUrl: Type.Optional(Type.String({ examples: ['https://issuer.example.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/readMetadata.php',
    tbValidator(
      'query',
      Type.Object({
        file: Type.Union([
          Type.Literal('share_links.json'),
          Type.Literal('share_folder_links.json'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/removeUser.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('json', Type.Object({ username: Type.String({ examples: ['johndoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/resumableCleanup.php',
    tbValidator(
      'json',
      Type.Object({
        all: Type.Optional(
          Type.Boolean({ description: 'Sweep all sources when supported', examples: [true] }),
        ),
        purgeAll: Type.Optional(
          Type.Boolean({
            description: 'Remove all resumable temp folders, ignoring TTL',
            examples: [true],
          }),
        ),
        sourceId: Type.Optional(
          Type.String({ description: 'Optional source id to sweep', examples: ['local'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setEncryptionKey.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union([Type.Literal('generate'), Type.Literal('clear')]),
        force: Type.Optional(Type.Boolean({ examples: [false] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setLicense.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('json', Type.Object({ license: Type.String({ examples: ['FRPRO-XXXX-XXXX'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/updateConfig.php',
    tbValidator('json', AdminUpdateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/updateUserPermissions.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        permissions: Type.Array(
          Type.Object({
            username: Type.Optional(Type.String({ examples: ['johndoe'] })),
            folderOnly: Type.Optional(Type.Boolean({ examples: [true] })),
            readOnly: Type.Optional(Type.Boolean({ examples: [false] })),
            disableUpload: Type.Optional(Type.Boolean({ examples: [false] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/virusLog.php',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('csv')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/auth.php',
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({ examples: ['johndoe'] }),
        password: Type.String({ examples: ['secretpassword'] }),
        remember_me: Type.Optional(Type.Boolean({ examples: [true] })),
        totp_code: Type.Optional(Type.String({ examples: ['123456'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/checkAuth.php', (c) => { throw new Error('Not implemented') })
  .get('/api/auth/login_basic.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auth/logout.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/token.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/copyFiles.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        source: Type.String({ examples: ['root'] }),
        destination: Type.String({ examples: ['userA/projects'] }),
        files: Type.Array(Type.String(), { examples: [['report.pdf', 'notes.txt']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createFile.php',
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        name: Type.String({ examples: ['new.txt'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createShareLink.php',
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        file: Type.String({ examples: ['invoice.pdf'] }),
        expirationValue: Type.Optional(Type.Integer({ examples: [60] })),
        expirationUnit: Type.Optional(
          Type.Union(
            [
              Type.Literal('seconds'),
              Type.Literal('minutes'),
              Type.Literal('hours'),
              Type.Literal('days'),
            ],
            { examples: ['minutes'] },
          ),
        ),
        password: Type.Optional(Type.String({ examples: [''] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteFiles.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        files: Type.Array(Type.String(), { examples: [['old.docx', 'draft.md']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteShareLink.php',
    tbValidator('form', Type.Object({ token: Type.String({ examples: ['abc123'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteTrashFiles.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ deleteAll: Type.Boolean({ examples: [true] }) }),
        Type.Object({
          files: Type.Array(Type.String(), { examples: [['trash/abc', 'trash/def']] }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/download.php',
    tbValidator('query', Type.Object({ folder: Type.String(), file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/downloadZip.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        files: Type.Array(Type.String(), { examples: [['a.jpg', 'b.png']] }),
        format: Type.Optional(
          Type.Union([Type.Literal('zip'), Type.Literal('7z')], {
            description: 'Archive format',
            examples: ['zip'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/downloadZipFile.php',
    tbValidator('query', Type.Object({ k: Type.String(), name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/extractZip.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        files: Type.Array(Type.String(), { examples: [['archive.zip', 'archive.7z']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileList.php',
    tbValidator(
      'query',
      Type.Object({ folder: Type.String(), sourceId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileTag.php',
    tbValidator('query', Type.Object({ sourceId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/getShareLinks.php', (c) => { throw new Error('Not implemented') })
  .get('/api/file/getTrashItems.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/moveFiles.php',
    tbValidator(
      'json',
      Type.Object({
        source: Type.String({ examples: ['inbox'] }),
        destination: Type.String({ examples: ['archive'] }),
        files: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/renameFile.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        oldName: Type.String({ examples: ['old.pdf'] }),
        newName: Type.String({ examples: ['new.pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/restoreFiles.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({ files: Type.Array(Type.String(), { examples: [['trash/12345.json']] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/saveFile.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        fileName: Type.String({ examples: ['readme.txt'] }),
        content: Type.String({ examples: ['Hello world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/saveFileTag.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        file: Type.String({ examples: ['doc.md'] }),
        sourceId: Type.Optional(Type.String({ examples: ['local'] })),
        tags: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ examples: ['work'] })),
              color: Type.Optional(Type.String({ examples: ['#ff0000'] })),
            }),
            {
              examples: [
                [
                  { name: 'work', color: '#ff0000' },
                  { name: 'urgent', color: '#00ff00' },
                ],
              ],
            },
          ),
        ),
        deleteGlobal: Type.Optional(Type.Boolean({ examples: [false] })),
        tagToDelete: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/share.php',
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        pass: Type.Optional(Type.String()),
        view: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        inline: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/snippet.php',
    tbValidator(
      'query',
      Type.Object({ folder: Type.Optional(Type.String()), file: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/thumbnail.php',
    tbValidator('query', Type.Object({ folder: Type.String(), file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/zipStatus.php',
    tbValidator('query', Type.Object({ k: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/capabilities.php',
    tbValidator(
      'query',
      Type.Object({ folder: Type.Optional(Type.String()), sourceId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createFolder.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folderName: Type.String({ examples: ['reports'] }),
        parent: Type.Optional(
          Type.Union([
            Type.String({ description: 'Parent folder (default root)', examples: ['root'] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createShareFolderLink.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['team/reports'] }),
        expirationValue: Type.Optional(Type.Integer({ examples: [60] })),
        expirationUnit: Type.Optional(
          Type.Union(
            [
              Type.Literal('seconds'),
              Type.Literal('minutes'),
              Type.Literal('hours'),
              Type.Literal('days'),
            ],
            { examples: ['minutes'] },
          ),
        ),
        password: Type.Optional(Type.String({ examples: [''] })),
        allowUpload: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0] }),
        ),
        allowSubfolders: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteFolder.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['userA/reports'] }),
        sourceId: Type.Optional(Type.String({ examples: ['local'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteShareFolderLink.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('json', Type.Object({ token: Type.String({ examples: ['sf_abc123'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFile.php',
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        pass: Type.Optional(Type.String()),
        file: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        inline: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFolder.php',
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        pass: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobStart.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['team/reports'] }),
        mode: Type.Union([Type.Literal('encrypt'), Type.Literal('decrypt')]),
        totalFiles: Type.Optional(Type.Integer({ examples: [0] })),
        totalBytes: Type.Optional(Type.Integer({ examples: [0] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionJobStatus.php',
    tbValidator('query', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobTick.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        jobId: Type.String({ examples: ['a1b2c3d4e5f6'] }),
        maxFiles: Type.Optional(Type.Integer({ examples: [2] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionPlan.php',
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        mode: Type.Optional(Type.Union([Type.Literal('encrypt'), Type.Literal('decrypt')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getFolderColors.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/getFolderEncryption.php',
    tbValidator('query', Type.Object({ folder: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderList.php',
    tbValidator(
      'query',
      Type.Object({ folder: Type.Optional(Type.String()), sourceId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getShareFolderLinks.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/isEmpty.php',
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        sourceId: Type.Optional(Type.String()),
        deep: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        depth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/listChildren.php',
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2000,
              () => 'must be <= 2000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/moveFolder.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        source: Type.String({ examples: ['team/q1'] }),
        destination: Type.String({ examples: ['archive'] }),
        mode: Type.Optional(Type.String({ examples: ['move'] })),
        sourceId: Type.Optional(Type.String({ examples: ['local'] })),
        destSourceId: Type.Optional(Type.String({ examples: ['s3-main'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/renameFolder.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        oldFolder: Type.String({ examples: ['team/q1'] }),
        newFolder: Type.String({ examples: ['team/quarter-1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/saveFolderColor.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['team/reports'] }),
        color: Type.Optional(
          Type.Union([
            Type.String({ description: 'Empty string clears', examples: ['#ff9900'] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/setFolderEncryption.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['team/reports'] }),
        encrypted: Type.Boolean({ examples: [true] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/shareFolder.php',
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        pass: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/uploadToSharedFolder.php',
    tbValidator(
      'form',
      Type.Object({
        token: Type.String({ description: 'Share token' }),
        pass: Type.Optional(Type.String({ description: 'Share password (if required)' })),
        path: Type.Optional(
          Type.String({ description: 'Optional subfolder path within the shared folder' }),
        ),
        fileToUpload: Type.String({ description: 'File to upload' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getProgress.php',
    tbValidator('query', Type.Object({ folder: Type.String(), file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getViewedMap.php',
    tbValidator('query', Type.Object({ folder: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media/updateProgress.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        file: Type.String({ examples: ['video.mp4'] }),
        seconds: Type.Optional(Type.Number({ examples: [42.5] })),
        duration: Type.Optional(Type.Union([Type.Number({ examples: [3600] }), Type.Null()])),
        completed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        clear: Type.Optional(Type.Boolean({ examples: [false] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/onlyoffice/callback.php',
    tbValidator('query', Type.Object({ sourceId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/config.php',
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        file: Type.Optional(Type.String()),
        sourceId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/signed-download.php',
    tbValidator('query', Type.Object({ tok: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/onlyoffice/status.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/audit/exportCsv.php',
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        action: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/audit/list.php',
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        action: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageChildren.php',
    tbValidator(
      'query',
      Type.Object({ folder: Type.Optional(Type.String()), sourceId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFilePermanent.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.Optional(Type.String({ examples: ['root'] })),
        name: Type.String({ examples: ['large.zip'] }),
        sourceId: Type.Optional(Type.String({ examples: ['local'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFolderRecursive.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['team/archive'] }),
        sourceId: Type.Optional(Type.String({ examples: ['local'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageTopFiles.php',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sourceId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/groups/list.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pro/groups/save.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('json', Type.Object({ groups: Type.Object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/get.php',
    tbValidator('query', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/portals/list.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/portals/publicMeta.php',
    tbValidator('query', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/save.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('json', Type.Object({ portals: Type.Object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/submissions.php',
    tbValidator('query', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/submitForm.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        slug: Type.String({ examples: ['client-portal'] }),
        form: Type.Object({
          name: Type.Optional(Type.String({ examples: ['Jane Doe'] })),
          email: Type.Optional(Type.String({ examples: ['jane@example.com'] })),
          reference: Type.Optional(Type.String({ examples: ['PO-123'] })),
          notes: Type.Optional(Type.String({ examples: ['Please review'] })),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/uploadLogo.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        portal_logo: Type.String(),
        slug: Type.Optional(Type.String({ examples: ['client-portal'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/search/query.php',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sourceId: Type.Optional(Type.String()),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/uploadBrandLogo.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('form', Type.Object({ brand_logo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/changePassword.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        oldPassword: Type.String({ examples: ['oldpass123'] }),
        newPassword: Type.String({ examples: ['newpass456'] }),
        confirmPassword: Type.String({ examples: ['newpass456'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/profile/getCurrentUser.php', (c) => { throw new Error('Not implemented') })
  .get('/api/profile/getUserPermissions.php', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/profile/totp_disable.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_recover.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'json',
      Type.Object({ recovery_code: Type.String({ examples: ['ABC123DEF456'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_saveCode.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/totp_setup.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_verify.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('json', Type.Object({ totp_code: Type.String({ examples: ['123456'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/profile/updateUserPanel.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator('json', Type.Object({ totp_enabled: Type.Boolean({ examples: [false] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/uploadPicture.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        profile_picture: Type.String({ description: 'JPEG, PNG, or GIF image. Max size: 2 MB.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/siteConfig.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload/checkExisting.php',
    tbValidator(
      'json',
      Type.Object({
        folder: Type.String({ examples: ['root'] }),
        sourceId: Type.Optional(Type.String({ examples: ['local'] })),
        files: Type.Array(
          Type.Object({
            path: Type.String({ examples: ['team/reports/report.pdf'] }),
            size: Type.Optional(Type.Integer({ examples: [123456] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/removeChunks.php',
    tbValidator(
      'form',
      Type.Object({
        folder: Type.String({ examples: ['resumable_myupload123'] }),
        csrf_token: Type.String({ description: 'CSRF token for this session' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/upload.php',
    tbValidator('header', Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        fileToUpload: Type.String({ description: 'File or chunk payload.' }),
        folder: Type.Optional(
          Type.String({
            description: "Target folder (defaults to 'root' if omitted).",
            examples: ['root'],
          }),
        ),
        csrf_token: Type.Optional(Type.String({ description: 'CSRF token (form fallback).' })),
        upload_token: Type.Optional(
          Type.String({ description: 'Legacy alias for CSRF token (accepted by server).' }),
        ),
        resumableChunkNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resumableTotalChunks: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resumableChunkSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resumableCurrentChunkSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resumableTotalSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resumableType: Type.Optional(Type.String()),
        resumableIdentifier: Type.Optional(Type.String()),
        resumableFilename: Type.Optional(Type.String()),
        resumableRelativePath: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
