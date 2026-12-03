import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdminUpdateConfigRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/acl/getGrants.php',
    sValidator('query', type({ user: 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/acl/saveGrants.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addUser.php',
    sValidator('query', type({ 'setup?': 'string' })),
    sValidator('header', type({ 'x-csrf-token?': 'string' })),
    sValidator('json', type({ username: 'string', password: 'string', 'isAdmin?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/changeUserPassword.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ username: 'string', newPassword: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/clamavTest.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/diskUsageDeleteSnapshot.php',
    sValidator('header', type({ 'x-csrf-token?': 'string' })),
    sValidator('json', type({ 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/diskUsageSummary.php',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/diskUsageTriggerScan.php',
    sValidator('json', type({ 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/downloadProBundle.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/getConfig.php', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/getUsers.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/installProBundle.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('form', type({ bundle: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/oidcDebugInfo.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/oidcTest.php',
    sValidator('json', type({ 'providerUrl?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/readMetadata.php',
    sValidator('query', type({ file: "'share_links.json' | 'share_folder_links.json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/removeUser.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/resumableCleanup.php',
    sValidator(
      'json',
      type({
        'all?': type('boolean').describe('Sweep all sources when supported'),
        'purgeAll?': type('boolean').describe('Remove all resumable temp folders, ignoring TTL'),
        'sourceId?': type('string').describe('Optional source id to sweep'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setEncryptionKey.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ action: "'generate' | 'clear'", 'force?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setLicense.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ license: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/admin/updateConfig.php', sValidator('json', AdminUpdateConfigRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/updateUserPermissions.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/virusLog.php',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'format?': "'json' | 'csv'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/auth.php',
    sValidator(
      'json',
      type({
        username: 'string',
        password: 'string',
        'remember_me?': 'boolean',
        'totp_code?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/checkAuth.php', (c) => { throw new Error('Not implemented') })
  .get('/api/auth/login_basic.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auth/logout.php',
    sValidator('header', type({ 'x-csrf-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/token.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/copyFiles.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ source: 'string', destination: 'string', files: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createFile.php',
    sValidator('json', type({ folder: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createShareLink.php',
    sValidator(
      'json',
      type({
        folder: 'string',
        file: 'string',
        'expirationValue?': 'number.integer',
        'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
        'password?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteFiles.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ folder: 'string', files: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/file/deleteShareLink.php', sValidator('form', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/deleteTrashFiles.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type(type({ deleteAll: 'boolean' })).or(type({ files: 'string[]' }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/download.php',
    sValidator('query', type({ folder: 'string', file: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/downloadZip.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({
        folder: 'string',
        files: 'string[]',
        'format?': type("'zip' | '7z'").describe('Archive format'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/downloadZipFile.php',
    sValidator('query', type({ k: 'string', 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/extractZip.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ folder: 'string', files: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileList.php',
    sValidator('query', type({ folder: 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/getFileTag.php', sValidator('query', type({ 'sourceId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/file/getShareLinks.php', (c) => { throw new Error('Not implemented') })
  .get('/api/file/getTrashItems.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/file/moveFiles.php',
    sValidator('json', type({ source: 'string', destination: 'string', files: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/renameFile.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ folder: 'string', oldName: 'string', newName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/restoreFiles.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ files: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/saveFile.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ folder: 'string', fileName: 'string', content: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/saveFileTag.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({
        folder: 'string',
        file: 'string',
        'sourceId?': 'string',
        'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
        'deleteGlobal?': 'boolean',
        'tagToDelete?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/share.php',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/snippet.php',
    sValidator('query', type({ 'folder?': 'string', file: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/thumbnail.php',
    sValidator('query', type({ folder: 'string', file: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/file/zipStatus.php', sValidator('query', type({ k: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/capabilities.php',
    sValidator('query', type({ 'folder?': 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createFolder.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({
        folderName: 'string',
        'parent?': type('string | null').describe('Parent folder (default root)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createShareFolderLink.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({
        folder: 'string',
        'expirationValue?': 'number.integer',
        'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
        'password?': 'string',
        'allowUpload?': '0 | 1',
        'allowSubfolders?': '0 | 1',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteFolder.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ folder: 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteShareFolderLink.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFile.php',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFolder.php',
    sValidator('query', type({ token: 'string', 'pass?': 'string', 'path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobStart.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({
        folder: 'string',
        mode: "'encrypt' | 'decrypt'",
        'totalFiles?': 'number.integer',
        'totalBytes?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionJobStatus.php',
    sValidator('query', type({ jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobTick.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ jobId: 'string', 'maxFiles?': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionPlan.php',
    sValidator('query', type({ 'folder?': 'string', 'mode?': "'encrypt' | 'decrypt'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getFolderColors.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/getFolderEncryption.php',
    sValidator('query', type({ 'folder?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderList.php',
    sValidator('query', type({ 'folder?': 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/getShareFolderLinks.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/folder/isEmpty.php',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/listChildren.php',
    sValidator(
      'query',
      type({
        'folder?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/moveFolder.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({
        source: 'string',
        destination: 'string',
        'mode?': 'string',
        'sourceId?': 'string',
        'destSourceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/renameFolder.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ oldFolder: 'string', newFolder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/saveFolderColor.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({ folder: 'string', 'color?': type('string | null').describe('Empty string clears') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/setFolderEncryption.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ folder: 'string', encrypted: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/shareFolder.php',
    sValidator(
      'query',
      type({
        token: 'string',
        'pass?': 'string',
        'path?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/uploadToSharedFolder.php',
    sValidator(
      'form',
      type({
        token: type('string').describe('Share token'),
        'pass?': type('string').describe('Share password (if required)'),
        'path?': type('string').describe('Optional subfolder path within the shared folder'),
        fileToUpload: type('File').describe('File to upload'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getProgress.php',
    sValidator('query', type({ folder: 'string', file: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/media/getViewedMap.php', sValidator('query', type({ 'folder?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/media/updateProgress.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/onlyoffice/callback.php',
    sValidator('query', type({ 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/config.php',
    sValidator('query', type({ 'folder?': 'string', 'file?': 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/signed-download.php',
    sValidator('query', type({ tok: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/onlyoffice/status.php', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pro/audit/exportCsv.php',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/audit/list.php',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageChildren.php',
    sValidator('query', type({ 'folder?': 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFilePermanent.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ 'folder?': 'string', name: 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFolderRecursive.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ folder: 'string', 'sourceId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageTopFiles.php',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sourceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/groups/list.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pro/groups/save.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ groups: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/portals/get.php', sValidator('query', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/pro/portals/list.php', (c) => { throw new Error('Not implemented') })
  .get('/api/pro/portals/publicMeta.php', sValidator('query', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pro/portals/save.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ portals: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pro/portals/submissions.php', sValidator('query', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pro/portals/submitForm.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({
        slug: 'string',
        form: type({
          'name?': 'string',
          'email?': 'string',
          'reference?': 'string',
          'notes?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/uploadLogo.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('form', type({ portal_logo: 'File', 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/search/query.php',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/uploadBrandLogo.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('form', type({ brand_logo: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/changePassword.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'json',
      type({ oldPassword: 'string', newPassword: 'string', confirmPassword: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/profile/getCurrentUser.php', (c) => { throw new Error('Not implemented') })
  .get('/api/profile/getUserPermissions.php', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/profile/totp_disable.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_recover.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ recovery_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_saveCode.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/totp_setup.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_verify.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ totp_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/profile/updateUserPanel.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator('json', type({ totp_enabled: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/uploadPicture.php',
    sValidator('header', type({ 'x-csrf-token': 'string' })),
    sValidator(
      'form',
      type({ profile_picture: type('File').describe('JPEG, PNG, or GIF image. Max size: 2 MB.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/siteConfig.php', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload/checkExisting.php',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/removeChunks.php',
    sValidator(
      'form',
      type({
        folder: 'string',
        csrf_token: type('string').describe('CSRF token for this session'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/upload.php',
    sValidator('header', type({ 'x-csrf-token?': 'string' })),
    sValidator(
      'form',
      type({
        fileToUpload: type('File').describe('File or chunk payload.'),
        'folder?': type('string').describe("Target folder (defaults to 'root' if omitted)."),
        'csrf_token?': type('string').describe('CSRF token (form fallback).'),
        'upload_token?': type('string').describe(
          'Legacy alias for CSRF token (accepted by server).',
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
