import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/settings.public',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          _id: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/settings.oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/settings',
    sValidator(
      'query',
      v.partial(
        v.object({
          includeDefaults: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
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
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings',
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        settings: v.pipe(
          v.pipe(
            v.array(
              v.object({
                _id: v.pipe(v.string(), v.description('The unique ID of the setting.')),
                value: v.pipe(
                  v.any(),
                  v.description(
                    'The value to set for the setting. The accepted type depends on the setting.',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          v.description('The list of settings to update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.addCustomOAuth',
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the custom OAuth method that you want to add.'),
          v.metadata({ examples: ['MyCustomOAuth'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.removeCustomOAuth',
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('The name of the custom OAuth service that you want to remove.'),
          v.metadata({ examples: ['myProvider'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.refreshOAuthServices',
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        value: v.pipe(
          v.string(),
          v.description('The value to update the setting.'),
          v.metadata({ examples: ['My Workspace'] }),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('The color code to update the setting.'),
            v.metadata({ examples: ['#04436A'] }),
          ),
        ),
        editor: v.optional(
          v.pipe(
            v.string(),
            v.description('The editor key, with color value. Required, if color was set.'),
            v.metadata({ examples: ['color'] }),
          ),
        ),
        execute: v.optional(
          v.pipe(
            v.boolean(),
            v.description('To trigger a action-button.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/setupWizard.parameters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/service.configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/cloud.connectWorkspace',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.string(),
          v.description('The registration token from your Rocket.Chat Cloud account.'),
          v.metadata({ examples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/cloud.manualRegister',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        cloudBlob: v.pipe(v.string(), v.description('Enter the workspace deployment ID.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.registrationStatus',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.workspaceRegisterData',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.txt',
    sValidator('query', v.object({ url: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.srv',
    sValidator('query', v.object({ url: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchMyKeys',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.getUsersOfRoomWithoutKey',
    sValidator('query', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setRoomKeyID',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID.')),
        keyID: v.pipe(
          v.string(),
          v.description('The key that you want to set for the room. Enter a unique string.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setUserPublicAndPrivateKeys',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        public_key: v.pipe(v.string(), v.description('Enter a unique string as your public key.')),
        private_key: v.pipe(
          v.string(),
          v.description('Enter a unique string as your private key.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.updateGroupKey',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        uid: v.pipe(v.string(), v.description('The user ID whose key you want to update.')),
        rid: v.pipe(v.string(), v.description('The room ID.')),
        key: v.pipe(v.string(), v.description('The updated key.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.requestSubscriptionKeys',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.acceptSuggestedGroupKey',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['wCiXndNp5NqNY3uCc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.rejectSuggestedGroupKey',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['wCiXndNp5NqNY3uCc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchUsersWaitingForGroupKey',
    sValidator(
      'query',
      v.object({
        roomIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        usersSuggestedGroupKeys: v.pipe(
          v.record(
            v.string(),
            v.array(
              v.object({
                _id: v.pipe(
                  v.string(),
                  v.description('The ID of the user to suggest the key to.'),
                  v.metadata({ examples: ['XycfA5CetCPuEjqxw'] }),
                ),
                key: v.pipe(
                  v.string(),
                  v.description("The room key, encrypted with the user's E2E public key."),
                  v.metadata({ examples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'] }),
                ),
                oldKeys: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          e2eKeyId: v.pipe(
                            v.string(),
                            v.description('The ID of the previous room key.'),
                            v.metadata({ examples: ['3f2a9c1b7d4e'] }),
                          ),
                          ts: v.pipe(
                            v.string(),
                            v.description(
                              'The date and time the key was replaced, as an ISO 8601 string.',
                            ),
                            v.metadata({ examples: ['2026-01-15T10:30:00.000Z'] }),
                          ),
                          E2EKey: v.pipe(
                            v.string(),
                            v.description(
                              "The previous room key, encrypted with the user's E2E public key.",
                            ),
                            v.metadata({ examples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'] }),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                    ),
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.resetRoomKey',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['wCiXndNp5NqNY3uCc'] }),
        ),
        e2eKey: v.pipe(
          v.string(),
          v.description(
            "The new room key, encrypted with the authenticated user's E2E public key.",
          ),
          v.metadata({ examples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'] }),
        ),
        e2eKeyId: v.pipe(
          v.string(),
          v.description('The ID of the new room key.'),
          v.metadata({ examples: ['9b7c2e4f1a6d'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploadImportFile',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        binaryContent: v.pipe(v.string(), v.description('The uploaded file.')),
        importerKey: v.pipe(
          v.string(),
          v.description(
            'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          ),
        ),
        fileName: v.pipe(v.string(), v.description('The name of the file to be imported.')),
        contentType: v.pipe(
          v.string(),
          v.description(
            'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPublicImportFile',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        fileUrl: v.pipe(
          v.string(),
          v.description('The url of the file. It must start with `http` or `https`.'),
        ),
        importerKey: v.pipe(
          v.string(),
          v.description(
            'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/startImport',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        input: v.pipe(
          v.object({
            users: v.pipe(
              v.partial(
                v.object({
                  all: v.pipe(v.boolean(), v.description('Set to `true` to import all users.')),
                  list: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'When `all` is false, list the record IDs of users to be imported.',
                    ),
                  ),
                }),
              ),
              v.description(
                'An object of the users to be imported. If `all` is true, `list` is ignored.',
              ),
            ),
            channels: v.pipe(
              v.partial(
                v.object({
                  all: v.pipe(v.boolean(), v.description('Set to `true` to import all channels.')),
                  list: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'When `all` is false, list the record IDs of channels to be imported.',
                    ),
                  ),
                }),
              ),
              v.description(
                'An object of the channels to import. If `all` is true, `list` is ignored.',
              ),
            ),
          }),
          v.description('The input object contains two arrays: `users` and `channels`.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportFileData',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportProgress',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getLatestImportOperations',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingFiles',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingAvatars',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getCurrentImportOperation',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importers.list',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.new',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.addUsers',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          users: v.array(
            v.object({
              username: v.optional(v.pipe(v.string(), v.description('The user name.'))),
              emails: v.pipe(v.array(v.string()), v.description('The user email addresses.')),
              importIds: v.pipe(
                v.array(v.string()),
                v.description('A list of IDs that can identify the user.'),
              ),
              name: v.optional(v.pipe(v.string(), v.description("The user's display name."))),
              password: v.optional(
                v.pipe(v.string(), v.description('A password to assign to this user.')),
              ),
              utcOffset: v.optional(
                v.pipe(
                  v.number(),
                  v.description("The user's timezone, in number of hours relative to UTC."),
                ),
              ),
              roles: v.optional(
                v.pipe(v.array(v.string()), v.description('A list of roles to assign to the user')),
              ),
              type: v.optional(
                v.pipe(v.string(), v.description('The user type, must be either "user" or "bot".')),
              ),
              bio: v.optional(v.pipe(v.string(), v.description("The user's profile bio."))),
              deleted: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Was the user deleted from the previous system?'),
                ),
              ),
              avatarUrl: v.optional(
                v.pipe(v.string(), v.description("A URL pointing to the user's avatar picture.")),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.run',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/import.status',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.clear',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instances.get',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportsByUsers',
    sValidator(
      'query',
      v.partial(
        v.object({
          oldest: v.string(),
          latest: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportedMessages',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        userId: v.string(),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reports',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        msgId: v.string(),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportInfo',
    sValidator('query', v.object({ reportId: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissReports',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.description(
              'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
            ),
            v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
          ),
          msgId: v.pipe(
            v.string(),
            v.description(
              'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
            ),
            v.metadata({ examples: ['7aDSXtjMA3KPWxdt2'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.user.deleteReportedMessages',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user whose reports to dismiss.'),
          v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissUserReports',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
          ),
          v.metadata({ examples: ['qHWhoJwwgk4bwcoNq'] }),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('Enter a reason for dismissing the reported user.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportsByUserId',
    sValidator(
      'query',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['Ahgf5k9Ca4YEdMjwX'] })) }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.userReports',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list.all',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info',
    sValidator('query', v.object({ sessionId: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info.admin',
    sValidator('query', v.object({ sessionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout.me',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session ID.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout',
    sValidator(
      'header',
      v.object({
        'x-user-id': v.string(),
        'x-auth-token': v.string(),
        'x-2fa-code': v.optional(v.string()),
        'x-2fa-method': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        sessionId: v.pipe(
          v.string(),
          v.description('The session ID.'),
          v.metadata({ examples: ['tTouumJMrHMjnedWf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pw.getPolicy',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.capabilities',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.list',
    sValidator(
      'query',
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['674eca3e43725ce31dd9a2e8'] })),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.info',
    sValidator(
      'query',
      v.object({
        callId: v.pipe(v.string(), v.metadata({ examples: ['697866d5c8b053302078137a'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.providers',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.start',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the room ID where you want to start the video call.'),
          v.metadata({ examples: ['674eca3e43725ce31dd9a2e8'] }),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Enter a title for the video call.'))),
        allowRinging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.join',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        callId: v.pipe(
          v.string(),
          v.description('Enter the video conference call ID that you want to join.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
        state: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mic: v.pipe(
                  v.boolean(),
                  v.description('Whether the microphone starts muted or unmuted.'),
                ),
                cam: v.pipe(
                  v.boolean(),
                  v.description('Whether the camera starts enabled or disabled.'),
                ),
              }),
            ),
            v.description('Object containing initial device states.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.cancel',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        callId: v.pipe(
          v.string(),
          v.description('Enter the call ID that you want to cancel.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.decline',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        callId: v.pipe(
          v.string(),
          v.description('The video conference call ID.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.leave',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        callId: v.pipe(
          v.string(),
          v.description('The video conference call ID.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.heartbeat',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        callId: v.pipe(
          v.string(),
          v.description('The video conference call ID.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.ring',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        callId: v.pipe(
          v.string(),
          v.description('The video conference call ID.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The user ID (not the username) of the conference member to ring.'),
          v.metadata({ examples: ['kP3wQz8LmNvT5rXyB'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.add-participants',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        callId: v.pipe(
          v.string(),
          v.description('The video conference call ID.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
        users: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
          v.description(
            'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
          ),
          v.metadata({ examples: [['sam.okafor', 'lee.chen']] }),
        ),
        ring: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.rename',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        callId: v.pipe(
          v.string(),
          v.description('The video conference call ID.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
        title: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The new conference title. Leading and trailing spaces are removed.'),
          v.metadata({ examples: ['Sprint planning'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.share-chat',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        callId: v.pipe(
          v.string(),
          v.description('The video conference call ID.'),
          v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
        ),
        mode: v.pipe(
          v.picklist(['invite', 'discussion']),
          v.description(
            'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
          ),
          v.metadata({ examples: ['discussion'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.joinable',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.state',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.info',
    sValidator('query', v.object({ callId: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit.auditions',
    sValidator(
      'query',
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.messages',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        rid: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the room to search in. Optional.'),
            v.metadata({ examples: ['GENERAL'] }),
          ),
        ),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The beginning of the period to search, as an ISO date string.'),
          v.metadata({ examples: ['2026-08-01T00:00:00.000Z'] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the period to search, as an ISO date string.'),
          v.metadata({ examples: ['2026-08-20T23:59:59.999Z'] }),
        ),
        users: v.pipe(
          v.array(v.string()),
          v.description('The usernames whose messages are audited.'),
          v.metadata({ examples: [['dana.reyes']] }),
        ),
        msg: v.pipe(
          v.nullable(v.string()),
          v.description('The text to search for in the messages.'),
          v.metadata({ examples: ['incident report'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
          ),
          v.metadata({ examples: ['u'] }),
        ),
        visitor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The ID of the Omnichannel visitor to audit.'),
            v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
          ),
        ),
        agent: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The ID of the Omnichannel agent to audit.'),
            v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.omnichannelMessages',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The beginning of the period to search, as an ISO date string.'),
          v.metadata({ examples: ['2026-08-01T00:00:00.000Z'] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the period to search, as an ISO date string.'),
          v.metadata({ examples: ['2026-08-20T23:59:59.999Z'] }),
        ),
        users: v.pipe(
          v.array(v.string()),
          v.description('The usernames associated with the audit search.'),
          v.metadata({ examples: [['dana.reyes']] }),
        ),
        msg: v.pipe(
          v.nullable(v.string()),
          v.description('The text to search for in the messages.'),
          v.metadata({ examples: ['refund'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The audit type recorded in the audit log.'),
          v.metadata({ examples: ['u'] }),
        ),
        visitor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The ID of the Omnichannel visitor to audit.'),
            v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
          ),
        ),
        agent: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The ID of the Omnichannel agent to audit.'),
            v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
