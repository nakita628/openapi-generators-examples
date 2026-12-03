import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/settings.public',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          _id: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDefaults: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.Array(
            Schema.Struct({
              _id: Schema.String.annotate({ description: 'The unique ID of the setting.' }),
              value: Schema.Unknown.annotate({
                description:
                  'The value to set for the setting. The accepted type depends on the setting.',
              }),
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The list of settings to update.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.addCustomOAuth',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the custom OAuth method that you want to add.',
            jsonSchemaExamples: ['MyCustomOAuth'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.removeCustomOAuth',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({
              description: 'The name of the custom OAuth service that you want to remove.',
              jsonSchemaExamples: ['myProvider'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings.refreshOAuthServices',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.annotate({
            description: 'The value to update the setting.',
            jsonSchemaExamples: ['My Workspace'],
          }),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The color code to update the setting.',
              jsonSchemaExamples: ['#04436A'],
            }),
          ),
          editor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The editor key, with color value. Required, if color was set.',
              jsonSchemaExamples: ['color'],
            }),
          ),
          execute: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'To trigger a action-button.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/setupWizard.parameters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/service.configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/cloud.connectWorkspace',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'The registration token from your Rocket.Chat Cloud account.',
            jsonSchemaExamples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/cloud.manualRegister',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloudBlob: Schema.String.annotate({ description: 'Enter the workspace deployment ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.registrationStatus',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.workspaceRegisterData',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.txt',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.srv',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchMyKeys',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.getUsersOfRoomWithoutKey',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setRoomKeyID',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          keyID: Schema.String.annotate({
            description: 'The key that you want to set for the room. Enter a unique string.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setUserPublicAndPrivateKeys',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          public_key: Schema.String.annotate({
            description: 'Enter a unique string as your public key.',
          }),
          private_key: Schema.String.annotate({
            description: 'Enter a unique string as your private key.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.updateGroupKey',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String.annotate({ description: 'The user ID whose key you want to update.' }),
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          key: Schema.String.annotate({ description: 'The updated key.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.requestSubscriptionKeys',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.acceptSuggestedGroupKey',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['wCiXndNp5NqNY3uCc'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.rejectSuggestedGroupKey',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['wCiXndNp5NqNY3uCc'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchUsersWaitingForGroupKey',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usersSuggestedGroupKeys: Schema.Record(
            Schema.String,
            Schema.Array(
              Schema.Struct({
                _id: Schema.String.annotate({
                  description: 'The ID of the user to suggest the key to.',
                  jsonSchemaExamples: ['XycfA5CetCPuEjqxw'],
                }),
                key: Schema.String.annotate({
                  description: "The room key, encrypted with the user's E2E public key.",
                  jsonSchemaExamples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'],
                }),
                oldKeys: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      e2eKeyId: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The ID of the previous room key.',
                          jsonSchemaExamples: ['3f2a9c1b7d4e'],
                        }),
                      ),
                      ts: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The date and time the key was replaced, as an ISO 8601 string.',
                          jsonSchemaExamples: ['2026-01-15T10:30:00.000Z'],
                        }),
                      ),
                      E2EKey: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The previous room key, encrypted with the user's E2E public key.",
                          jsonSchemaExamples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                  }),
                ),
              }),
            ),
          ).annotate({
            description:
              'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.resetRoomKey',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['wCiXndNp5NqNY3uCc'],
          }),
          e2eKey: Schema.String.annotate({
            description:
              "The new room key, encrypted with the authenticated user's E2E public key.",
            jsonSchemaExamples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'],
          }),
          e2eKeyId: Schema.String.annotate({
            description: 'The ID of the new room key.',
            jsonSchemaExamples: ['9b7c2e4f1a6d'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploadImportFile',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          binaryContent: Schema.String.annotate({ description: 'The uploaded file.' }),
          importerKey: Schema.String.annotate({
            description:
              'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          }),
          fileName: Schema.String.annotate({ description: 'The name of the file to be imported.' }),
          contentType: Schema.String.annotate({
            description:
              'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPublicImportFile',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileUrl: Schema.String.annotate({
            description: 'The url of the file. It must start with `http` or `https`.',
          }),
          importerKey: Schema.String.annotate({
            description:
              'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/startImport',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          input: Schema.Struct({
            users: Schema.Struct({
              all: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Set to `true` to import all users.' }),
              ),
              list: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'When `all` is false, list the record IDs of users to be imported.',
                }),
              ),
            }).annotate({
              description:
                'An object of the users to be imported. If `all` is true, `list` is ignored.',
            }),
            channels: Schema.Struct({
              all: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Set to `true` to import all channels.' }),
              ),
              list: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'When `all` is false, list the record IDs of channels to be imported.',
                }),
              ),
            }).annotate({
              description:
                'An object of the channels to import. If `all` is true, `list` is ignored.',
            }),
          }).annotate({
            description: 'The input object contains two arrays: `users` and `channels`.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportFileData',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportProgress',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getLatestImportOperations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingFiles',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingAvatars',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getCurrentImportOperation',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importers.list',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.new',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.addUsers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                username: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The user name.' }),
                ),
                emails: Schema.Array(Schema.String).annotate({
                  description: 'The user email addresses.',
                }),
                importIds: Schema.Array(Schema.String).annotate({
                  description: 'A list of IDs that can identify the user.',
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's display name." }),
                ),
                password: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A password to assign to this user.' }),
                ),
                utcOffset: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: "The user's timezone, in number of hours relative to UTC.",
                  }),
                ),
                roles: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'A list of roles to assign to the user',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The user type, must be either "user" or "bot".',
                  }),
                ),
                bio: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's profile bio." }),
                ),
                deleted: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Was the user deleted from the previous system?',
                  }),
                ),
                avatarUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "A URL pointing to the user's avatar picture.",
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.run',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/import.status',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.clear',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instances.get',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportsByUsers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oldest: Schema.optionalKey(Schema.String),
          latest: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportedMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          userId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reports',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          msgId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportInfo',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ reportId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissReports',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
              jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
            }),
          ),
          msgId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
              jsonSchemaExamples: ['7aDSXtjMA3KPWxdt2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.user.deleteReportedMessages',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description: 'The ID of the user whose reports to dismiss.',
            jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissUserReports',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
            jsonSchemaExamples: ['qHWhoJwwgk4bwcoNq'],
          }),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enter a reason for dismissing the reported user.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportsByUserId',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['Ahgf5k9Ca4YEdMjwX'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.userReports',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list.all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info.admin',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout.me',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The session ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-user-id': Schema.String,
          'x-auth-token': Schema.String,
          'x-2fa-code': Schema.optionalKey(Schema.String),
          'x-2fa-method': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({
            description: 'The session ID.',
            jsonSchemaExamples: ['tTouumJMrHMjnedWf'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pw.getPolicy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.capabilities',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ jsonSchemaExamples: ['674eca3e43725ce31dd9a2e8'] }),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callId: Schema.String.annotate({ jsonSchemaExamples: ['697866d5c8b053302078137a'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.providers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.start',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the room ID where you want to start the video call.',
            jsonSchemaExamples: ['674eca3e43725ce31dd9a2e8'],
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Enter a title for the video call.' }),
          ),
          allowRinging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.join',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callId: Schema.String.annotate({
            description: 'Enter the video conference call ID that you want to join.',
            jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
          }),
          state: Schema.optionalKey(
            Schema.Struct({
              mic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the microphone starts muted or unmuted.',
                }),
              ),
              cam: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the camera starts enabled or disabled.',
                }),
              ),
            }).annotate({ description: 'Object containing initial device states.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.cancel',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callId: Schema.String.annotate({
            description: 'Enter the call ID that you want to cancel.',
            jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.decline',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['callId'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.leave',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['callId'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.heartbeat',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['callId'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.ring',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            userId: Schema.String.annotate({
              description: 'The user ID (not the username) of the conference member to ring.',
              jsonSchemaExamples: ['kP3wQz8LmNvT5rXyB'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'userId'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.add-participants',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            users: Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
                jsonSchemaExamples: [['sam.okafor', 'lee.chen']],
              }),
            ring: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'users', 'ring'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.rename',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            title: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description: 'The new conference title. Leading and trailing spaces are removed.',
              jsonSchemaExamples: ['Sprint planning'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'title'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.share-chat',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            mode: Schema.Literals(['invite', 'discussion']).annotate({
              description:
                'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
              jsonSchemaExamples: ['discussion'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'mode'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.joinable',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.state',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.info',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ callId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit.auditions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.messages',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            rid: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the room to search in. Optional.',
                jsonSchemaExamples: ['GENERAL'],
              }),
            ),
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The beginning of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-01T00:00:00.000Z'],
            }),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-20T23:59:59.999Z'],
            }),
            users: Schema.Array(Schema.String).annotate({
              description: 'The usernames whose messages are audited.',
              jsonSchemaExamples: [['dana.reyes']],
            }),
            msg: Schema.NullOr(Schema.String).annotate({
              description: 'The text to search for in the messages.',
              jsonSchemaExamples: ['incident report'],
            }),
            type: Schema.String.annotate({
              description:
                'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
              jsonSchemaExamples: ['u'],
            }),
            visitor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel visitor to audit.',
                jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
              }),
            ),
            agent: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel agent to audit.',
                jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['rid', 'startDate', 'endDate', 'users', 'msg', 'type', 'visitor', 'agent'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.omnichannelMessages',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The beginning of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-01T00:00:00.000Z'],
            }),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-20T23:59:59.999Z'],
            }),
            users: Schema.Array(Schema.String).annotate({
              description: 'The usernames associated with the audit search.',
              jsonSchemaExamples: [['dana.reyes']],
            }),
            msg: Schema.NullOr(Schema.String).annotate({
              description: 'The text to search for in the messages.',
              jsonSchemaExamples: ['refund'],
            }),
            type: Schema.String.annotate({
              description: 'The audit type recorded in the audit log.',
              jsonSchemaExamples: ['u'],
            }),
            visitor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel visitor to audit.',
                jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
              }),
            ),
            agent: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel agent to audit.',
                jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['startDate', 'endDate', 'users', 'msg', 'type', 'visitor', 'agent'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
