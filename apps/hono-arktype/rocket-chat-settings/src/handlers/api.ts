import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/settings.public',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_id?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/settings.oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/settings',
    sValidator(
      'query',
      type({
        'includeDefaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings',
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        settings: type(
          type(
            type({
              _id: type('string').describe('The unique ID of the setting.'),
              value: type('unknown').describe(
                'The value to set for the setting. The accepted type depends on the setting.',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('The list of settings to update.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.addCustomOAuth',
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the custom OAuth method that you want to add.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.removeCustomOAuth',
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'The name of the custom OAuth service that you want to remove.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.refreshOAuthServices',
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/:_id',
    sValidator('param', type({ _id: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/:_id',
    sValidator('param', type({ _id: 'string' })),
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        value: type('string').describe('The value to update the setting.'),
        'color?': type('string').describe('The color code to update the setting.'),
        'editor?': type('string').describe(
          'The editor key, with color value. Required, if color was set.',
        ),
        'execute?': type('boolean').describe('To trigger a action-button.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/setupWizard.parameters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/service.configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/cloud.connectWorkspace',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        token: type('string').describe(
          'The registration token from your Rocket.Chat Cloud account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/cloud.manualRegister',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({ cloudBlob: type('string').describe('Enter the workspace deployment ID.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.registrationStatus',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.workspaceRegisterData',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.txt',
    sValidator('query', type({ url: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.srv',
    sValidator('query', type({ url: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchMyKeys',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.getUsersOfRoomWithoutKey',
    sValidator('query', type({ rid: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setRoomKeyID',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        rid: type('string').describe('The room ID.'),
        keyID: type('string').describe(
          'The key that you want to set for the room. Enter a unique string.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setUserPublicAndPrivateKeys',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        public_key: type('string').describe('Enter a unique string as your public key.'),
        private_key: type('string').describe('Enter a unique string as your private key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.updateGroupKey',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        uid: type('string').describe('The user ID whose key you want to update.'),
        rid: type('string').describe('The room ID.'),
        key: type('string').describe('The updated key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.requestSubscriptionKeys',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.acceptSuggestedGroupKey',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator('json', type({ rid: type('string').describe('The room ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.rejectSuggestedGroupKey',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator('json', type({ rid: type('string').describe('The room ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchUsersWaitingForGroupKey',
    sValidator(
      'query',
      type({
        roomIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        usersSuggestedGroupKeys: type({
          '[string]': type(
            type({
              _id: type('string').describe('The ID of the user to suggest the key to.'),
              key: type('string').describe(
                "The room key, encrypted with the user's E2E public key.",
              ),
              'oldKeys?': type(
                type({
                  'e2eKeyId?': type('string').describe('The ID of the previous room key.'),
                  'ts?': type('string').describe(
                    'The date and time the key was replaced, as an ISO 8601 string.',
                  ),
                  'E2EKey?': type('string').describe(
                    "The previous room key, encrypted with the user's E2E public key.",
                  ),
                }),
              )
                .array()
                .describe(
                  "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                ),
            }),
          ).array(),
        }).describe(
          'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.resetRoomKey',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        rid: type('string').describe('The room ID.'),
        e2eKey: type('string').describe(
          "The new room key, encrypted with the authenticated user's E2E public key.",
        ),
        e2eKeyId: type('string').describe('The ID of the new room key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploadImportFile',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        binaryContent: type('string').describe('The uploaded file.'),
        importerKey: type('string').describe(
          'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        ),
        fileName: type('string').describe('The name of the file to be imported.'),
        contentType: type('string').describe(
          'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPublicImportFile',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        fileUrl: type('string').describe(
          'The url of the file. It must start with `http` or `https`.',
        ),
        importerKey: type('string').describe(
          'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/startImport',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        input: type({
          users: type({
            'all?': type('boolean').describe('Set to `true` to import all users.'),
            'list?': type('string[]').describe(
              'When `all` is false, list the record IDs of users to be imported.',
            ),
          }).describe(
            'An object of the users to be imported. If `all` is true, `list` is ignored.',
          ),
          channels: type({
            'all?': type('boolean').describe('Set to `true` to import all channels.'),
            'list?': type('string[]').describe(
              'When `all` is false, list the record IDs of channels to be imported.',
            ),
          }).describe('An object of the channels to import. If `all` is true, `list` is ignored.'),
        }).describe('The input object contains two arrays: `users` and `channels`.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportFileData',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportProgress',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getLatestImportOperations',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingFiles',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingAvatars',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getCurrentImportOperation',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importers.list',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.new',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.addUsers',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        'users?': type(
          type({
            'username?': type('string').describe('The user name.'),
            emails: type('string[]').describe('The user email addresses.'),
            importIds: type('string[]').describe('A list of IDs that can identify the user.'),
            'name?': type('string').describe("The user's display name."),
            'password?': type('string').describe('A password to assign to this user.'),
            'utcOffset?': type('number').describe(
              "The user's timezone, in number of hours relative to UTC.",
            ),
            'roles?': type('string[]').describe('A list of roles to assign to the user'),
            'type?': type('string').describe('The user type, must be either "user" or "bot".'),
            'bio?': type('string').describe("The user's profile bio."),
            'deleted?': type('boolean').describe('Was the user deleted from the previous system?'),
            'avatarUrl?': type('string').describe("A URL pointing to the user's avatar picture."),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.run',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/import.status',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.clear',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instances.get',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportsByUsers',
    sValidator(
      'query',
      type({
        'oldest?': 'string',
        'latest?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportedMessages',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        userId: 'string',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reports',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        msgId: 'string',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportInfo',
    sValidator('query', type({ reportId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissReports',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        'userId?': type('string').describe(
          'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
        ),
        'msgId?': type('string').describe(
          'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.user.deleteReportedMessages',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({ userId: type('string').describe('The ID of the user whose reports to dismiss.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissUserReports',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
        ),
        'reason?': type('string').describe('Enter a reason for dismissing the reported user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportsByUserId',
    sValidator('query', type({ userId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.userReports',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list.all',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info',
    sValidator('query', type({ sessionId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info.admin',
    sValidator('query', type({ sessionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout.me',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator('json', type({ sessionId: type('string').describe('The session ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout',
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator('json', type({ sessionId: type('string').describe('The session ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pw.getPolicy',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.capabilities',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.list',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.info',
    sValidator('query', type({ callId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.providers',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.start',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          'Enter the room ID where you want to start the video call.',
        ),
        'title?': type('string').describe('Enter a title for the video call.'),
        'allowRinging?': type('boolean').describe(
          'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.join',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        callId: type('string').describe(
          'Enter the video conference call ID that you want to join.',
        ),
        'state?': type({
          'mic?': type('boolean').describe('Whether the microphone starts muted or unmuted.'),
          'cam?': type('boolean').describe('Whether the camera starts enabled or disabled.'),
        }).describe('Object containing initial device states.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.cancel',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({ callId: type('string').describe('Enter the call ID that you want to cancel.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.decline',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({ callId: type('string').describe('The video conference call ID.'), '+': 'reject' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.leave',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({ callId: type('string').describe('The video conference call ID.'), '+': 'reject' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.heartbeat',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({ callId: type('string').describe('The video conference call ID.'), '+': 'reject' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.ring',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        callId: type('string').describe('The video conference call ID.'),
        userId: type('string').describe(
          'The user ID (not the username) of the conference member to ring.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.add-participants',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        callId: type('string').describe('The video conference call ID.'),
        users: type('string[]')
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
          ),
        'ring?': type('boolean').describe(
          'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.rename',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        callId: type('string').describe('The video conference call ID.'),
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The new conference title. Leading and trailing spaces are removed.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.share-chat',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        callId: type('string').describe('The video conference call ID.'),
        mode: type("'invite' | 'discussion'").describe(
          'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.joinable',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.state',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.info',
    sValidator('query', type({ callId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit.auditions',
    sValidator(
      'query',
      type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.messages',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        'rid?': type('string').describe('The ID of the room to search in. Optional.'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The beginning of the period to search, as an ISO date string.'),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end of the period to search, as an ISO date string.'),
        users: type('string[]').describe('The usernames whose messages are audited.'),
        msg: type('string | null').describe('The text to search for in the messages.'),
        type: type('string').describe(
          'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
        ),
        'visitor?': type('string | null').describe('The ID of the Omnichannel visitor to audit.'),
        'agent?': type('string | null').describe('The ID of the Omnichannel agent to audit.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.omnichannelMessages',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The beginning of the period to search, as an ISO date string.'),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end of the period to search, as an ISO date string.'),
        users: type('string[]').describe('The usernames associated with the audit search.'),
        msg: type('string | null').describe('The text to search for in the messages.'),
        type: type('string').describe('The audit type recorded in the audit log.'),
        'visitor?': type('string | null').describe('The ID of the Omnichannel visitor to audit.'),
        'agent?': type('string | null').describe('The ID of the Omnichannel agent to audit.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
