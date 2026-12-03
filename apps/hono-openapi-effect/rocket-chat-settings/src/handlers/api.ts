import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AuthorizationErrorResponse,
  TrueSuccessResponse,
  ForbiddenErrorResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/settings.public',
    describeRoute({
      summary: 'Get Public Settings',
      operationId: 'get-api-v1-settings.public',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    settings: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.String])),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    settings: [{ _id: 'API_Embed', value: true }],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Settings'],
      description:
        'List all public settings. Learn how this can be used in configuring your workspace in this <a href="https://docs.rocket.chat/docs/manage-settings-using-environmental-variables" target="_blank">guide</a>.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |\n|7.0.0            | Added the `_id` query parameter for filtering.|',
    }),
    validator(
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
  .get(
    '/api/v1/settings.oauth',
    describeRoute({
      summary: 'Get OAuth Settings',
      operationId: 'get-api-v1-settings.oauth',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      services: Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          clientId: Schema.optionalKey(Schema.String),
                          buttonLabelText: Schema.optionalKey(Schema.String),
                          buttonColor: Schema.optionalKey(Schema.String),
                          buttonLabelColor: Schema.optionalKey(Schema.String),
                          custom: Schema.optionalKey(Schema.Boolean),
                          service: Schema.optionalKey(Schema.String),
                          serverURL: Schema.optionalKey(Schema.String),
                          tokenPath: Schema.optionalKey(Schema.String),
                          identityPath: Schema.optionalKey(Schema.String),
                          authorizePath: Schema.optionalKey(Schema.String),
                          scope: Schema.optionalKey(Schema.String),
                          loginStyle: Schema.optionalKey(Schema.String),
                          tokenSentVia: Schema.optionalKey(Schema.String),
                          identityTokenSentVia: Schema.optionalKey(Schema.String),
                          usernameField: Schema.optionalKey(Schema.String),
                          mergeUsers: Schema.optionalKey(Schema.Boolean),
                          hideButtonOnMobile: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
                            }),
                          ),
                          clientConfig: Schema.optionalKey(
                            Schema.Struct({
                              provider: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The configured SAML provider name.',
                                }),
                              ),
                            }).annotate({
                              description: 'Client configuration for the login service.',
                            }),
                          ),
                          entryPoint: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL where Rocket.Chat sends SAML authentication requests.',
                            }),
                          ),
                          idpSLORedirectURL: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The identity provider URL where Rocket.Chat sends SAML logout requests.',
                            }),
                          ),
                          usernameNormalize: Schema.optionalKey(
                            Schema.Literals(['None', 'Lowercase']),
                          ),
                          immutableProperty: Schema.optionalKey(
                            Schema.Literals(['Username', 'EMail']),
                          ),
                          generateUsername: Schema.optionalKey(Schema.Boolean),
                          debug: Schema.optionalKey(Schema.Boolean),
                          nameOverwrite: Schema.optionalKey(Schema.Boolean),
                          mailOverwrite: Schema.optionalKey(Schema.Boolean),
                          issuer: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The SAML service provider issuer.',
                            }),
                          ),
                          logoutBehaviour: Schema.optionalKey(Schema.Literals(['SAML', 'Local'])),
                          defaultUserRole: Schema.optionalKey(Schema.String),
                          signatureValidationType: Schema.optionalKey(
                            Schema.Literals(['All', 'Response', 'Assertion', 'Either', 'None']),
                          ),
                          validateLogoutRequestSignature: Schema.optionalKey(Schema.Boolean),
                          validateLogoutResponseSignature: Schema.optionalKey(Schema.Boolean),
                          userDataFieldMap: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
                            }),
                          ),
                          allowedClockDrift: Schema.optionalKey(Schema.Number),
                          channelsAttributeUpdate: Schema.optionalKey(Schema.Boolean),
                          includePrivateChannelsInUpdate: Schema.optionalKey(Schema.Boolean),
                          customAuthnContext: Schema.optionalKey(Schema.String),
                          authnContextComparison: Schema.optionalKey(
                            Schema.Literals(['better', 'exact', 'maximum', 'minimum']),
                          ),
                          identifierFormat: Schema.optionalKey(Schema.String),
                          nameIDPolicyTemplate: Schema.optionalKey(Schema.String),
                          authnContextTemplate: Schema.optionalKey(Schema.String),
                          authRequestTemplate: Schema.optionalKey(Schema.String),
                          logoutResponseTemplate: Schema.optionalKey(Schema.String),
                          logoutRequestTemplate: Schema.optionalKey(Schema.String),
                          metadataCertificateTemplate: Schema.optionalKey(Schema.String),
                          metadataTemplate: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      success: Schema.Literal(true),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['services', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    services: [
                      {
                        _id: 'iJeY7x4wxnh2p3pLr',
                        name: 'github',
                        clientId: 'test',
                        buttonLabelText: '',
                        buttonColor: '',
                        buttonLabelColor: '',
                        custom: false,
                      },
                      {
                        _id: '5RQ4SBL3NuZKsqxaF',
                        service: 'test',
                        clientId: 'test',
                        custom: true,
                        serverURL: '/test/test',
                        tokenPath: '/oauth/token',
                        identityPath: '/me',
                        authorizePath: '/oauth/authorize',
                        scope: 'openid',
                        buttonLabelText: 'test',
                        buttonLabelColor: '#FFFFFF',
                        loginStyle: 'popup',
                        buttonColor: '#13679A',
                        tokenSentVia: 'payload',
                        identityTokenSentVia: 'default',
                        usernameField: 'dfsgdfgdfgdfgsd',
                        mergeUsers: true,
                      },
                      {
                        _id: '8kEcbW7Yz3zJnHgqL',
                        service: 'saml',
                        buttonLabelText: 'Sign in with SAML',
                        buttonColor: '#13679A',
                        buttonLabelColor: '#FFFFFF',
                        clientConfig: { provider: 'my-saml-provider' },
                        entryPoint: 'https://idp.example.com/sso/saml',
                        idpSLORedirectURL: 'https://idp.example.com/slo/saml',
                        issuer: 'https://chat.example.com/_saml/metadata/my-saml-provider',
                        userDataFieldMap: '{"username":"username","email":"email","name":"cn"}',
                        hideButtonOnMobile: true,
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Settings'],
      description:
        'Lists the <a href="https://docs.rocket.chat/docs/oauth" target="_blank">login service</a> configurations available to login clients. This public endpoint does not require authentication.\n\nFor SAML, the response contains the stored service configuration but excludes the `secret` object. `hideButtonOnMobile` is `true` for SAML: mobile and desktop apps can open SAML authentication in the system browser and receive the credential through the `rocketchat://auth` link.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Updated `hideButtonOnMobile` for the SAML system-browser login flow. |\n|0.64.0            | Renamed field `appId` to `clientId` and added flag `custom` to indicate whether the OAuth service is customized and fix `id` inconsistence (set all cases to `_id`)       |\n|0.63.0            | Added       |',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings',
    describeRoute({
      summary: 'Get Private Settings',
      operationId: 'get-api-v1-settings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    settings: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.String])),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    settings: [
                      { _id: 'API_Allow_Infinite_Count', value: true },
                      { _id: 'API_CORS_Origin', value: '*' },
                    ],
                    count: 50,
                    offset: 0,
                    total: 299,
                    success: true,
                  },
                },
                'success example with query parameter': {
                  value: {
                    settings: [
                      {
                        _id: 'API_Allow_Infinite_Count',
                        value: true,
                        packageValue: true,
                        enterprise: false,
                      },
                      {
                        _id: 'API_Apply_permission_view-outside-room_on_users-list',
                        value: false,
                        packageValue: false,
                        enterprise: false,
                      },
                      { _id: 'API_CORS_Origin', value: '*', packageValue: '*', enterprise: false },
                    ],
                    count: 3,
                    offset: 0,
                    total: 10,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Settings'],
      description:
        'List all private settings. Learn how this can be used in configuring your server in this <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">guide</a>.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |',
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings',
    describeRoute({
      summary: 'Update Settings in Bulk',
      operationId: 'post-api-v1-settings',
      description:
        'Updates multiple private workspace settings in a single request. \n\nPermission required: `edit-privileged-setting`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.6.0            | Added       |',
      tags: ['Settings'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'settings' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({
                        method: Schema.optionalKey(Schema.String),
                        settingIds: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'Editing settings is not allowed [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                    details: {
                      method: 'saveSettings',
                      settingIds: ['API_Allow_Infinite_Count', 'API_CORS_Origin'],
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nAdd a <a href="https://docs.rocket.chat/docs/oauth#add-custom-oauth" target="_blank">custom OAuth integration</a> to your workspace. Two-factor authentication is required.\n\nFrom Rocket.Chat 9.0.0, Custom OAuth is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces, where this endpoint returns `error-action-not-allowed`. See <a href="https://docs.rocket.chat/docs/our-plans" target="_blank">Our Plans</a> for details.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0            | Added premium plan availability details.       |',
      summary: 'Add Custom OAuth',
      operationId: 'post-api-v1-settings.addCustomOAuth',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing name param': {
                  value: {
                    success: false,
                    error: 'The parameter "name" is required [error-name-param-not-provided]',
                    errorType: 'error-name-param-not-provided',
                  },
                },
                'Not available on Community workspaces': {
                  value: {
                    success: false,
                    error: 'This is an enterprise feature [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Remove a <a href=" https://docs.rocket.chat/docs/oauth#add-custom-oauth" target="_blank">custom OAuth integration</a> from your workspace. All the `Accounts_OAuth_Custom-<Name>-*` settings of the named service are deleted. This endpoint requires 2FA.\n\nIt replaces the `removeOAuthService` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      summary: 'Remove Custom OAuth',
      operationId: 'post-api-v1-settings.removeCustomOAuth',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing name param': {
                  value: {
                    success: false,
                    error: 'The parameter "name" is required [error-name-param-not-provided]',
                    errorType: 'error-name-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Reload the workspace <a href=" https://docs.rocket.chat/docs/oauth" target="_blank">OAuth service</a> configurations from the current settings. Use it after adding or removing a custom OAuth service so that the login services are rebuilt. This endpoint takes no body and requires 2FA.\n\nIt replaces the `refreshOAuthService` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      summary: 'Refresh OAuth Services',
      operationId: 'post-api-v1-settings.refreshOAuthServices',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator(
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
    describeRoute({
      summary: 'Get Setting',
      tags: ['Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { _id: 'Livechat_enabled', value: false, success: true },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-settings-_id',
      description:
        'Get details of a setting by ID.\nPermission required: `view-privileged-setting`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/:_id',
    describeRoute({
      summary: 'Update Setting',
      tags: ['Settings'],
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
      operationId: 'post-api-v1-settings-_id',
      description:
        "Permission required: `edit-privileged-setting`\n\nThe `_id` of a setting is the first argument of the `RocketChat.settings.add` method used in `Rocket.Chat/packages/rocketchat-lib/server/startup/settings.js` (among other files).\n\nFor example, the following code in `settings.js` file:\n  ```json\n  this.add('Accounts_AllowAnonymousRead', false, {\n    type: 'boolean',\n    public: true  });\n  ```\n  This means that the setting labeled `Allow anonymous read` in the section `Accounts` has `_id` equal to `Accounts_AllowAnonymousRead`. The second argument is the default value (false). The third argument specifies the variable's type and whether it is public, hidden, and so on.\n\n  To set a color, you can send:\n  ```json\n  { value: '<color-code>',\n    editor: 'color' }\n  ```\n\n  And also to trigger a action-button, use:\n  ```json\n  { execute: true }\n  ```\n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |0.65.0            | Added option to set a color and trigger an action       |\n  |0.42.0            | Added       |",
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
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
    validator(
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
  .get(
    '/api/v1/setupWizard.parameters',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get Setup Wizard Parameters',
      description:
        'Returns the settings used by the setup wizard and whether the workspace is already registered with Rocket.Chat Cloud.\n\nThis endpoint does not require authentication, because the setup wizard runs before the first administrator account exists. \nIf the setup wizard is completed, the endpoint returns a `403` response. \n\nThis endpoint replaces the `getSetupWizardParameters` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-setupWizard.parameters',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    settings: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Unknown),
                          values: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                key: Schema.optionalKey(Schema.String),
                                i18nLabel: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          wizard: Schema.optionalKey(
                            Schema.Struct({
                              step: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        }),
                      ).annotate({ description: 'The settings shown in the setup wizard.' }),
                    ),
                    serverAlreadyRegistered: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether the workspace is already registered with Rocket.Chat Cloud.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    settings: [
                      {
                        _id: 'Organization_Name',
                        type: 'string',
                        value: '',
                        wizard: { step: 2, order: 1 },
                      },
                      {
                        _id: 'Organization_Type',
                        type: 'select',
                        value: '',
                        values: [
                          { key: 'community', i18nLabel: 'Community' },
                          { key: 'government', i18nLabel: 'Government' },
                          { key: 'nonprofit', i18nLabel: 'Nonprofit' },
                        ],
                        wizard: { step: 2, order: 0 },
                      },
                    ],
                    serverAlreadyRegistered: false,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden. The setup wizard is already completed.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Permission Error': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/service.configurations',
    describeRoute({
      summary: 'Get OAuth Service Configuration',
      operationId: 'get-api-v1-service.configurations',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    configurations: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          service: Schema.optionalKey(Schema.String),
                          clientId: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    configurations: [
                      { _id: 'Hq5ahzz9MWWCdeDJ8', service: 'google', clientId: 'xxxxx' },
                      { _id: '57kavS22achLH33PE', service: 'apple', clientId: 'xxxxxx' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      description: 'List out all the active OAuth services configured with details.',
      tags: ['Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/cloud.connectWorkspace',
    describeRoute({
      summary: 'Connect Workspace to Cloud',
      operationId: 'post-api-v1-cloud.connectWorkspace',
      description:
        'Connect the workspace to <a href="https://docs.rocket.chat/docs/rocketchat-cloud" target="_blank">Rocket.Chat Cloud</a> using a registration token. To get a registration token, refer to [Registration via Token](https://docs.rocket.chat/docs/register-your-workspace#how-to-get-a-token).\n\nPermission required: `manage-cloud`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |',
      tags: ['Cloud'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Failed to Connect': {
                  value: {
                    success: false,
                    error: 'Failed to connect the workspace with Rocket.Chat Cloud',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Manual Cloud Register',
      operationId: 'post-api-v1-cloud.manualRegister',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                Example: { value: { success: false, error: 'Workspace is already registered' } },
                'Example 2': {
                  value: { success: false, error: "Match error: Missing key 'cloudBlob'" },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        'Manually register a workspace on <a href="https://docs.rocket.chat/docs/rocketchat-cloud" target="_blank">Rocket.Chat Cloud</a>.\nPermission required: `register-on-cloud`.',
      tags: ['Cloud'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get Workspace Registration Status',
      operationId: 'get-api-v1-cloud.registrationStatus',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    registrationStatus: Schema.optionalKey(
                      Schema.Struct({
                        workspaceRegistered: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the workspace has an active Cloud Client ID and Secret configured.',
                          }),
                        ),
                        workspaceId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The workspace's Rocket.Chat Cloud ID.",
                          }),
                        ),
                        uniqueId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The workspace's unique installation ID.",
                          }),
                        ),
                        token: Schema.optionalKey(Schema.String),
                        email: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The registered organization email on Rocket.Chat Cloud.',
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    registrationStatus: {
                      workspaceRegistered: true,
                      workspaceId: 'abc123-workspace-id',
                      uniqueId: 'xyz789-unique-id',
                      token: '',
                      email: 'admin@example.com',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        "Returns the workspace's current Rocket.Chat Cloud registration status. \n\nPermission required: `manage-cloud`.",
      tags: ['Cloud'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cloud.workspaceRegisterData',
    describeRoute({
      tags: ['Cloud'],
      summary: 'Get Workspace Registration Data',
      description:
        'Returns the workspace registration payload used to register the workspace with Rocket.Chat Cloud offline. The `registerData` value is a base64-encoded JSON string.\n\nPermission required: `manage-cloud`.\n\nThis endpoint replaces the `cloud:getWorkspaceRegisterData` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-cloud.workspaceRegisterData',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    registerData: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The base64-encoded workspace registration payload.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    registerData:
                      'eyJ1bmlxdWVJZCI6Ilp4N3FXbTNLcDlSdlQ0eUxiIiwid29ya3NwYWNlSWQiOiIiLCJhZGRyZXNzIjoiaHR0cHM6Ly9jaGF0LmV4YW1wbGUuY29tIn0=',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.txt',
    describeRoute({
      summary: 'Resolve DNS Text Records',
      operationId: 'post-api-v1-dns.resolve.txt',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Query Not Found': {
                  value: { success: false, error: 'querySrv ENOTFOUND .rocket.chat/' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description: 'Resolves DNS text records (TXT records) for a hostname.',
      tags: ['DNS'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dns.resolve.srv',
    describeRoute({
      summary: 'Resolve DNS URL Records',
      operationId: 'post-api-v1-dns.resolve.srv',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Query Not Found': {
                  value: { success: false, error: 'querySrv ENOTFOUND .rocket.chat/' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description: 'Resolves DNS URL records for a hostname.',
      tags: ['DNS'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.fetchMyKeys',
    describeRoute({
      summary: 'Get E2E Keys',
      operationId: 'get-api-v1-e2e.fetchMyKeys',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    public_key: Schema.optionalKey(Schema.String),
                    private_key: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    public_key:
                      '{"alg":"RSA-OAEP-256","e":"AQAB","ext":true,"key_ops":["encrypt"],"kty":"RSA","n":"oP23XEagSGIdo18Yc7TUwsM1qoRDa-pMg64lEctMQ6Dx-Q"}',
                    private_key:
                      '{"$binary":"2j5AaYO39PcQNK7lT3h5Zv7j7y3rVKsqlERVgty+Z2pjzuG5pCMnx63WFJCrt8Sx2KDwWvYycGs0V5TzXJhKFEpE3l5hpoP51wO1Xztnfl9TdVtCZ5ERSDhXp+t3ays0QLdD2EtZu9M+Ffgiy2gqTasB0UFXAZyDA=="}',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description: 'Retrieves E2E keys of logged in user.',
      tags: ['E2E'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/e2e.getUsersOfRoomWithoutKey',
    describeRoute({
      summary: 'Get Users of Room Without E2E key',
      operationId: 'get-api-v1-e2e.getUsersOfRoomWithoutKey',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          e2e: Schema.optionalKey(
                            Schema.Struct({ public_key: Schema.optionalKey(Schema.String) }),
                          ),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    users: [
                      {
                        _id: 'XycfA5CetCPuEjqxw',
                        e2e: {
                          public_key:
                            '{"alg":"RSA-OAEP-256","e":"AQAB","ext":true,"key_ops":["encrypt"],"kty":"RSA","n":"oMO9ydjRxD3JzcAgMvyBZAc_pIOBIxOLVUChZ8mB3JNtLREC751hHT-WPZVZquWA6X4CihHejFfpIyAD_w-0MIToudTGO-f1aeE4Wc9-SBKjSQPphCuZMTwZ7iRtfUwHeGy5yM94uQPp07sEi9BmJSZqHscHc-6G520MyBhNU6uznQf-Sp85Q4etl4Ifs09khM-VMnBqKwh2QJx8w0880Vc3Zufve6udg0aSQ"}',
                        },
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'rid' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Room': {
                  value: {
                    success: false,
                    error: 'Invalid room [error-invalid-room]',
                    errorType: 'error-invalid-room',
                    details: { method: 'e2e.getUsersOfRoomWithoutKey' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description: 'Retrieves user IDs Of room without E2E key.',
      tags: ['E2E'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.setRoomKeyID',
    describeRoute({
      summary: 'Set Room E2E Key',
      operationId: 'post-api-v1-e2e.setRoomKeyID',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'rid' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'E2E Key Exists': {
                  value: {
                    success: false,
                    error: 'E2E Key ID already exists [error-room-e2e-key-already-exists]',
                    errorType: 'error-room-e2e-key-already-exists',
                    details: { method: 'e2e.setRoomKeyID' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['E2E'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Set User Key',
      operationId: 'post-api-v1-e2e.setUserPublicAndPrivateKeys',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'public_key' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['E2E'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Update User E2E Key in Room',
      operationId: 'post-api-v1-e2e.updateGroupKey',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'rid' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['E2E'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Request Subscription Keys',
      operationId: 'post-api-v1-e2e.requestSubscriptionKeys',
      description:
        'Requests the E2E encryption keys for the rooms the authenticated user is subscribed to. Other room members are notified to share their keys with the requesting user. This endpoint replaces the `e2e.requestSubscriptionKeys` DDP method, which was removed in 9.0.0. \n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 8.6.0   | Added       |',
      tags: ['E2E'],
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.acceptSuggestedGroupKey',
    describeRoute({
      summary: 'Accept Suggested Group Key',
      operationId: 'post-api-v1-e2e.acceptSuggestedGroupKey',
      description:
        "Accepts the E2E group key that another room member suggested for the authenticated user in an encrypted room. The suggested key becomes the user's room key, and the user is removed from the room's queue of users waiting for a key. If the user has no previous room keys, the suggested previous room keys are also saved.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.0.0   | Added       |",
      tags: ['E2E'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({ method: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'rid'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Subscription Not Found': {
                  value: {
                    success: false,
                    error: 'Subscription not found [error-subscription-not-found]',
                    errorType: 'error-subscription-not-found',
                    details: { method: 'e2e.acceptSuggestedGroupKey' },
                  },
                },
                'No Suggested Key': {
                  value: {
                    success: false,
                    error: 'No suggested key available [error-no-suggested-key-available]',
                    errorType: 'error-no-suggested-key-available',
                    details: { method: 'e2e.acceptSuggestedGroupKey' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Reject Suggested Group Key',
      operationId: 'post-api-v1-e2e.rejectSuggestedGroupKey',
      description:
        "Rejects the E2E group key that another room member suggested for the authenticated user in an encrypted room. The suggested key and suggested previous room keys are discarded, and the user is added back to the room's queue of users waiting for a key.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.0.0   | Added       |",
      tags: ['E2E'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({ method: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'rid'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Subscription Not Found': {
                  value: {
                    success: false,
                    error: 'Subscription not found [error-subscription-not-found]',
                    errorType: 'error-subscription-not-found',
                    details: { method: 'e2e.rejectSuggestedGroupKey' },
                  },
                },
                'No Suggested Key': {
                  value: {
                    success: false,
                    error: 'No suggested key available [error-no-suggested-key-available]',
                    errorType: 'error-no-suggested-key-available',
                    details: { method: 'e2e.rejectSuggestedGroupKey' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get Users Waiting for Group Key',
      operationId: 'get-api-v1-e2e.fetchUsersWaitingForGroupKey',
      description:
        "Retrieves, for each of the specified encrypted rooms, the members who are waiting for the room's E2E key and have an E2E public key. Members who already have a room key or a suggested key are not returned, and the authenticated user is excluded. Up to 50 users are returned per room, and rooms with no waiting users are left out of the response.\n\nIf E2E encryption is disabled in the workspace, `usersWaitingForE2EKeys` is an empty object.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.10.0  | Added       |",
      tags: ['E2E'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    usersWaitingForE2EKeys: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Array(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            public_key: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ).annotate({
                        description:
                          "An object keyed by room ID. Each value lists the users waiting for that room's key.",
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    usersWaitingForE2EKeys: {
                      wCiXndNp5NqNY3uCc: [
                        {
                          _id: 'XycfA5CetCPuEjqxw',
                          public_key:
                            '{"alg":"RSA-OAEP-256","e":"AQAB","ext":true,"key_ops":["encrypt"],"kty":"RSA","n":"oMO9ydjRxD3JzcAgMvyBZAc_pIOBIxOLVUChZ8mB3JNtLREC751hHT"}',
                        },
                      ],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'roomIds'",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    describeRoute({
      summary: 'Provide Suggested Group Keys to Users',
      operationId: 'post-api-v1-e2e.provideUsersSuggestedGroupKeys',
      description:
        "Suggests E2E group keys to members of encrypted rooms who are waiting for a key. For each room, list the users and the room key encrypted with each user's public key. Each user then accepts or rejects the suggested key. The users are removed from the room's queue of users waiting for a key.\n\nRooms that the authenticated user can't access are skipped, and users who aren't members of a room are ignored. If E2E encryption is disabled in the workspace, the request succeeds without making any changes.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.10.0  | Added       |",
      tags: ['E2E'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'usersSuggestedGroupKeys'",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Reset Room E2E Key',
      operationId: 'post-api-v1-e2e.resetRoomKey',
      description:
        "Resets the E2E key of an encrypted room. For every member who has a key for the room, the current key is moved to their previous room keys, and the latest 10 previous keys are kept. Members other than the authenticated user are added to the room's queue of users waiting for the new key, up to 50 members. The new key is set for the authenticated user.\n\nThe authenticated user must have E2E keys, and the room must already be encrypted. Only one reset can run for a room at a time.\n\nPermission required: `toggle-room-e2e-encryption`\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 8.3.0   | The `403` response returns `error-not-allowed` instead of `unauthorized` |\n| 7.0.0   | Added       |",
      tags: ['E2E'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'e2eKeyId'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Reset in Progress': {
                  value: { success: false, error: 'error-e2e-key-reset-in-progress' },
                },
                'Reset Failed': { value: { success: false, error: 'error-e2e-key-reset-failed' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'No Room Access': {
                  value: {
                    success: false,
                    error: 'error-not-allowed',
                    errorType: 'error-forbidden',
                  },
                },
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'error-not-allowed',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Upload Import File',
      operationId: 'post-api-v1-uploadImportFile',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Importer not Defined': {
                  value: {
                    success: false,
                    error:
                      'The importer (png) has no import class defined. [error-importer-not-defined]',
                    errorType: 'error-importer-not-defined',
                    details: 'uploadImportFile',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Import'],
      description:
        'This endpoint takes in the binary content of the imported file, along with additional information about its content, and stores it in a buffer. Permission required: `run-import`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Download Public Import File',
      operationId: 'post-api-v1-downloadPublicImportFile',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Importer not Defined': {
                  value: {
                    success: false,
                    error:
                      'The importer (png) has no import class defined. [error-importer-not-defined]',
                    errorType: 'error-importer-not-defined',
                    details: 'uploadImportFile',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Import'],
      description:
        'Download the public import file.\nPermission required: `run-import`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Start Import',
      operationId: 'post-api-v1-startImport',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Import'],
      description:
        'Triggers the process of importing users, rooms and messages to the workspace.\nPermission required: `run-import`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.0.0            | Remove required extra data from `users` and `channels` parameters. Use only record ID of the users or channels.   |\n|3.0.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get Import File Data',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    users: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    message_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: { value: { users: [], channels: [], message_count: 0, success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      operationId: 'get-api-v1-getImportFileData',
      description:
        'Get the import file data.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getImportProgress',
    describeRoute({
      summary: 'Get Import Progress',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    step: Schema.optionalKey(Schema.String),
                    count: Schema.optionalKey(
                      Schema.Struct({
                        completed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    key: 'pending-avatars',
                    name: 'Pending Avatars',
                    step: 'importer_user_selection',
                    count: { completed: 0, total: 0 },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      operationId: 'get-api-v1-getImportProgress',
      description:
        'Get the progress of the import.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getLatestImportOperations',
    describeRoute({
      summary: 'Get Latest Import Operations',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      _id: Schema.optionalKey(Schema.String),
                      type: Schema.optionalKey(Schema.String),
                      importerKey: Schema.optionalKey(Schema.String),
                      ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      status: Schema.optionalKey(Schema.String),
                      valid: Schema.optionalKey(Schema.Boolean),
                      user: Schema.optionalKey(Schema.String),
                      _updatedAt: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              ),
              examples: {
                Success: {
                  value: [
                    {
                      _id: 'MJxTRZsYdho8Ww2qq',
                      type: 'Pending Avatars',
                      importerKey: 'pending-avatars',
                      ts: 1635280600083,
                      status: 'importer_user_selection',
                      valid: false,
                      user: 'd26x6zSkaPSe5gCyy',
                      _updatedAt: '2021-10-27T11:26:24.430Z',
                    },
                    {
                      _id: 'YzSCu9WgqJ3wutF4T',
                      type: 'Pending Files',
                      importerKey: 'pending-files',
                      ts: 1635280596592,
                      status: 'importer_done',
                      valid: false,
                      user: 'd26x6zSkaPSe5gCyy',
                      _updatedAt: '2021-10-27T08:32:42.609Z',
                    },
                    {
                      _id: '96WJDaxXpwXC3fTD5',
                      type: 'Pending Files',
                      importerKey: 'pending-files',
                      ts: 1635277590992,
                      status: 'importer_user_selection',
                      valid: false,
                      user: 'd26x6zSkaPSe5gCyy',
                      _updatedAt: '2021-10-27T08:32:42.609Z',
                    },
                    {
                      _id: 'zYc5kuFRaszfqCegB',
                      type: 'Pending Avatars',
                      importerKey: 'pending-avatars',
                      ts: 1635277492185,
                      status: 'importer_done',
                      valid: false,
                      user: 'd26x6zSkaPSe5gCyy',
                      _updatedAt: '2021-10-27T08:32:42.609Z',
                    },
                    {
                      _id: 'XckCNn9ZsdywHso4f',
                      type: 'Pending Avatars',
                      importerKey: 'pending-avatars',
                      ts: 1635277452755,
                      status: 'importer_done',
                      valid: false,
                      user: 'd26x6zSkaPSe5gCyy',
                      _updatedAt: '2021-10-27T08:32:42.609Z',
                    },
                  ],
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      operationId: 'get-api-v1-getLatestImportOperations',
      description:
        'Get latests import operations.\nPermission required: `view-import-operations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingFiles',
    describeRoute({
      summary: 'Download Pending Files',
      operationId: 'post-api-v1-downloadPendingFiles',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
              examples: { Success: { value: { success: true, count: 0 } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Dowbload pending files.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      tags: ['Import'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadPendingAvatars',
    describeRoute({
      summary: 'Download Pending Avatars',
      operationId: 'post-api-v1-downloadPendingAvatars',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
              examples: { Success: { value: { success: true, count: 0 } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Download pending avatars from the import.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      tags: ['Import'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/getCurrentImportOperation',
    describeRoute({
      summary: 'Get Current Import Operations',
      operationId: 'get-api-v1-getCurrentImportOperation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    operation: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(Schema.String),
                        importerKey: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        status: Schema.optionalKey(Schema.String),
                        valid: Schema.optionalKey(Schema.Boolean),
                        user: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    success: true,
                    operation: {
                      _id: '7PbvsnKJD9ZAqw38C',
                      type: 'Pending Avatars',
                      importerKey: 'pending-avatars',
                      ts: 1635337234169,
                      status: 'importer_done',
                      valid: true,
                      user: 'd26x6zSkaPSe5gCyy',
                      _updatedAt: '2021-10-27T12:20:34.184Z',
                    },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Get the current import operation.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      tags: ['Import'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importers.list',
    describeRoute({
      summary: 'Get List of Imports',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.optionalKey(Schema.String),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              ),
              examples: {
                'Example 1': {
                  value: [
                    { key: 'csv', name: 'CSV' },
                    { key: 'slack', name: 'Slack' },
                    { key: 'slack-users', name: 'Slack_Users' },
                    { key: 'omnichannel_contact', name: 'omnichannel_contacts_importer' },
                  ],
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-importers.list',
      description:
        'Use this endpoint to view the list of imports in the workspace. Permission required: `run-import`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.new',
    describeRoute({
      summary: 'Create New Import Operation',
      operationId: 'post-api-v1-import.new',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    operation: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(Schema.String),
                        importerKey: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        valid: Schema.optionalKey(Schema.Boolean),
                        user: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    operation: {
                      _id: '64d69545ee8ae821983005f5',
                      type: 'api',
                      importerKey: 'api',
                      ts: '2023-08-11T20:08:37.655Z',
                      status: 'importer_new',
                      valid: true,
                      user: 'rbAXPnMktTFbNpwtJ',
                      _updatedAt: '2023-08-11T20:08:37.655Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Creates a new import operation; if an operation was already running, it will be aborted. Any data from previous imports will be cleared automatically.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
      tags: ['Bulk User Import'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.addUsers',
    describeRoute({
      summary: 'Add Users',
      operationId: 'post-api-v1-import.addUsers',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Adds user data to the import staging area. It requires the current import operation status to be either `new` or `ready`. If successful, it changes the operation state to `ready`.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
      tags: ['Bulk User Import'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Run Import Operation',
      operationId: 'post-api-v1-import.run',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        "Process the data from the current import operation, creating the users on Rocket.Chat. It requires the current import operation state to be `ready` and it changes the operation state to `importing`. It will return success if the conditions to start the process are met, without waiting for the import to finish.\nPermission required: `run-import`\n\n1. If a user can not be imported successfully it'll be flagged but the operation will not stop.\n2. If a user's email or username is already in use, it will not be created.\n3. Only the users that were imported successfully will be removed from the staging area.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |",
      tags: ['Bulk User Import'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/import.status',
    describeRoute({
      summary: 'Get Import Operation Status',
      operationId: 'get-api-v1-import.status',
      responses: {
        '200': {
          description:
            'The following operation statuses are possible for the operation:\n  * `none`: No import operation was ever created.\n  * `new`: An operation was created but no data was added to it.\n  * `loading`: A traditional importer is currently loading data from a file to the import operation.\n  * `ready`: An operation was created and has data ready to import.\n  * `importing`: The import operation is running and the users are being created.\n  * `error`: An error caused the operation to stop running.\n  * `canceled`: The operation was interrupted by an administrator.\n  * `done`: The operation was completed successfully.\n\n  Note the following points:\n    1. The operation is considered successful if it processes every user in the staging area, even if no user is imported.\n    2. You can check how many users have been imported or failed to import with the `operation.count.completed` and `operation.count.error` attributes.\n    3. The data from users that failed to import will remain in the staging area after the operation is complete.\n    4. While the operation is running, the values on `operation.count` are only updated once after every 50 users are processed.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    state: Schema.optionalKey(Schema.String),
                    operation: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(Schema.String),
                        importerKey: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        valid: Schema.optionalKey(Schema.Boolean),
                        user: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        count: Schema.optionalKey(
                          Schema.Struct({
                            total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    state: 'ready',
                    operation: {
                      _id: '64d51ea91558939980aab371',
                      type: 'api',
                      importerKey: 'api',
                      ts: '2023-08-10T17:30:17.519Z',
                      status: 'importer_user_selection',
                      valid: true,
                      user: '7TY57bBj3xQXvf2i2',
                      _updatedAt: '2023-08-10T17:41:20.052Z',
                      count: { total: 2, users: 2 },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Get the status of the current import operation.Permission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
      tags: ['Bulk User Import'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import.clear',
    describeRoute({
      summary: 'Abort Import Operation',
      operationId: 'post-api-v1-import.clear',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Bulk User Import'],
      description:
        'Abort any import operation currently in progress. Clear any remaining data that may have been left by any previous operation.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instances.get',
    describeRoute({
      summary: 'Get Instances',
      operationId: 'get-api-v1-instances.get',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    instances: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          address: Schema.optionalKey(Schema.String),
                          currentStatus: Schema.optionalKey(
                            Schema.Struct({
                              connected: Schema.optionalKey(Schema.Boolean),
                              lastHeartbeatTime: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              local: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                          instanceRecord: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              _createdAt: Schema.optionalKey(Schema.String),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              extraInformation: Schema.optionalKey(
                                Schema.Struct({
                                  host: Schema.optionalKey(Schema.String),
                                  port: Schema.optionalKey(Schema.String),
                                  tcpPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  os: Schema.optionalKey(
                                    Schema.Struct({
                                      type: Schema.optionalKey(Schema.String),
                                      platform: Schema.optionalKey(Schema.String),
                                      arch: Schema.optionalKey(Schema.String),
                                      release: Schema.optionalKey(Schema.String),
                                      uptime: Schema.optionalKey(Schema.Number),
                                      loadavg: Schema.optionalKey(Schema.Array(Schema.Number)),
                                      totalmem: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                      freemem: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                      cpus: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                    }),
                                  ),
                                  nodeVersion: Schema.optionalKey(Schema.String),
                                  conns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                }),
                              ),
                              name: Schema.optionalKey(Schema.String),
                              pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                          broadcastAuth: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Get Instances': {
                  value: {
                    instances: [
                      {
                        address: 'localhost',
                        currentStatus: { connected: true, lastHeartbeatTime: 16, local: true },
                        instanceRecord: {
                          _id: '871f8be4-5fdb-45a8-868f-8d3e28a39148',
                          _createdAt: '2024-05-22T11:14:11.845Z',
                          _updatedAt: '2024-07-05T02:55:40.526Z',
                          extraInformation: {
                            host: 'localhost',
                            port: '3000',
                            tcpPort: 46443,
                            os: {
                              type: 'Linux',
                              platform: 'linux',
                              arch: 'x64',
                              release: '5.10.165-143.735.amzn2.x86_64',
                              uptime: 8455403.28,
                              loadavg: [0.41, 0.17, 0.15],
                              totalmem: 4110323712,
                              freemem: 198479872,
                              cpus: 2,
                            },
                            nodeVersion: 'v14.21.3',
                            conns: 1,
                          },
                          name: 'rocket.chat',
                          pid: 1,
                        },
                        broadcastAuth: true,
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Instances'],
      description:
        'Get the instances running for the workspace. Permission required: `view-statistics`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportsByUsers',
    describeRoute({
      summary: 'Get Reported Messages',
      operationId: 'get-api-v1-moderation.reportsByUsers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reports: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          rooms: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                t: Schema.optionalKey(Schema.String),
                                federated: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          ),
                          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          message: Schema.optionalKey(Schema.String),
                          msgId: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          userId: Schema.optionalKey(Schema.String),
                          isUserDeleted: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    reports: [
                      {
                        rooms: [
                          {
                            _id: '6423ce62c29657e5b3ba2675rbAXPnMktTFbNpwtJ',
                            t: 'd',
                            federated: true,
                          },
                        ],
                        count: 1,
                        message: 'hi',
                        msgId: 'tDNLALSFk2LET2JZH',
                        ts: '2023-08-30T09:38:38.792Z',
                        username: 'test.test',
                        name: 'test test',
                        userId: 'rbAXPnMktTFbNpwtJ',
                        isUserDeleted: false,
                      },
                      {
                        rooms: [{ _id: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ', t: 'd' }],
                        count: 2,
                        message: 'himm',
                        msgId: 'xY8cN7yuPQfBgJ9xz',
                        ts: '2023-08-30T09:33:15.621Z',
                        username: 'test.test',
                        name: 'Testtest',
                        userId: '5fRTXMt7DMJbpPJfh',
                        isUserDeleted: false,
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Retrieves all the reported messages grouped by users.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      tags: ['Moderation'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.user.reportedMessages',
    describeRoute({
      summary: "Get User's Reported Messages",
      operationId: 'get-api-v1-moderation.user.reportedMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              md: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          type: Schema.optionalKey(Schema.String),
                                          value: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          room: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              t: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          ts: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    user: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test', name: 'Testtest' },
                    messages: [
                      {
                        _id: '64ef0f992c26843a68c1f785',
                        message: {
                          _id: 'EbhcT4vjrCDyZuHKq',
                          rid: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ',
                          msg: 'hola',
                          ts: '2023-08-30T09:44:30.805Z',
                          u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test', name: 'Testtest' },
                          _updatedAt: '2023-08-30T09:44:30.968Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hola' }] },
                          ],
                        },
                        room: { _id: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ', t: 'd' },
                        ts: '2023-08-30T09:44:57.912Z',
                      },
                      {
                        _id: '64ef0cdb2c26843a68c1f780',
                        message: {
                          _id: 'xY8cN7yuPQfBgJ9xz',
                          rid: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ',
                          msg: 'himm',
                          ts: '2023-07-11T01:37:07.951Z',
                          u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test', name: 'Testtest' },
                          _updatedAt: '2023-07-11T01:37:08.024Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'himm' }] },
                          ],
                        },
                        room: { _id: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ', t: 'd' },
                        ts: '2023-08-30T09:33:15.621Z',
                      },
                    ],
                    count: 2,
                    total: 2,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Retrieve all reported messages of a user.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      tags: ['Moderation'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reports',
    describeRoute({
      summary: 'Get Reports of a Message',
      operationId: 'get-api-v1-moderation.reports',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reports: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          reportedBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              createdAt: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          room: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              t: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          ts: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    reports: [
                      {
                        _id: '64ef0f992c26843a68c1f785',
                        description: 'test report\n',
                        reportedBy: {
                          _id: 'rbAXPnMktTFbNpwtJ',
                          username: 'test.test',
                          name: 'test test',
                          createdAt: '2023-02-20T13:42:07.119Z',
                        },
                        room: { _id: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ', t: 'd' },
                        ts: '2023-08-30T09:44:57.912Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Retrieve all the reports of a single message. A message can have many reports.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      tags: ['Moderation'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.reportInfo',
    describeRoute({
      summary: 'Get Report Information',
      operationId: 'get-api-v1-moderation.reportInfo',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Get more details of a single report.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      tags: ['Moderation'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ reportId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.dismissReports',
    describeRoute({
      summary: 'Dismiss Reports',
      operationId: 'post-api-v1-moderation.dismissReports',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'You can dismiss all the reports of a particular user by the `userId`. You can also dismiss the report of a message by the `msgId`.\nPermission required: `manage-moderation-actions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      tags: ['Moderation'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Delete Reported Messages of a User',
      operationId: 'post-api-v1-moderation.user.deleteReportedMessages',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        'Delete all the reports of messages that belongs to user. Permission required: `manage-moderation-actions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      tags: ['Moderation'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Dismiss User Reports',
      tags: ['Moderation'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'msgId'\n must have required property 'userId'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-moderation.dismissUserReports',
      description:
        'Dismiss a specific reported user from the list of reported users. Permission required: `manage-moderation-actions`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get User Reports by User ID',
      tags: ['Moderation'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        createdAt: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              address: Schema.optionalKey(Schema.String),
                              verified: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                        roles: Schema.optionalKey(Schema.Array(Schema.String)),
                        active: Schema.optionalKey(Schema.Boolean),
                        name: Schema.optionalKey(Schema.String),
                        avatarETag: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    reports: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          reportedBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              createdAt: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          reportedUser: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              createdAt: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              emails: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    address: Schema.optionalKey(Schema.String),
                                    verified: Schema.optionalKey(Schema.Boolean),
                                  }),
                                ),
                              ),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          ts: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    user: {
                      _id: 'J6Q87AnWP5aNc9xhx',
                      createdAt: '2025-02-04T13:02:39.356Z',
                      username: 'cat.kate',
                      emails: [{ address: 'testaz@example.com', verified: false }],
                      roles: ['user', 'livechat-agent', 'livechat-monitor'],
                      active: true,
                      name: 'cat kate',
                      avatarETag: 'pwJbBtoz47Zkf9myK',
                    },
                    reports: [
                      {
                        _id: '6969ea608de1f4fa0e7f62fa',
                        description: 'issue',
                        reportedBy: {
                          _id: 'C38WSSzrGd2NCjzqJ',
                          name: 'test cat',
                          username: 'test.cat',
                          createdAt: null,
                        },
                        reportedUser: {
                          _id: 'J6Q87AnWP5aNc9xhx',
                          createdAt: '2025-02-04T13:02:39.356Z',
                          username: 'cat.kate',
                          emails: [{ address: 'testaz@example.com', verified: false }],
                          name: 'cat kate',
                        },
                        ts: '2026-01-16T07:36:00.020Z',
                      },
                    ],
                    count: 1,
                    total: 1,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'userId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-moderation.user.reportsByUserId',
      description:
        "Get the details of a specific user's reports. Permission required: `view-moderation-console`",
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['Ahgf5k9Ca4YEdMjwX'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/moderation.userReports',
    describeRoute({
      summary: 'Get Reported Users',
      tags: ['Moderation'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reports: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          reportedUser: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              createdAt: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              emails: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    address: Schema.optionalKey(Schema.String),
                                    verified: Schema.optionalKey(Schema.Boolean),
                                  }),
                                ),
                              ),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          ts: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    reports: [
                      {
                        count: 1,
                        reportedUser: {
                          _id: 'J6Q87AnWP5aNc9xhx',
                          createdAt: '2025-02-04T13:02:39.356Z',
                          username: 'cat.kate',
                          emails: [{ address: 'testaz@example.com', verified: false }],
                          name: 'cat kate',
                        },
                        ts: '2026-01-16T07:36:00.020Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-moderation.userReports',
      description: 'Get the list of reported users. Permission required: `view-moderation-console`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list',
    describeRoute({
      summary: 'Get Current User Sessions',
      operationId: 'get-api-v1-sessions-list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sessions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          sessionId: Schema.optionalKey(Schema.String),
                          userId: Schema.optionalKey(Schema.String),
                          device: Schema.optionalKey(
                            Schema.Struct({
                              type: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              longVersion: Schema.optionalKey(Schema.String),
                              os: Schema.optionalKey(
                                Schema.Struct({
                                  name: Schema.optionalKey(Schema.String),
                                  version: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              version: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          host: Schema.optionalKey(Schema.String),
                          ip: Schema.optionalKey(Schema.String),
                          loginAt: Schema.optionalKey(Schema.String),
                          _id: Schema.optionalKey(Schema.String),
                          current: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether the session belongs to the device making the request.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    sessions: [
                      {
                        sessionId: 'QoYYFw2t9oKks2niG',
                        userId: 'rbAXPnMktTFbNpwtJ',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-23T16:33:45.202Z',
                        _id: 'QoYYFw2t9oKks2niG',
                        current: false,
                      },
                      {
                        sessionId: 'WJ2giBwm4B9mcojFi',
                        userId: 'rbAXPnMktTFbNpwtJ',
                        device: {
                          type: 'mobile',
                          name: 'Chrome',
                          longVersion: '112.0.0.0',
                          os: { name: 'Android', version: '10' },
                          version: '112.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-23T12:43:52.023Z',
                        _id: 'WJ2giBwm4B9mcojFi',
                        current: false,
                      },
                    ],
                    total: 2,
                    count: 50,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves all sessions of the authenticated user making the request.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
      tags: ['Device Management'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/list.all',
    describeRoute({
      summary: 'Get All User Sessions',
      operationId: 'get-api-v1-sessions-list.all',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sessions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          sessionId: Schema.optionalKey(Schema.String),
                          userId: Schema.optionalKey(Schema.String),
                          device: Schema.optionalKey(
                            Schema.Struct({
                              type: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              longVersion: Schema.optionalKey(Schema.String),
                              os: Schema.optionalKey(
                                Schema.Struct({
                                  name: Schema.optionalKey(Schema.String),
                                  version: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              version: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          host: Schema.optionalKey(Schema.String),
                          ip: Schema.optionalKey(Schema.String),
                          loginAt: Schema.optionalKey(Schema.String),
                          _user: Schema.optionalKey(
                            Schema.Struct({
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    sessions: [
                      {
                        sessionId: 'o94SveQp6fyPsoiNC',
                        userId: '2tTEqR7ZNMJ4HGGNa',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-24T00:25:54.234Z',
                        _user: { username: 'testroxie', name: 'Test' },
                        _id: 'o94SveQp6fyPsoiNC',
                      },
                      {
                        sessionId: 'BdSrCZXNKCbRi8Eqn',
                        userId: 'rbAXPnMktTFbNpwtJ',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-24T00:25:52.246Z',
                        _user: { username: 'test.test', name: 'test test' },
                        _id: 'BdSrCZXNKCbRi8Eqn',
                      },
                      {
                        sessionId: 'tTouumJMrHMjnedWf',
                        userId: 'GonjPyg3gB3Z9ur9s',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-23T19:14:29.865Z',
                        _user: { name: 'test', username: 'test.test' },
                        _id: 'tTouumJMrHMjnedWf',
                      },
                      {
                        sessionId: '7ykYEK3KWnk4EeA7s',
                        userId: '2tTEqR7ZNMJ4HGGNa',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-23T19:14:28.717Z',
                        _user: { username: 'testroxie', name: 'Test' },
                        _id: '7ykYEK3KWnk4EeA7s',
                      },
                      {
                        sessionId: 'jfD6mnHnrEJdPq9MF',
                        userId: 'stjxrXYBWy3EcDugH',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-23T15:21:57.188Z',
                        _user: { username: 'rocket.agent', name: 'Rocket Agent' },
                        _id: 'jfD6mnHnrEJdPq9MF',
                      },
                      {
                        sessionId: '2jQnfG74X3EZYL9tj',
                        userId: 'rYhzFRd2QZjNwAAXX',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.20.0.2',
                        loginAt: '2023-05-23T15:19:48.723Z',
                        _user: { name: 'Rodriq', username: 'rodriq' },
                        _id: '2jQnfG74X3EZYL9tj',
                      },
                      {
                        sessionId: 'fsfE772s78AmPxGKk',
                        userId: 'uZ5JvvioeHK8Coyqe',
                        device: {
                          type: 'browser',
                          name: 'Firefox',
                          longVersion: '112.0',
                          os: { name: 'Windows', version: '10' },
                          version: '112.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.18.0.4',
                        loginAt: '2023-05-16T20:50:33.608Z',
                        _user: { username: 'user-0' },
                        _id: 'fsfE772s78AmPxGKk',
                      },
                      {
                        sessionId: 'W4y9xkjyqFvbjENco',
                        userId: 'b66oZ8i9pkeSko33v',
                        device: {
                          type: 'browser',
                          name: 'Chrome',
                          longVersion: '113.0.0.0',
                          os: { name: 'Windows', version: '10' },
                          version: '113.0.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.18.0.4',
                        loginAt: '2023-05-16T12:46:09.469Z',
                        _user: { username: 'guester', name: 'Guester' },
                        _id: 'W4y9xkjyqFvbjENco',
                      },
                      {
                        sessionId: '94yTWFkADGBvE9t7P',
                        userId: 'aspKK7FHe7iQgzexX',
                        device: {
                          type: 'browser',
                          name: 'Firefox',
                          longVersion: '112.0',
                          os: { name: 'Windows', version: '10' },
                          version: '112.0',
                        },
                        host: 'localhost:3000',
                        ip: '172.18.0.4',
                        loginAt: '2023-05-11T18:47:13.865Z',
                        _user: { username: 'user-00', name: 'User 00' },
                        _id: '94yTWFkADGBvE9t7P',
                      },
                    ],
                    total: 13,
                    count: 50,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({
                        method: Schema.optionalKey(Schema.String),
                        codeGenerated: Schema.optionalKey(Schema.Boolean),
                        availableMethods: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'TOTP Error': {
                  value: {
                    success: false,
                    error: 'TOTP Required [totp-required]',
                    errorType: 'totp-required',
                    details: { method: 'password', codeGenerated: false, availableMethods: [] },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the sessions of all users on the workspace. This endpoint requires 2FA.\nPermission required: `view-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
      tags: ['Device Management'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get Current User Session Information',
      operationId: 'get-api-v1-sessions-info',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                    sessionId: Schema.optionalKey(Schema.String),
                    instanceId: Schema.optionalKey(Schema.String),
                    loginToken: Schema.optionalKey(Schema.String),
                    ip: Schema.optionalKey(Schema.String),
                    host: Schema.optionalKey(Schema.String),
                    device: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        longVersion: Schema.optionalKey(Schema.String),
                        os: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(Schema.String),
                            version: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        version: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    userId: Schema.optionalKey(Schema.String),
                    roles: Schema.optionalKey(Schema.Array(Schema.String)),
                    mostImportantRole: Schema.optionalKey(Schema.String),
                    loginAt: Schema.optionalKey(Schema.String),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    searchTerm: Schema.optionalKey(Schema.String),
                    createdAt: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    closedAt: Schema.optionalKey(Schema.String),
                    lastActivityAt: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    _id: '646ceae9a8c3a3ba32d0e897',
                    type: 'session',
                    sessionId: 'QoYYFw2t9oKks2niG',
                    instanceId: 'f0313fa9-ebe6-4a84-8580-3104f6a09988',
                    loginToken: 'orklPYtfnjnG6mG7OMuLbOBDzs8I9myfcLl2yzv7WoU=',
                    ip: '172.20.0.2',
                    host: 'localhost:3000',
                    device: {
                      type: 'browser',
                      name: 'Chrome',
                      longVersion: '113.0.0.0',
                      os: { name: 'Windows', version: '10' },
                      version: '113.0.0',
                    },
                    userId: 'rbAXPnMktTFbNpwtJ',
                    roles: ['user', 'admin', 'livechat-agent', 'livechat-manager'],
                    mostImportantRole: 'admin',
                    loginAt: '2023-05-23T16:33:45.202Z',
                    day: 23,
                    month: 5,
                    year: 2023,
                    searchTerm: 'ChromebrowserWindowsQoYYFw2t9oKks2niGrbAXPnMktTFbNpwtJ',
                    createdAt: '2023-05-23T16:33:45.203Z',
                    _updatedAt: '2023-05-23T17:56:31.599Z',
                    closedAt: '2023-05-23T17:56:31.599Z',
                    lastActivityAt: '2023-05-23T17:56:31.599Z',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'sessionId'",
                  },
                },
                'Session not found': { value: { success: false, error: 'Session not found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve session information for sessions owned by the authenticated user. This endpoint provides detailed information about the user\'s sessions on the workspace. It does not grant access to the session information of other users on the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
      tags: ['Device Management'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sessions/info.admin',
    describeRoute({
      summary: 'Get Session Information',
      operationId: 'get-api-v1-sessions-info.admin',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sessionId: Schema.optionalKey(Schema.String),
                    userId: Schema.optionalKey(Schema.String),
                    device: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        longVersion: Schema.optionalKey(Schema.String),
                        os: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(Schema.String),
                            version: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        version: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    host: Schema.optionalKey(Schema.String),
                    ip: Schema.optionalKey(Schema.String),
                    loginAt: Schema.optionalKey(Schema.String),
                    _user: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    _id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    sessionId: 'uBNL9dTjJ4s6Pjp4K',
                    userId: 'rYhzFRd2QZjNwAAXX',
                    device: {
                      type: 'browser',
                      name: 'Chrome',
                      longVersion: '113.0.0.0',
                      os: { name: 'Windows', version: '10' },
                      version: '113.0.0',
                    },
                    host: 'localhost:3000',
                    ip: '172.20.0.2',
                    loginAt: '2023-05-24T05:08:42.806Z',
                    _user: { name: 'Rod', username: 'Rod' },
                    _id: 'uBNL9dTjJ4s6Pjp4K',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'sessionId'",
                  },
                },
                'Session not found': { value: { success: false, error: 'Session not found' } },
                'TOTP Error': {
                  value: {
                    success: false,
                    error: 'TOTP Required [totp-required]',
                    errorType: 'totp-required',
                    details: { method: 'password', codeGenerated: false, availableMethods: [] },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve session information for any session on the workspace, regardless of the session owner. This endpoint allows authorized users to access session details across the workspace and requires 2FA.\nPermission required: `view-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
      tags: ['Device Management'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    validator(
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
    describeRoute({
      summary: 'Logout Current User Session',
      operationId: 'post-api-v1-sessions-logout.me',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sessionId: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': { value: { sessionId: 'WJ2giBwm4B9mcojFi', success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Session not found': { value: { success: false, error: 'Session not found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nThis endpoint allows an authenticated user to log out of any of their sessions on the workspace. It is designed specifically for the user to terminate their sessions and cannot be used to log out sessions belonging to other users on the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
      tags: ['Device Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The session ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sessions/logout',
    describeRoute({
      summary: 'Logout Session',
      operationId: 'post-api-v1-sessions-logout',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sessionId: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': { value: { sessionId: 'tTouumJMrHMjnedWf', success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({
                        method: Schema.optionalKey(Schema.String),
                        codeGenerated: Schema.optionalKey(Schema.Boolean),
                        availableMethods: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'TOTP Error': {
                  value: {
                    success: false,
                    error: 'TOTP Required [totp-required]',
                    errorType: 'totp-required',
                    details: { method: 'password', codeGenerated: false, availableMethods: [] },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nThis endpoint allows an authorized user to log out other user\'s session on the workspace and requires 2FA. It provides the capability to terminate sessions of other users, ensuring workspace security and management.\n\nPermission required: `logout-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
      tags: ['Device Management'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get Password Policy',
      tags: ['Password policy'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              examples: {
                Success: {
                  value: {
                    enabled: true,
                    policy: [
                      ['get-password-policy-minLength', { minLength: 7 }],
                      ['get-password-policy-forbidRepeatingCharacters'],
                      [
                        'get-password-policy-forbidRepeatingCharactersCount',
                        { forbidRepeatingCharactersCount: 3 },
                      ],
                      ['get-password-policy-mustContainAtLeastOneLowercase'],
                      ['get-password-policy-mustContainAtLeastOneUppercase'],
                      ['get-password-policy-mustContainAtLeastOneNumber'],
                      ['get-password-policy-mustContainAtLeastOneSpecialCharacter'],
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'get-pw.getPolicy',
      description:
        'Get the current [password policy](https://docs.rocket.chat/v1/docs/accounts#password-policy) for users in your workspace.\nThe `pw.getPolicyReset` endpoint has been removed from 7.0. Use this endpoint instead.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.capabilities',
    describeRoute({
      summary: 'Get Video Conference Capabilities',
      tags: ['Video Conference'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    providerName: Schema.optionalKey(Schema.String),
                    capabilities: Schema.optionalKey(
                      Schema.Struct({
                        mic: Schema.optionalKey(Schema.Boolean),
                        cam: Schema.optionalKey(Schema.Boolean),
                        title: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    providerName: 'googlemeet',
                    capabilities: { mic: false, cam: false, title: false },
                    success: true,
                  },
                },
                'Example 2': {
                  value: {
                    providerName: 'jitsi',
                    capabilities: { mic: true, cam: true, title: true },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { success: false, error: 'no-active-video-conf-provider' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-video-conference.capabilities',
      description:
        'Get details on the video call capabilities, such as the name of the provider, and whether Rocket.Chat can control the microphone and camera state. This endpoint is used for the video conference system to dynamically adapt the UI based on provider capabilities, ensuring users only see controls that are actually supported by the configured video conference provider.\n\nRate limiting: 3 requests per 1000ms',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.list',
    describeRoute({
      summary: 'Get List of Video Conferences',
      tags: ['Video Conference'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          users: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                username: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                                avatarETag: Schema.optionalKey(Schema.String),
                                ts: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          messages: Schema.optionalKey(
                            Schema.Struct({ started: Schema.optionalKey(Schema.String) }),
                          ),
                          status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          anonymousUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          createdAt: Schema.optionalKey(Schema.String),
                          providerName: Schema.optionalKey(Schema.String),
                          ringing: Schema.optionalKey(Schema.Boolean),
                          title: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          createdBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(Schema.String),
                          endedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    data: [
                      {
                        _id: '69786d0ac8b05330207814bd',
                        type: 'videoconference',
                        users: [
                          {
                            _id: 'fRv4qm8ycWHXSA7af',
                            username: 'jane.doe',
                            name: 'jane',
                            avatarETag: null,
                            ts: '2026-01-27T07:45:14.977Z',
                          },
                        ],
                        messages: { started: '8AqsmsMXDePKfDbHv' },
                        status: 1,
                        anonymousUsers: 0,
                        createdAt: '2026-01-27T07:45:14.533Z',
                        providerName: 'googlemeet',
                        ringing: true,
                        title: 'ui-test',
                        rid: '674eca3e43725ce31dd9a2e8',
                        createdBy: { _id: 'fRv4qm8ycWHXSA7af', name: 'jane', username: 'jane.doe' },
                        _updatedAt: '2026-01-27T07:45:14.977Z',
                        url: 'http://g.co/meet/RocketChat_69786d0ac8b05330207814bd',
                      },
                      {
                        _id: '6772586c8dd061cca4edc998',
                        type: 'videoconference',
                        users: [
                          {
                            _id: 'fRv4qm8ycWHXSA7af',
                            username: 'jane.doe',
                            name: 'jane',
                            ts: '2024-12-30T08:23:11.130Z',
                          },
                        ],
                        messages: { started: 'sTDmP2WSH6Rwt89iw' },
                        status: 2,
                        anonymousUsers: 0,
                        createdAt: '2024-12-30T08:23:08.655Z',
                        providerName: 'jitsi',
                        rid: '674eca3e43725ce31dd9a2e8',
                        title: 'ui-test',
                        createdBy: { _id: 'fRv4qm8ycWHXSA7af', name: 'jane', username: 'jane.doe' },
                        _updatedAt: '2024-12-31T09:00:00.025Z',
                        url: 'https://meet.jit.si/RocketChat6772586c8dd061cca4edc998',
                        endedAt: '2024-12-31T09:00:00.025Z',
                      },
                    ],
                    offset: 0,
                    count: 2,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-video-conference.list',
      description:
        'Use this endpoint to get the list of video calls for a specific room. Rate limiting: 3 requests per 1000ms.',
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.info',
    describeRoute({
      summary: 'Get Video Conference Details',
      tags: ['Video Conference'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          avatarETag: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'When the user became a member of the conference.',
                            }),
                          ),
                          joined: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether the member joined the call.',
                            }),
                          ),
                          joinedAt: Schema.optionalKey(Schema.String),
                          declined: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether the member declined the call. A member can decline and join later.',
                            }),
                          ),
                          declinedAt: Schema.optionalKey(Schema.String),
                          leftAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'When the member last left the call. Cleared if the member rejoins.',
                            }),
                          ),
                          leftReason: Schema.optionalKey(
                            Schema.Literals(['reported', 'timeout']).annotate({
                              description:
                                "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
                            }),
                          ),
                          lastSeenAt: Schema.optionalKey(Schema.String),
                          ringingAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'When the member was last rung.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    messages: Schema.optionalKey(
                      Schema.Struct({ started: Schema.optionalKey(Schema.String) }),
                    ),
                    status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    anonymousUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    createdAt: Schema.optionalKey(Schema.String),
                    providerName: Schema.optionalKey(Schema.String),
                    ringing: Schema.optionalKey(Schema.Boolean),
                    title: Schema.optionalKey(Schema.String),
                    rid: Schema.optionalKey(Schema.String),
                    createdBy: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    url: Schema.optionalKey(Schema.String),
                    capabilities: Schema.optionalKey(
                      Schema.Struct({
                        mic: Schema.optionalKey(Schema.Boolean),
                        cam: Schema.optionalKey(Schema.Boolean),
                        title: Schema.optionalKey(Schema.Boolean),
                        persistentChat: Schema.optionalKey(Schema.Boolean),
                        embedded: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
                          }),
                        ),
                      }),
                    ),
                    chatAccess: Schema.optionalKey(
                      Schema.Struct({
                        rid: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The ID of the room that holds the call chat, either the conference's room or its discussion.",
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The display name of that room.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The room type.' }),
                        ),
                        membersWithoutAccess: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'The user IDs of conference members who cannot read the call chat.',
                          }),
                        ),
                        canInvite: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Where the call chat is and which conference members cannot read it.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    _id: '697866d5c8b053302078137a',
                    type: 'videoconference',
                    users: [
                      {
                        _id: 'fRv4qm8ycWHXSA7af',
                        username: 'jane.doe',
                        name: 'jane',
                        avatarETag: null,
                        ts: '2026-01-27T07:18:46.491Z',
                      },
                    ],
                    messages: { started: 'RdiQLFktbFxtK2XTZ' },
                    status: 1,
                    anonymousUsers: 0,
                    createdAt: '2026-01-27T07:18:45.956Z',
                    providerName: 'googlemeet',
                    ringing: true,
                    title: 'testdiscussion',
                    rid: '68c8071650223764573dd2dc',
                    createdBy: { _id: 'fRv4qm8ycWHXSA7af', name: 'jane', username: 'jane.doe' },
                    _updatedAt: '2026-01-27T07:18:46.491Z',
                    url: 'http://g.co/meet/RocketChat_697866d5c8b053302078137a',
                    capabilities: { mic: false, cam: false, title: false },
                    chatAccess: {
                      rid: '68c8071650223764573dd2dc',
                      name: 'testdiscussion',
                      type: 'c',
                      membersWithoutAccess: [],
                      canInvite: true,
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-video-conference.info',
      description:
        "Get details about a specific video conference. Rate limiting: 15 requests per 3000ms.\n\nYou must be a member of the conference or have access to the conference's room or discussion. The `chatAccess` object lists the members who cannot read the call chat; use `video-conference.share-chat` to give them access.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added `chatAccess` and member status fields in `users`. |",
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callId: Schema.String.annotate({ jsonSchemaExamples: ['697866d5c8b053302078137a'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-conference.providers',
    describeRoute({
      summary: 'Get Video Conference Providers',
      tags: ['Video Conference'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          key: Schema.optionalKey(Schema.String),
                          label: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    data: [
                      { key: 'pexip', label: 'Pexip' },
                      { key: 'googlemeet', label: 'GoogleMeet' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-video-conference.providers',
      description:
        'Get the list of available video conference providers in your workspace, regardless of their active status. Rate limiting: 3 requests per 1000ms.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference.start',
    describeRoute({
      summary: 'Start Video Conference',
      tags: ['Video Conference'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        callId: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        providerName: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    data: {
                      type: 'videoconference',
                      callId: '697887e3c8b0533020781a4a',
                      rid: '674eca3e43725ce31dd9a2e8',
                      providerName: 'googlemeet',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-video-conference.start',
      description:
        'Use this endpoint to begin a video call in a specific room. Rate limiting: 3 requests per 60000ms. Permission required: `call-management`.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Join a Video Conference',
      tags: ['Video Conference'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
                      }),
                    ),
                    providerName: Schema.optionalKey(Schema.String),
                    callId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The video conference call ID.' }),
                    ),
                    rid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the room the call belongs to.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    url: 'http://g.co/meet/RocketChat_697887e3c8b0533020781a4a',
                    providerName: 'googlemeet',
                    callId: '697887e3c8b0533020781a4a',
                    rid: '68c8071650223764573dd2dc',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-video-conference.join',
      description:
        "Join a specific video conference. Rate limiting: 2 requests per 5000ms. This endpoint also allows anonymous access for guest users.\n\nMembers of the conference can join it even without access to the conference's room. For providers that render the call embedded in Rocket.Chat, `url` is returned empty.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added `callId` and `rid`, and an empty `url` for embedded providers. |",
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Cancel Video Conference',
      tags: ['Video Conference'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'invalid-call' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-video-conference.cancel',
      description:
        'Cancel a specific video conference call. You can only cancel a call that is in the calling state. Rate limiting: 3 requests per 60 seconds.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Decline a Video Conference',
      description:
        "Records that you declined the call. Only your own membership is updated; the call keeps running for everyone else, and you can still join it later.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 10 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.decline',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description:
            'Not Found. The call does not exist, or you are neither a member of the conference nor able to access its room.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Leave a Video Conference',
      description:
        "Records that you left the call. The conference ends when no participant is left in it.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 20 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.leave',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description:
            'Not Found. The call does not exist, or you are neither a member of the conference nor able to access its room.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Renew Video Conference Presence',
      description:
        "Confirms that you are still in the call. The call window sends this request periodically. When these requests stop, for example because the client closed unexpectedly, the server records you as having left the call.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 20 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.heartbeat',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description:
            'Not Found. The call does not exist, or you are neither a member of the conference nor able to access its room.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Ring a Video Conference Member',
      description:
        "Rings a conference member who is not in the call. The response field `rang` is `false` when no ring was sent, for example because the member is already in the call, is already being rung, or the call has ended.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\nPermission required: `videoconf-ring-users`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.ring',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rang: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Whether the member was rung.' }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: { 'Success Example': { value: { rang: true, success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description:
            'Not Found. The call does not exist, or you are neither a member of the conference nor able to access its room.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Add Video Conference Participants',
      description:
        "Adds users as members of the conference. Membership allows a user to join the call, but does not add them to the conference's room, so they might not be able to read the call chat. Use `video-conference.info` to check `chatAccess`, and `video-conference.share-chat` to give members access to the chat.\n\nThe response lists the user IDs of the members that were added. Users who are already members, usernames that do not exist, and calls that have ended result in no additions.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.add-participants',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    added: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user IDs of the members that were added.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { added: ['kP3wQz8LmNvT5rXyB', 'Hn4tYw9QeVb2LsJxR'], success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description:
            'Not Found. The call does not exist, or you are neither a member of the conference nor able to access its room.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Rename a Video Conference',
      description:
        "Changes the title of an ongoing group video conference. Only the user who started the call can rename it. Otherwise, the request fails with `error-not-allowed`. Calls that have ended and direct calls cannot be renamed and return `error-invalid-video-conf`.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 10 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.rename',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description:
            'Not Found. The call does not exist, or you are neither a member of the conference nor able to access its room.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Share Video Conference Chat',
      description:
        "Gives the conference members who cannot read the call chat access to it, and returns the ID of the room that holds the chat afterwards. If every member already has access, the current chat room ID is returned and nothing changes. When the selected `mode` is not allowed, the request fails with `error-not-allowed`.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.share-chat',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the room that holds the call chat.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': { value: { rid: '7Tb3XkPq9WmRzL2cN', success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description:
            'Not Found. The call does not exist, or you are neither a member of the conference nor able to access its room.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Conference'],
      summary: 'Get Joinable Video Conferences',
      description:
        'Lists the video conferences running now that you can join, including calls you are already in and calls that are ringing for you. Empty calls are not listed. Requests are limited to 30 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-video-conference.joinable',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    calls: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          callId: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The conference title, or the room name if the conference has no title.',
                            }),
                          ),
                          createdAt: Schema.optionalKey(Schema.String),
                          usersCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The number of people in the call now.',
                            }),
                          ),
                          participants: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                username: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                              }),
                            ).annotate({
                              description:
                                'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
                            }),
                          ),
                          joined: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether you are in the call.',
                            }),
                          ),
                          declined: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether you declined the call.',
                            }),
                          ),
                          ringingAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'When you were last rung for this call.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    calls: [
                      {
                        callId: '697887e3c8b0533020781a4a',
                        name: 'Sprint planning',
                        createdAt: '2026-09-23T10:00:00.000Z',
                        usersCount: 2,
                        participants: [
                          { _id: 'rbAXPnMktTFbNpwtJ', username: 'dana.reyes', name: 'Dana Reyes' },
                          { _id: 'kP3wQz8LmNvT5rXyB', username: 'sam.okafor', name: 'Sam Okafor' },
                        ],
                        joined: false,
                        declined: false,
                        ringingAt: '2026-09-23T10:00:02.000Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.state',
    describeRoute({
      tags: ['Media Calls'],
      summary: 'Get Current Media Call State',
      description:
        "Returns ongoing media calls the authenticated user is part of. It shows call's latest server-side state — `ringing`, `active`, etc.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.4.0   | Added       |\n",
      operationId: 'post-api-v1-get-media-calls.state',
      responses: {
        '200': {
          description: 'The list of in-flight calls for the authenticated user.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    calls: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(
                            Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Unique identifier of the call.',
                              jsonSchemaExamples: ['9f44ec94-2046-4fac-976b-fa8b0e022b08'],
                            }),
                          ),
                          service: Schema.optionalKey(
                            Schema.Literal('webrtc').annotate({
                              description: 'Underlying media service powering the call.',
                              jsonSchemaExamples: ['webrtc'],
                            }),
                          ),
                          kind: Schema.optionalKey(
                            Schema.Literal('direct').annotate({
                              description: 'Call topology.',
                              jsonSchemaExamples: ['direct'],
                            }),
                          ),
                          state: Schema.optionalKey(
                            Schema.Literals(['ringing', 'active']).annotate({
                              description:
                                'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
                              jsonSchemaExamples: ['ringing'],
                            }),
                          ),
                          createdBy: Schema.optionalKey(
                            Schema.Struct({
                              type: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Rocket.Chat user id.',
                                  jsonSchemaExamples: ['aEGCdnFoBFCFNdiyX'],
                                }),
                              ),
                              contractId: Schema.optionalKey(
                                Schema.String.check(Schema.isUUID()).annotate({
                                  description:
                                    'Device/session contract id registered with the media-call service.',
                                  jsonSchemaExamples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'],
                                }),
                              ),
                            }).annotate({ description: 'The actor who created the call.' }),
                          ),
                          createdAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'When the call record was created on the server.',
                              jsonSchemaExamples: ['2026-04-30T13:30:53.165Z'],
                            }),
                          ),
                          caller: Schema.optionalKey(
                            Schema.Struct({
                              type: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['aEGCdnFoBFCFNdiyX'],
                                }),
                              ),
                              contractId: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'],
                                }),
                              ),
                              displayName: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Funke Olasupo'] }),
                              ),
                              username: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['funke.olasupo'] }),
                              ),
                            }).annotate({
                              description:
                                'The party initiating the call. Always carries `contractId`.',
                            }),
                          ),
                          callee: Schema.optionalKey(
                            Schema.Struct({
                              type: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['iaZWAXecuCuBx4FnX'],
                                }),
                              ),
                              contractId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Set once the call is accepted.',
                                  jsonSchemaExamples: ['7488b84e-e096-46fb-8d62-1e6e3db479c9'],
                                }),
                              ),
                              displayName: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Agent1'] }),
                              ),
                              username: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['agent1'] }),
                              ),
                            }).annotate({
                              description:
                                'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
                            }),
                          ),
                          expiresAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'When the current state will expire if no further activity occurs.',
                              jsonSchemaExamples: ['2026-04-30T13:33:12.993Z'],
                            }),
                          ),
                          uids: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'User IDs of every participant in the call.',
                              jsonSchemaExamples: [['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX']],
                            }),
                          ),
                          ended: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Always `false` for entries returned by this endpoint.',
                              jsonSchemaExamples: [false],
                            }),
                          ),
                          callerRequestedId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Client-supplied correlation id for the call request.',
                              jsonSchemaExamples: [
                                '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
                              ],
                            }),
                          ),
                          features: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'Feature flags negotiated for this call.',
                              jsonSchemaExamples: [['audio', 'screen-share', 'transfer', 'hold']],
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'When the call record was last updated.',
                              jsonSchemaExamples: ['2026-04-30T13:31:12.993Z'],
                            }),
                          ),
                          acceptedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Set once the callee accepts. Absent while ringing.',
                              jsonSchemaExamples: ['2026-04-30T13:31:10.070Z'],
                            }),
                          ),
                          activatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Set once media becomes active. Absent while ringing.',
                              jsonSchemaExamples: ['2026-04-30T13:31:12.698Z'],
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'All in-flight calls the authenticated user participates in.',
                      }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: {
                ringing: {
                  summary: 'Outbound call is still ringing',
                  value: {
                    calls: [
                      {
                        _id: '9f44ec94-2046-4fac-976b-fa8b0e022b08',
                        service: 'webrtc',
                        kind: 'direct',
                        state: 'ringing',
                        createdBy: {
                          type: 'user',
                          id: 'aEGCdnFoBFCFNdiyX',
                          contractId: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4',
                        },
                        createdAt: '2026-04-30T13:30:53.165Z',
                        caller: {
                          type: 'user',
                          id: 'aEGCdnFoBFCFNdiyX',
                          contractId: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4',
                          displayName: 'Funke Olasupo',
                          username: 'funke.olasupo',
                        },
                        callee: {
                          type: 'user',
                          id: 'iaZWAXecuCuBx4FnX',
                          displayName: 'Agent1',
                          username: 'agent1',
                        },
                        expiresAt: '2026-04-30T13:33:02.878Z',
                        uids: ['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX'],
                        ended: false,
                        callerRequestedId:
                          '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
                        features: ['audio', 'screen-share', 'transfer', 'hold'],
                        _updatedAt: '2026-04-30T13:31:02.878Z',
                      },
                    ],
                    success: true,
                  },
                },
                active: {
                  summary: 'Call has been picked up and is active',
                  value: {
                    calls: [
                      {
                        _id: '9f44ec94-2046-4fac-976b-fa8b0e022b08',
                        service: 'webrtc',
                        kind: 'direct',
                        state: 'active',
                        createdBy: {
                          type: 'user',
                          id: 'aEGCdnFoBFCFNdiyX',
                          contractId: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4',
                        },
                        createdAt: '2026-04-30T13:30:53.165Z',
                        caller: {
                          type: 'user',
                          id: 'aEGCdnFoBFCFNdiyX',
                          contractId: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4',
                          displayName: 'Funke Olasupo',
                          username: 'funke.olasupo',
                        },
                        callee: {
                          type: 'user',
                          id: 'iaZWAXecuCuBx4FnX',
                          contractId: '7488b84e-e096-46fb-8d62-1e6e3db479c9',
                          displayName: 'Agent1',
                          username: 'agent1',
                        },
                        expiresAt: '2026-04-30T13:33:12.993Z',
                        uids: ['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX'],
                        ended: false,
                        callerRequestedId:
                          '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
                        features: ['audio', 'screen-share', 'transfer', 'hold'],
                        _updatedAt: '2026-04-30T13:31:12.993Z',
                        acceptedAt: '2026-04-30T13:31:10.070Z',
                        activatedAt: '2026-04-30T13:31:12.698Z',
                      },
                    ],
                    success: true,
                  },
                },
                empty: {
                  summary: 'User has no in-flight calls',
                  value: { calls: [], success: true },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media-calls.info',
    describeRoute({
      tags: ['Media Calls'],
      summary: 'Get Media Call Details',
      description:
        'Returns the stored record for a media call, including ended calls. The record includes the sipCallId for external (SIP) calls. Only participants of the call can access the record.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-media-calls.info',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    call: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The media call ID.' }),
                        ),
                        service: Schema.optionalKey(Schema.Literal('webrtc')),
                        kind: Schema.optionalKey(Schema.Literal('direct')),
                        state: Schema.optionalKey(
                          Schema.Literals(['none', 'ringing', 'accepted', 'active', 'hangup']),
                        ),
                        createdBy: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'The actor who created the call.',
                          }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        caller: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            contractId: Schema.optionalKey(Schema.String),
                            displayName: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            sipExtension: Schema.optionalKey(Schema.String),
                          }).annotate({
                            description:
                              'The party that started the call. `type` is `user` or `sip`.',
                          }),
                        ),
                        callee: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            contractId: Schema.optionalKey(Schema.String),
                            displayName: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            sipExtension: Schema.optionalKey(Schema.String),
                          }).annotate({
                            description: 'The party being called. `type` is `user` or `sip`.',
                          }),
                        ),
                        ended: Schema.optionalKey(Schema.Boolean),
                        endedBy: Schema.optionalKey(Schema.Struct({})),
                        endedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        hangupReason: Schema.optionalKey(Schema.String),
                        expiresAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        acceptedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        activatedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        uids: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'The user IDs of the call participants.',
                          }),
                        ),
                        features: Schema.optionalKey(Schema.Array(Schema.String)),
                        sipCallId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
                          }),
                        ),
                        _updatedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    call: {
                      _id: '9f44ec94-2046-4fac-976b-fa8b0e022b08',
                      service: 'webrtc',
                      kind: 'direct',
                      state: 'hangup',
                      createdBy: {
                        type: 'user',
                        id: 'aEGCdnFoBFCFNdiyX',
                        contractId: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4',
                      },
                      createdAt: '2026-09-23T13:30:53.165Z',
                      caller: {
                        type: 'user',
                        id: 'aEGCdnFoBFCFNdiyX',
                        contractId: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4',
                        displayName: 'Dana Reyes',
                        username: 'dana.reyes',
                      },
                      callee: { type: 'sip', id: '+15550100123', displayName: 'Acme Support' },
                      ended: true,
                      endedBy: { type: 'user', id: 'aEGCdnFoBFCFNdiyX' },
                      endedAt: '2026-09-23T13:35:10.402Z',
                      expiresAt: '2026-09-23T13:36:10.402Z',
                      acceptedAt: '2026-09-23T13:31:02.118Z',
                      activatedAt: '2026-09-23T13:31:03.540Z',
                      uids: ['aEGCdnFoBFCFNdiyX'],
                      features: ['audio'],
                      sipCallId: '3c4f8a1e-92b7-4d6e@sip.example.com',
                      _updatedAt: '2026-09-23T13:35:10.402Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'callId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description: 'Not Found. The call does not exist, or you are not a participant.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ callId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit.auditions',
    describeRoute({
      tags: ['Audit'],
      summary: 'List Auditions',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nLists the audit searches performed during a specified period. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetAuditions` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit-log`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'get-api-v1-audit.auditions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      auditions: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            _id: Schema.String,
                            _updatedAt: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            ts: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            results: Schema.Number,
                            u: Schema.StructWithRest(
                              Schema.Struct({
                                _id: Schema.String,
                                username: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                                avatarETag: Schema.optionalKey(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['_id', 'username', 'name', 'avatarETag'].includes(key),
                                ),
                              ),
                            ),
                            fields: Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.String,
                                msg: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                startDate: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                  ),
                                ),
                                endDate: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                  ),
                                ),
                                rids: Schema.optionalKey(
                                  Schema.NullOr(Schema.Array(Schema.String)),
                                ),
                                room: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                users: Schema.optionalKey(
                                  Schema.NullOr(Schema.Array(Schema.String)),
                                ),
                                visitor: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                agent: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                filters: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'type',
                                    'msg',
                                    'startDate',
                                    'endDate',
                                    'rids',
                                    'room',
                                    'users',
                                    'visitor',
                                    'agent',
                                    'filters',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['_id', '_updatedAt', 'ts', 'results', 'u', 'fields'].includes(key),
                            ),
                          ),
                        ),
                      ).annotate({
                        description: 'The audit log entries recorded in the requested period.',
                      }),
                      success: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['auditions', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: { 'Success Example': { value: { auditions: [], success: true } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/audit.messages',
    describeRoute({
      tags: ['Audit'],
      summary: 'Audit Messages',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSearches messages for an audit and records the search in the audit log. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetMessages` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'post-api-v1-audit.messages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      messages: Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ).annotate({ description: 'The messages matching the audit search.' }),
                      success: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['messages', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    messages: [
                      {
                        _id: '7aDSXtjMA3KPLxLjt',
                        rid: 'GENERAL',
                        msg: 'Please share the incident report',
                        ts: '2026-08-12T09:14:03.412Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'dana.reyes', name: 'Dana Reyes' },
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Audit'],
      summary: 'Audit Omnichannel Messages',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSearches <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">Omnichannel</a> messages for an audit and records the search in the audit log. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetOmnichannelMessages` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'post-api-v1-audit.omnichannelMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      messages: Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'The Omnichannel messages matching the audit search.',
                      }),
                      success: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['messages', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    messages: [
                      {
                        _id: '5RQ4SBL3NuZKsqxaF',
                        rid: 'pMtJcZDsvKLnGKQ2C',
                        msg: 'I would like to request a refund',
                        ts: '2026-08-14T16:02:51.006Z',
                        u: {
                          _id: '8f4c2d1e9a7b6c5d3e2f1a0b',
                          username: 'guest-482',
                          name: 'Alex Doe',
                        },
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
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
