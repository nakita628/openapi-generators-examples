import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AdminUpdateConfigRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/acl/getGrants.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, sourceId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/acl/saveGrants.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            user: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
            sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
            grants: Schema.Struct({}).annotate({ description: 'Map of folder -> capabilities' }),
          }),
          Schema.Struct({
            sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
            changes: Schema.Array(
              Schema.Struct({
                user: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
                grants: Schema.Struct({}),
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addUser.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ setup: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
          password: Schema.String.annotate({ jsonSchemaExamples: ['securepassword'] }),
          isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/changeUserPassword.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
          newPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass123'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/clamavTest.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/diskUsageDeleteSnapshot.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/diskUsageSummary.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topFolders: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          topFiles: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/diskUsageTriggerScan.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/downloadProBundle.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/getConfig.php', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/getUsers.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/installProBundle.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(Schema.Struct({ bundle: Schema.instanceOf(File) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/oidcDebugInfo.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/oidcTest.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerUrl: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://issuer.example.com'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/readMetadata.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.Literals(['share_links.json', 'share_folder_links.json']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/removeUser.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/resumableCleanup.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Sweep all sources when supported',
              jsonSchemaExamples: [true],
            }),
          ),
          purgeAll: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Remove all resumable temp folders, ignoring TTL',
              jsonSchemaExamples: [true],
            }),
          ),
          sourceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional source id to sweep',
              jsonSchemaExamples: ['local'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setEncryptionKey.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['generate', 'clear']),
          force: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setLicense.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.String.annotate({ jsonSchemaExamples: ['FRPRO-XXXX-XXXX'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/updateConfig.php',
    sValidator('json', Schema.toStandardSchemaV1(AdminUpdateConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/updateUserPermissions.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.Array(
            Schema.Struct({
              username: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
              ),
              folderOnly: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              readOnly: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              disableUpload: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/virusLog.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'csv'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/auth.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
          password: Schema.String.annotate({ jsonSchemaExamples: ['secretpassword'] }),
          remember_me: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          totp_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123456'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/checkAuth.php', (c) => { throw new Error('Not implemented') })
  .get('/api/auth/login_basic.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auth/logout.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/token.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/copyFiles.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['userA/projects'] }),
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['report.pdf', 'notes.txt']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createFile.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['new.txt'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createShareLink.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          file: Schema.String.annotate({ jsonSchemaExamples: ['invoice.pdf'] }),
          expirationValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
          ),
          expirationUnit: Schema.optionalKey(
            Schema.Literals(['seconds', 'minutes', 'hours', 'days']).annotate({
              jsonSchemaExamples: ['minutes'],
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteFiles.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['old.docx', 'draft.md']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteShareLink.php',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteTrashFiles.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ deleteAll: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }) }),
          Schema.Struct({
            files: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['trash/abc', 'trash/def']],
            }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/download.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/downloadZip.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          files: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['a.jpg', 'b.png']] }),
          format: Schema.optionalKey(
            Schema.Literals(['zip', '7z']).annotate({
              description: 'Archive format',
              jsonSchemaExamples: ['zip'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/downloadZipFile.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ k: Schema.String, name: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/extractZip.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['archive.zip', 'archive.7z']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileList.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folder: Schema.String, sourceId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileTag.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/getShareLinks.php', (c) => { throw new Error('Not implemented') })
  .get('/api/file/getTrashItems.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/moveFiles.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ jsonSchemaExamples: ['inbox'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
          files: Schema.Array(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/renameFile.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          oldName: Schema.String.annotate({ jsonSchemaExamples: ['old.pdf'] }),
          newName: Schema.String.annotate({ jsonSchemaExamples: ['new.pdf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/restoreFiles.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['trash/12345.json']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/saveFile.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          fileName: Schema.String.annotate({ jsonSchemaExamples: ['readme.txt'] }),
          content: Schema.String.annotate({ jsonSchemaExamples: ['Hello world'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/saveFileTag.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          file: Schema.String.annotate({ jsonSchemaExamples: ['doc.md'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['work'] })),
                color: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['#ff0000'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  { name: 'work', color: '#ff0000' },
                  { name: 'urgent', color: '#00ff00' },
                ],
              ],
            }),
          ),
          deleteGlobal: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          tagToDelete: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/share.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
          ),
          inline: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/snippet.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folder: Schema.optionalKey(Schema.String), file: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/thumbnail.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/zipStatus.php',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ k: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/capabilities.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createFolder.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderName: Schema.String.annotate({ jsonSchemaExamples: ['reports'] }),
          parent: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Parent folder (default root)',
              jsonSchemaExamples: ['root'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createShareFolderLink.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          expirationValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
          ),
          expirationUnit: Schema.optionalKey(
            Schema.Literals(['seconds', 'minutes', 'hours', 'days']).annotate({
              jsonSchemaExamples: ['minutes'],
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          allowUpload: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [0] }),
          ),
          allowSubfolders: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteFolder.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['userA/reports'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteShareFolderLink.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ jsonSchemaExamples: ['sf_abc123'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFile.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          inline: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFolder.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobStart.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          mode: Schema.Literals(['encrypt', 'decrypt']),
          totalFiles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          totalBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionJobStatus.php',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobTick.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.annotate({ jsonSchemaExamples: ['a1b2c3d4e5f6'] }),
          maxFiles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionPlan.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.Literals(['encrypt', 'decrypt'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getFolderColors.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/getFolderEncryption.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderList.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getShareFolderLinks.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/isEmpty.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          depth: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2000),
              ),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/moveFolder.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ jsonSchemaExamples: ['team/q1'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
          mode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['move'] })),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
          destSourceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['s3-main'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/renameFolder.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oldFolder: Schema.String.annotate({ jsonSchemaExamples: ['team/q1'] }),
          newFolder: Schema.String.annotate({ jsonSchemaExamples: ['team/quarter-1'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/saveFolderColor.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Empty string clears',
              jsonSchemaExamples: ['#ff9900'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/setFolderEncryption.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          encrypted: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/shareFolder.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/uploadToSharedFolder.php',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'Share token' }),
          pass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Share password (if required)' }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional subfolder path within the shared folder',
            }),
          ),
          fileToUpload: Schema.instanceOf(File).annotate({ description: 'File to upload' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getProgress.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getViewedMap.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media/updateProgress.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          file: Schema.String.annotate({ jsonSchemaExamples: ['video.mp4'] }),
          seconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [42.5] }),
          ),
          duration: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({ jsonSchemaExamples: [3600] }),
          ),
          completed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          clear: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/onlyoffice/callback.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/config.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/signed-download.php',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ tok: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/onlyoffice/status.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/audit/exportCsv.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5000),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageChildren.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFilePermanent.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['root'] })),
          name: Schema.String.annotate({ jsonSchemaExamples: ['large.zip'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFolderRecursive.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/archive'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageTopFiles.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/groups/list.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pro/groups/save.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ groups: Schema.Struct({}) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/get.php',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/portals/list.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/portals/publicMeta.php',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/save.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ portals: Schema.Struct({}) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/submissions.php',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/submitForm.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ jsonSchemaExamples: ['client-portal'] }),
          form: Schema.Struct({
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] })),
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['jane@example.com'] }),
            ),
            reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
            ),
            notes: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Please review'] }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/uploadLogo.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portal_logo: Schema.instanceOf(File),
          slug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client-portal'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/search/query.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sourceId: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/uploadBrandLogo.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(Schema.Struct({ brand_logo: Schema.instanceOf(File) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/changePassword.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oldPassword: Schema.String.annotate({ jsonSchemaExamples: ['oldpass123'] }),
          newPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass456'] }),
          confirmPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass456'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/profile/getCurrentUser.php', (c) => { throw new Error('Not implemented') })
  .get('/api/profile/getUserPermissions.php', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/profile/totp_disable.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_recover.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recovery_code: Schema.String.annotate({ jsonSchemaExamples: ['ABC123DEF456'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_saveCode.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/totp_setup.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_verify.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ totp_code: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/profile/updateUserPanel.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ totp_enabled: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/uploadPicture.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profile_picture: Schema.instanceOf(File).annotate({
            description: 'JPEG, PNG, or GIF image. Max size: 2 MB.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/siteConfig.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload/checkExisting.php',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
          files: Schema.Array(
            Schema.Struct({
              path: Schema.String.annotate({ jsonSchemaExamples: ['team/reports/report.pdf'] }),
              size: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ jsonSchemaExamples: [123456] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/removeChunks.php',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['resumable_myupload123'] }),
          csrf_token: Schema.String.annotate({ description: 'CSRF token for this session' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/upload.php',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileToUpload: Schema.instanceOf(File).annotate({ description: 'File or chunk payload.' }),
          folder: Schema.optionalKey(
            Schema.String.annotate({
              description: "Target folder (defaults to 'root' if omitted).",
              jsonSchemaExamples: ['root'],
            }),
          ),
          csrf_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'CSRF token (form fallback).' }),
          ),
          upload_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Legacy alias for CSRF token (accepted by server).',
            }),
          ),
          resumableChunkNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resumableTotalChunks: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resumableChunkSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resumableCurrentChunkSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resumableTotalSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resumableType: Schema.optionalKey(Schema.String),
          resumableIdentifier: Schema.optionalKey(Schema.String),
          resumableFilename: Schema.optionalKey(Schema.String),
          resumableRelativePath: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
