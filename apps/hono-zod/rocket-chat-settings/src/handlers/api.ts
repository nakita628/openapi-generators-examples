import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/settings.public',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        _id: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/settings.oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/settings',
    sValidator(
      'query',
      z.object({
        includeDefaults: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings',
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        settings: z
          .array(
            z.object({
              _id: z.string().meta({ description: 'The unique ID of the setting.' }),
              value: z
                .any()
                .meta({
                  description:
                    'The value to set for the setting. The accepted type depends on the setting.',
                }),
            }),
          )
          .min(1)
          .meta({ description: 'The list of settings to update.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.addCustomOAuth',
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the custom OAuth method that you want to add.',
            examples: ['MyCustomOAuth'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.removeCustomOAuth',
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        name: z
          .string()
          .meta({
            description: 'The name of the custom OAuth service that you want to remove.',
            examples: ['myProvider'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.refreshOAuthServices',
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        value: z
          .string()
          .meta({ description: 'The value to update the setting.', examples: ['My Workspace'] }),
        color: z
          .string()
          .meta({ description: 'The color code to update the setting.', examples: ['#04436A'] })
          .exactOptional(),
        editor: z
          .string()
          .meta({
            description: 'The editor key, with color value. Required, if color was set.',
            examples: ['color'],
          })
          .exactOptional(),
        execute: z
          .boolean()
          .meta({ description: 'To trigger a action-button.', examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/setupWizard.parameters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/service.configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/cloud.connectWorkspace',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .meta({
            description: 'The registration token from your Rocket.Chat Cloud account.',
            examples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/cloud.manualRegister',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        cloudBlob: z.string().meta({ description: 'Enter the workspace deployment ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.registrationStatus',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.workspaceRegisterData',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.txt',
    sValidator('query', z.object({ url: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.srv',
    sValidator('query', z.object({ url: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchMyKeys',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.getUsersOfRoomWithoutKey',
    sValidator('query', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setRoomKeyID',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        keyID: z
          .string()
          .meta({
            description: 'The key that you want to set for the room. Enter a unique string.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setUserPublicAndPrivateKeys',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        public_key: z.string().meta({ description: 'Enter a unique string as your public key.' }),
        private_key: z.string().meta({ description: 'Enter a unique string as your private key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.updateGroupKey',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        uid: z.string().meta({ description: 'The user ID whose key you want to update.' }),
        rid: z.string().meta({ description: 'The room ID.' }),
        key: z.string().meta({ description: 'The updated key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.requestSubscriptionKeys',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.acceptSuggestedGroupKey',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.rejectSuggestedGroupKey',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchUsersWaitingForGroupKey',
    sValidator(
      'query',
      z.object({
        roomIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        usersSuggestedGroupKeys: z
          .record(
            z.string(),
            z.array(
              z.object({
                _id: z
                  .string()
                  .meta({
                    description: 'The ID of the user to suggest the key to.',
                    examples: ['XycfA5CetCPuEjqxw'],
                  }),
                key: z
                  .string()
                  .meta({
                    description: "The room key, encrypted with the user's E2E public key.",
                    examples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'],
                  }),
                oldKeys: z
                  .array(
                    z.object({
                      e2eKeyId: z
                        .string()
                        .meta({
                          description: 'The ID of the previous room key.',
                          examples: ['3f2a9c1b7d4e'],
                        })
                        .exactOptional(),
                      ts: z
                        .string()
                        .meta({
                          description:
                            'The date and time the key was replaced, as an ISO 8601 string.',
                          examples: ['2026-01-15T10:30:00.000Z'],
                        })
                        .exactOptional(),
                      E2EKey: z
                        .string()
                        .meta({
                          description:
                            "The previous room key, encrypted with the user's E2E public key.",
                          examples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.resetRoomKey',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
        e2eKey: z
          .string()
          .meta({
            description:
              "The new room key, encrypted with the authenticated user's E2E public key.",
            examples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'],
          }),
        e2eKeyId: z
          .string()
          .meta({ description: 'The ID of the new room key.', examples: ['9b7c2e4f1a6d'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploadImportFile',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        binaryContent: z.string().meta({ description: 'The uploaded file.' }),
        importerKey: z
          .string()
          .meta({
            description:
              'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          }),
        fileName: z.string().meta({ description: 'The name of the file to be imported.' }),
        contentType: z
          .string()
          .meta({
            description:
              'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPublicImportFile',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        fileUrl: z
          .string()
          .meta({ description: 'The url of the file. It must start with `http` or `https`.' }),
        importerKey: z
          .string()
          .meta({
            description:
              'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/startImport',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        input: z
          .object({
            users: z
              .object({
                all: z
                  .boolean()
                  .meta({ description: 'Set to `true` to import all users.' })
                  .exactOptional(),
                list: z
                  .array(z.string())
                  .meta({
                    description:
                      'When `all` is false, list the record IDs of users to be imported.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object of the users to be imported. If `all` is true, `list` is ignored.',
              }),
            channels: z
              .object({
                all: z
                  .boolean()
                  .meta({ description: 'Set to `true` to import all channels.' })
                  .exactOptional(),
                list: z
                  .array(z.string())
                  .meta({
                    description:
                      'When `all` is false, list the record IDs of channels to be imported.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object of the channels to import. If `all` is true, `list` is ignored.',
              }),
          })
          .meta({ description: 'The input object contains two arrays: `users` and `channels`.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportFileData',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportProgress',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getLatestImportOperations',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingFiles',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingAvatars',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getCurrentImportOperation',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importers.list',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.new',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.addUsers',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        users: z
          .array(
            z.object({
              username: z.string().meta({ description: 'The user name.' }).exactOptional(),
              emails: z.array(z.string()).meta({ description: 'The user email addresses.' }),
              importIds: z
                .array(z.string())
                .meta({ description: 'A list of IDs that can identify the user.' }),
              name: z.string().meta({ description: "The user's display name." }).exactOptional(),
              password: z
                .string()
                .meta({ description: 'A password to assign to this user.' })
                .exactOptional(),
              utcOffset: z
                .number()
                .meta({ description: "The user's timezone, in number of hours relative to UTC." })
                .exactOptional(),
              roles: z
                .array(z.string())
                .meta({ description: 'A list of roles to assign to the user' })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'The user type, must be either "user" or "bot".' })
                .exactOptional(),
              bio: z.string().meta({ description: "The user's profile bio." }).exactOptional(),
              deleted: z
                .boolean()
                .meta({ description: 'Was the user deleted from the previous system?' })
                .exactOptional(),
              avatarUrl: z
                .string()
                .meta({ description: "A URL pointing to the user's avatar picture." })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.run',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/import.status',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.clear',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instances.get',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportsByUsers',
    sValidator(
      'query',
      z.object({
        oldest: z.string().exactOptional(),
        latest: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportedMessages',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        userId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reports',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        msgId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportInfo',
    sValidator('query', z.object({ reportId: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissReports',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
            examples: ['BsNr28znDkG8aeo7W'],
          })
          .exactOptional(),
        msgId: z
          .string()
          .meta({
            description:
              'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
            examples: ['7aDSXtjMA3KPWxdt2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.user.deleteReportedMessages',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The ID of the user whose reports to dismiss.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissUserReports',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
            examples: ['qHWhoJwwgk4bwcoNq'],
          }),
        reason: z
          .string()
          .meta({ description: 'Enter a reason for dismissing the reported user.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportsByUserId',
    sValidator('query', z.object({ userId: z.string().meta({ examples: ['Ahgf5k9Ca4YEdMjwX'] }) })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.userReports',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list.all',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info',
    sValidator('query', z.object({ sessionId: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info.admin',
    sValidator('query', z.object({ sessionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout.me',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({ sessionId: z.string().meta({ description: 'The session ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout',
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        sessionId: z
          .string()
          .meta({ description: 'The session ID.', examples: ['tTouumJMrHMjnedWf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pw.getPolicy',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.capabilities',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.list',
    sValidator(
      'query',
      z.object({
        roomId: z.string().meta({ examples: ['674eca3e43725ce31dd9a2e8'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.info',
    sValidator(
      'query',
      z.object({ callId: z.string().meta({ examples: ['697866d5c8b053302078137a'] }) }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.providers',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.start',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the room ID where you want to start the video call.',
            examples: ['674eca3e43725ce31dd9a2e8'],
          }),
        title: z
          .string()
          .meta({ description: 'Enter a title for the video call.' })
          .exactOptional(),
        allowRinging: z
          .boolean()
          .meta({
            description:
              'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.join',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        callId: z
          .string()
          .meta({
            description: 'Enter the video conference call ID that you want to join.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        state: z
          .object({
            mic: z
              .boolean()
              .meta({ description: 'Whether the microphone starts muted or unmuted.' })
              .exactOptional(),
            cam: z
              .boolean()
              .meta({ description: 'Whether the camera starts enabled or disabled.' })
              .exactOptional(),
          })
          .meta({ description: 'Object containing initial device states.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.cancel',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        callId: z
          .string()
          .meta({
            description: 'Enter the call ID that you want to cancel.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.decline',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        callId: z
          .string()
          .meta({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.leave',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        callId: z
          .string()
          .meta({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.heartbeat',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        callId: z
          .string()
          .meta({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.ring',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        callId: z
          .string()
          .meta({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        userId: z
          .string()
          .meta({
            description: 'The user ID (not the username) of the conference member to ring.',
            examples: ['kP3wQz8LmNvT5rXyB'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.add-participants',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        callId: z
          .string()
          .meta({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        users: z
          .array(z.string())
          .min(1)
          .max(10)
          .meta({
            description:
              'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
            examples: [['sam.okafor', 'lee.chen']],
          }),
        ring: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.rename',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        callId: z
          .string()
          .meta({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        title: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description: 'The new conference title. Leading and trailing spaces are removed.',
            examples: ['Sprint planning'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.share-chat',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        callId: z
          .string()
          .meta({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        mode: z
          .enum(['invite', 'discussion'])
          .meta({
            description:
              'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
            examples: ['discussion'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.joinable',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.state',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.info',
    sValidator('query', z.object({ callId: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit.auditions',
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.messages',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        rid: z
          .string()
          .meta({
            description: 'The ID of the room to search in. Optional.',
            examples: ['GENERAL'],
          })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The beginning of the period to search, as an ISO date string.',
            examples: ['2026-08-01T00:00:00.000Z'],
          }),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The end of the period to search, as an ISO date string.',
            examples: ['2026-08-20T23:59:59.999Z'],
          }),
        users: z
          .array(z.string())
          .meta({
            description: 'The usernames whose messages are audited.',
            examples: [['dana.reyes']],
          }),
        msg: z
          .string()
          .nullable()
          .meta({
            description: 'The text to search for in the messages.',
            examples: ['incident report'],
          }),
        type: z
          .string()
          .meta({
            description:
              'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
            examples: ['u'],
          }),
        visitor: z
          .string()
          .nullable()
          .meta({
            description: 'The ID of the Omnichannel visitor to audit.',
            examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
          })
          .exactOptional(),
        agent: z
          .string()
          .nullable()
          .meta({
            description: 'The ID of the Omnichannel agent to audit.',
            examples: ['rbAXPnMktTFbNpwtJ'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.omnichannelMessages',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        startDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The beginning of the period to search, as an ISO date string.',
            examples: ['2026-08-01T00:00:00.000Z'],
          }),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The end of the period to search, as an ISO date string.',
            examples: ['2026-08-20T23:59:59.999Z'],
          }),
        users: z
          .array(z.string())
          .meta({
            description: 'The usernames associated with the audit search.',
            examples: [['dana.reyes']],
          }),
        msg: z
          .string()
          .nullable()
          .meta({ description: 'The text to search for in the messages.', examples: ['refund'] }),
        type: z
          .string()
          .meta({ description: 'The audit type recorded in the audit log.', examples: ['u'] }),
        visitor: z
          .string()
          .nullable()
          .meta({
            description: 'The ID of the Omnichannel visitor to audit.',
            examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
          })
          .exactOptional(),
        agent: z
          .string()
          .nullable()
          .meta({
            description: 'The ID of the Omnichannel agent to audit.',
            examples: ['rbAXPnMktTFbNpwtJ'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
