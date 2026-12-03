import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/settings.public',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        count: Type.Optional(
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
        _id: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/settings.oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/settings',
    tbValidator(
      'query',
      Type.Object({
        includeDefaults: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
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
        count: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings',
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        settings: Type.Array(
          Type.Object({
            _id: Type.String({ description: 'The unique ID of the setting.' }),
            value: Type.Any({
              description:
                'The value to set for the setting. The accepted type depends on the setting.',
            }),
          }),
          { minItems: 1, description: 'The list of settings to update.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.addCustomOAuth',
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'The name of the custom OAuth method that you want to add.',
          examples: ['MyCustomOAuth'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.removeCustomOAuth',
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description: 'The name of the custom OAuth service that you want to remove.',
            examples: ['myProvider'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.refreshOAuthServices',
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        value: Type.String({
          description: 'The value to update the setting.',
          examples: ['My Workspace'],
        }),
        color: Type.Optional(
          Type.String({
            description: 'The color code to update the setting.',
            examples: ['#04436A'],
          }),
        ),
        editor: Type.Optional(
          Type.String({
            description: 'The editor key, with color value. Required, if color was set.',
            examples: ['color'],
          }),
        ),
        execute: Type.Optional(
          Type.Boolean({ description: 'To trigger a action-button.', examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/setupWizard.parameters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/service.configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/cloud.connectWorkspace',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({
          description: 'The registration token from your Rocket.Chat Cloud account.',
          examples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/cloud.manualRegister',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cloudBlob: Type.String({ description: 'Enter the workspace deployment ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.registrationStatus',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.workspaceRegisterData',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.txt',
    tbValidator('query', Type.Object({ url: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.srv',
    tbValidator('query', Type.Object({ url: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchMyKeys',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.getUsersOfRoomWithoutKey',
    tbValidator('query', Type.Object({ rid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setRoomKeyID',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.' }),
        keyID: Type.String({
          description: 'The key that you want to set for the room. Enter a unique string.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setUserPublicAndPrivateKeys',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        public_key: Type.String({ description: 'Enter a unique string as your public key.' }),
        private_key: Type.String({ description: 'Enter a unique string as your private key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.updateGroupKey',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        uid: Type.String({ description: 'The user ID whose key you want to update.' }),
        rid: Type.String({ description: 'The room ID.' }),
        key: Type.String({ description: 'The updated key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.requestSubscriptionKeys',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.acceptSuggestedGroupKey',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.rejectSuggestedGroupKey',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchUsersWaitingForGroupKey',
    tbValidator('query', Type.Object({ roomIds: Type.Array(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        usersSuggestedGroupKeys: Type.Record(
          Type.String(),
          Type.Array(
            Type.Object({
              _id: Type.String({
                description: 'The ID of the user to suggest the key to.',
                examples: ['XycfA5CetCPuEjqxw'],
              }),
              key: Type.String({
                description: "The room key, encrypted with the user's E2E public key.",
                examples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'],
              }),
              oldKeys: Type.Optional(
                Type.Array(
                  Type.Object({
                    e2eKeyId: Type.Optional(
                      Type.String({
                        description: 'The ID of the previous room key.',
                        examples: ['3f2a9c1b7d4e'],
                      }),
                    ),
                    ts: Type.Optional(
                      Type.String({
                        description:
                          'The date and time the key was replaced, as an ISO 8601 string.',
                        examples: ['2026-01-15T10:30:00.000Z'],
                      }),
                    ),
                    E2EKey: Type.Optional(
                      Type.String({
                        description:
                          "The previous room key, encrypted with the user's E2E public key.",
                        examples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'],
                      }),
                    ),
                  }),
                  {
                    description:
                      "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                  },
                ),
              ),
            }),
          ),
          {
            description:
              'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.resetRoomKey',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
        e2eKey: Type.String({
          description: "The new room key, encrypted with the authenticated user's E2E public key.",
          examples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'],
        }),
        e2eKeyId: Type.String({
          description: 'The ID of the new room key.',
          examples: ['9b7c2e4f1a6d'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploadImportFile',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        binaryContent: Type.String({ description: 'The uploaded file.' }),
        importerKey: Type.String({
          description:
            'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        }),
        fileName: Type.String({ description: 'The name of the file to be imported.' }),
        contentType: Type.String({
          description:
            'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPublicImportFile',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        fileUrl: Type.String({
          description: 'The url of the file. It must start with `http` or `https`.',
        }),
        importerKey: Type.String({
          description:
            'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/startImport',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        input: Type.Object(
          {
            users: Type.Object(
              {
                all: Type.Optional(
                  Type.Boolean({ description: 'Set to `true` to import all users.' }),
                ),
                list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'When `all` is false, list the record IDs of users to be imported.',
                  }),
                ),
              },
              {
                description:
                  'An object of the users to be imported. If `all` is true, `list` is ignored.',
              },
            ),
            channels: Type.Object(
              {
                all: Type.Optional(
                  Type.Boolean({ description: 'Set to `true` to import all channels.' }),
                ),
                list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'When `all` is false, list the record IDs of channels to be imported.',
                  }),
                ),
              },
              {
                description:
                  'An object of the channels to import. If `all` is true, `list` is ignored.',
              },
            ),
          },
          { description: 'The input object contains two arrays: `users` and `channels`.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportFileData',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportProgress',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getLatestImportOperations',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingFiles',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingAvatars',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getCurrentImportOperation',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importers.list',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.new',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.addUsers',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        users: Type.Optional(
          Type.Array(
            Type.Object({
              username: Type.Optional(Type.String({ description: 'The user name.' })),
              emails: Type.Array(Type.String(), { description: 'The user email addresses.' }),
              importIds: Type.Array(Type.String(), {
                description: 'A list of IDs that can identify the user.',
              }),
              name: Type.Optional(Type.String({ description: "The user's display name." })),
              password: Type.Optional(
                Type.String({ description: 'A password to assign to this user.' }),
              ),
              utcOffset: Type.Optional(
                Type.Number({
                  description: "The user's timezone, in number of hours relative to UTC.",
                }),
              ),
              roles: Type.Optional(
                Type.Array(Type.String(), { description: 'A list of roles to assign to the user' }),
              ),
              type: Type.Optional(
                Type.String({ description: 'The user type, must be either "user" or "bot".' }),
              ),
              bio: Type.Optional(Type.String({ description: "The user's profile bio." })),
              deleted: Type.Optional(
                Type.Boolean({ description: 'Was the user deleted from the previous system?' }),
              ),
              avatarUrl: Type.Optional(
                Type.String({ description: "A URL pointing to the user's avatar picture." }),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.run',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/import.status',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.clear',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instances.get',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportsByUsers',
    tbValidator(
      'query',
      Type.Object({
        oldest: Type.Optional(Type.String()),
        latest: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        count: Type.Optional(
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
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportedMessages',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        count: Type.Optional(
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
        sort: Type.Optional(Type.Any()),
        userId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reports',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        count: Type.Optional(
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
        sort: Type.Optional(Type.Any()),
        msgId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportInfo',
    tbValidator('query', Type.Object({ reportId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissReports',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(
          Type.String({
            description:
              'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
        ),
        msgId: Type.Optional(
          Type.String({
            description:
              'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
            examples: ['7aDSXtjMA3KPWxdt2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.user.deleteReportedMessages',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description: 'The ID of the user whose reports to dismiss.',
          examples: ['BsNr28znDkG8aeo7W'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissUserReports',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
          examples: ['qHWhoJwwgk4bwcoNq'],
        }),
        reason: Type.Optional(
          Type.String({ description: 'Enter a reason for dismissing the reported user.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportsByUserId',
    tbValidator('query', Type.Object({ userId: Type.String({ examples: ['Ahgf5k9Ca4YEdMjwX'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.userReports',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        count: Type.Optional(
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
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list.all',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        count: Type.Optional(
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
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info',
    tbValidator('query', Type.Object({ sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info.admin',
    tbValidator('query', Type.Object({ sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout.me',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ sessionId: Type.String({ description: 'The session ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout',
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sessionId: Type.String({ description: 'The session ID.', examples: ['tTouumJMrHMjnedWf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pw.getPolicy',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.capabilities',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.list',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String({ examples: ['674eca3e43725ce31dd9a2e8'] }),
        offset: Type.Optional(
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
        count: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.info',
    tbValidator(
      'query',
      Type.Object({ callId: Type.String({ examples: ['697866d5c8b053302078137a'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.providers',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.start',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'Enter the room ID where you want to start the video call.',
          examples: ['674eca3e43725ce31dd9a2e8'],
        }),
        title: Type.Optional(Type.String({ description: 'Enter a title for the video call.' })),
        allowRinging: Type.Optional(
          Type.Boolean({
            description:
              'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.join',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        callId: Type.String({
          description: 'Enter the video conference call ID that you want to join.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
        state: Type.Optional(
          Type.Object(
            {
              mic: Type.Optional(
                Type.Boolean({ description: 'Whether the microphone starts muted or unmuted.' }),
              ),
              cam: Type.Optional(
                Type.Boolean({ description: 'Whether the camera starts enabled or disabled.' }),
              ),
            },
            { description: 'Object containing initial device states.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.cancel',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        callId: Type.String({
          description: 'Enter the call ID that you want to cancel.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.decline',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          callId: Type.String({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.leave',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          callId: Type.String({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.heartbeat',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          callId: Type.String({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.ring',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          callId: Type.String({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
          userId: Type.String({
            description: 'The user ID (not the username) of the conference member to ring.',
            examples: ['kP3wQz8LmNvT5rXyB'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.add-participants',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          callId: Type.String({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
          users: Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 10,
            description:
              'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
            examples: [['sam.okafor', 'lee.chen']],
          }),
          ring: Type.Optional(
            Type.Boolean({
              description:
                'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.rename',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          callId: Type.String({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
          title: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The new conference title. Leading and trailing spaces are removed.',
            examples: ['Sprint planning'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.share-chat',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          callId: Type.String({
            description: 'The video conference call ID.',
            examples: ['697887e3c8b0533020781a4a'],
          }),
          mode: Type.Union([Type.Literal('invite'), Type.Literal('discussion')], {
            description:
              'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
            examples: ['discussion'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.joinable',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.state',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.info',
    tbValidator('query', Type.Object({ callId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit.auditions',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ format: 'date-time' }),
        endDate: Type.String({ format: 'date-time' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.messages',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          rid: Type.Optional(
            Type.String({
              description: 'The ID of the room to search in. Optional.',
              examples: ['GENERAL'],
            }),
          ),
          startDate: Type.String({
            format: 'date-time',
            description: 'The beginning of the period to search, as an ISO date string.',
            examples: ['2026-08-01T00:00:00.000Z'],
          }),
          endDate: Type.String({
            format: 'date-time',
            description: 'The end of the period to search, as an ISO date string.',
            examples: ['2026-08-20T23:59:59.999Z'],
          }),
          users: Type.Array(Type.String(), {
            description: 'The usernames whose messages are audited.',
            examples: [['dana.reyes']],
          }),
          msg: Type.Union([
            Type.String({
              description: 'The text to search for in the messages.',
              examples: ['incident report'],
            }),
            Type.Null(),
          ]),
          type: Type.String({
            description:
              'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
            examples: ['u'],
          }),
          visitor: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The ID of the Omnichannel visitor to audit.',
                examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
              }),
              Type.Null(),
            ]),
          ),
          agent: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The ID of the Omnichannel agent to audit.',
                examples: ['rbAXPnMktTFbNpwtJ'],
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.omnichannelMessages',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          startDate: Type.String({
            format: 'date-time',
            description: 'The beginning of the period to search, as an ISO date string.',
            examples: ['2026-08-01T00:00:00.000Z'],
          }),
          endDate: Type.String({
            format: 'date-time',
            description: 'The end of the period to search, as an ISO date string.',
            examples: ['2026-08-20T23:59:59.999Z'],
          }),
          users: Type.Array(Type.String(), {
            description: 'The usernames associated with the audit search.',
            examples: [['dana.reyes']],
          }),
          msg: Type.Union([
            Type.String({
              description: 'The text to search for in the messages.',
              examples: ['refund'],
            }),
            Type.Null(),
          ]),
          type: Type.String({
            description: 'The audit type recorded in the audit log.',
            examples: ['u'],
          }),
          visitor: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The ID of the Omnichannel visitor to audit.',
                examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
              }),
              Type.Null(),
            ]),
          ),
          agent: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The ID of the Omnichannel agent to audit.',
                examples: ['rbAXPnMktTFbNpwtJ'],
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
