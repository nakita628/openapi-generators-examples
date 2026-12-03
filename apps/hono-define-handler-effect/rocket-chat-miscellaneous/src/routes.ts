import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ContactSchema = Schema.Struct({
  _id: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(
    Schema.Literals(['local', 'outlook']).annotate({
      description:
        '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String),
  givenName: Schema.optionalKey(Schema.String),
  surname: Schema.optionalKey(Schema.String),
  companyName: Schema.optionalKey(Schema.String),
  officeLocation: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String),
        label: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Present on local contacts. Exchange imports may omit it.',
          }),
        ),
      }),
    ),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        raw: Schema.optionalKey(Schema.String),
        e164: Schema.optionalKey(
          Schema.String.annotate({
            description: 'E.164 form when `raw` includes a resolvable country code.',
          }),
        ),
        label: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  categories: Schema.optionalKey(Schema.Array(Schema.String)),
  favorite: Schema.optionalKey(Schema.Boolean),
  syncProvider: Schema.optionalKey(
    Schema.Literals(['ews', 'graph']).annotate({
      description: 'Set on Outlook-synced contacts. Either `ews` or `graph`.',
    }),
  ),
  _updatedAt: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SortParamsSchema = Schema.Unknown
export const AuthTokenParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
        errorType: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}

export const getApiV1EmailInboxListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      sort: Schema.optionalKey(Schema.Unknown),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      emailInboxes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            active: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            email: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            senderInfo: Schema.optionalKey(Schema.String),
            department: Schema.optionalKey(Schema.String),
            smtp: Schema.optionalKey(
              Schema.Struct({
                server: Schema.optionalKey(Schema.String),
                port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                username: Schema.optionalKey(Schema.String),
                password: Schema.optionalKey(Schema.String),
                secure: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            imap: Schema.optionalKey(
              Schema.Struct({
                server: Schema.optionalKey(Schema.String),
                port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                username: Schema.optionalKey(Schema.String),
                password: Schema.optionalKey(Schema.String),
                secure: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            _createdAt: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            _createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1EmailInboxHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String.annotate({ description: 'Email Id' })),
      name: Schema.String.annotate({ description: 'The name you wish to set for your email.' }),
      email: Schema.String.annotate({ description: 'The email to be used' }),
      active: Schema.Boolean.annotate({ description: 'Set whether or not the email is active.' }),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'The description for this entry.' }),
      ),
      senderInfo: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sender info to be attached on outgoing emails.' }),
      ),
      department: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The department to which the email will be available.',
        }),
      ),
      smtp: Schema.Struct({
        password: Schema.optionalKey(Schema.String),
        port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        secure: Schema.optionalKey(Schema.Boolean),
        server: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
      }).annotate({
        description: 'An object with your SMTP credentials to be used for outgoing emails.',
      }),
      imap: Schema.Struct({
        password: Schema.optionalKey(Schema.String),
        port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        secure: Schema.optionalKey(Schema.Boolean),
        server: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
      }).annotate({
        description: 'An object having your IMAP credentials to be used for incomming emails.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1EmailInboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      senderInfo: Schema.optionalKey(Schema.String),
      department: Schema.optionalKey(Schema.String),
      smtp: Schema.optionalKey(
        Schema.Struct({
          server: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          secure: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      imap: Schema.optionalKey(
        Schema.Struct({
          server: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          secure: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      _createdAt: Schema.optionalKey(Schema.String),
      _updatedAt: Schema.optionalKey(Schema.String),
      _createdBy: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1EmailInboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1EmailInboxSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      emailInbox: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          senderInfo: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
          smtp: Schema.optionalKey(
            Schema.Struct({
              server: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              username: Schema.optionalKey(Schema.String),
              password: Schema.optionalKey(Schema.String),
              secure: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          imap: Schema.optionalKey(
            Schema.Struct({
              server: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              username: Schema.optionalKey(Schema.String),
              password: Schema.optionalKey(Schema.String),
              secure: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          _createdAt: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          _createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1EmailInboxSendTestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ShieldSvgHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      icon: Schema.optionalKey(Schema.String),
      channel: Schema.String,
      name: Schema.String,
    }),
  ),
})

export const getApiV1SpotlightHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      usernames: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      rid: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            avatarETag: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      rooms: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1SmtpCheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      isSMTPConfigured: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1FingerprintHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      setDeploymentAs: Schema.String.annotate({
        description:
          'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
        jsonSchemaExamples: ['new-workspace'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LicensesInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      license: Schema.optionalKey(
        Schema.Struct({
          license: Schema.optionalKey(
            Schema.Struct({
              version: Schema.optionalKey(Schema.String),
              information: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String),
                  autoRenew: Schema.optionalKey(Schema.Boolean),
                  createdAt: Schema.optionalKey(Schema.String),
                  visualExpiration: Schema.optionalKey(Schema.String),
                  notifyAdminsAt: Schema.optionalKey(Schema.String),
                  notifyUsersAt: Schema.optionalKey(Schema.String),
                  trial: Schema.optionalKey(Schema.Boolean),
                  cancellable: Schema.optionalKey(Schema.Boolean),
                  offline: Schema.optionalKey(Schema.Boolean),
                  grantedBy: Schema.optionalKey(Schema.Struct({})),
                  grantedTo: Schema.optionalKey(Schema.Struct({})),
                  tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
              validation: Schema.optionalKey(
                Schema.Struct({
                  serverUrls: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        value: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  cloudWorkspaceId: Schema.optionalKey(Schema.String),
                  serverUniqueId: Schema.optionalKey(Schema.String),
                  validPeriods: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        validUntil: Schema.optionalKey(Schema.String),
                        invalidBehavior: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  legalTextAgreement: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      acceptedVia: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  statisticsReport: Schema.optionalKey(
                    Schema.Struct({
                      required: Schema.optionalKey(Schema.Boolean),
                      allowedStaleInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                }),
              ),
              grantedModules: Schema.optionalKey(
                Schema.Array(Schema.Struct({ module: Schema.optionalKey(Schema.String) })),
              ),
              limits: Schema.optionalKey(
                Schema.Struct({
                  guestUsers: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        behavior: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  roomsPerGuest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        behavior: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  monthlyActiveContacts: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        behavior: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
              cloudMeta: Schema.optionalKey(Schema.Struct({})),
            }),
          ),
          activeModules: Schema.optionalKey(Schema.Array(Schema.String)),
          preventedActions: Schema.optionalKey(
            Schema.Struct({
              activeUsers: Schema.optionalKey(Schema.Boolean),
              guestUsers: Schema.optionalKey(Schema.Boolean),
              roomsPerGuest: Schema.optionalKey(Schema.Boolean),
              privateApps: Schema.optionalKey(Schema.Boolean),
              marketplaceApps: Schema.optionalKey(Schema.Boolean),
              monthlyActiveContacts: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          limits: Schema.optionalKey(
            Schema.Struct({
              activeUsers: Schema.optionalKey(
                Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
              ),
              guestUsers: Schema.optionalKey(
                Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
              ),
              privateApps: Schema.optionalKey(
                Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
              ),
              marketplaceApps: Schema.optionalKey(
                Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
              ),
              monthlyActiveContacts: Schema.optionalKey(
                Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
              ),
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                color: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          trial: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LicensesAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LicensesValidateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      license: Schema.String.annotate({ description: 'The encrypted license string to validate.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LicensesMaxActiveUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxActiveUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      activeUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1CommandsGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ command: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      command: Schema.optionalKey(
        Schema.Struct({
          command: Schema.optionalKey(Schema.String),
          params: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          clientOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1CommandsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      commands: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            command: Schema.optionalKey(Schema.String),
            clientOnly: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1CommandsPreviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      command: Schema.String,
      roomId: Schema.String,
      params: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1CommandsPreviewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      command: Schema.String.annotate({ description: 'The name of the command to be executed.' }),
      roomId: Schema.String.annotate({ description: 'The ID of the room.' }),
      tmid: Schema.String.annotate({ description: 'The ID of the thread to run the command.' }),
      params: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Parameters of the command if required. It is `undefined` by default.',
        }),
      ),
      triggerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The triggerId generated by the client that allows the command to interact with the UI',
        }),
      ),
      previewItem: Schema.Struct({
        id: Schema.String.annotate({ description: 'The ID of the selected preview item' }),
        type: Schema.String.annotate({ description: 'The type of the selected preview item' }),
        value: Schema.String.annotate({ description: 'The value of the selected preview item' }),
      }).annotate({ description: 'The data of the preview item to be executed by the command' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1CommandsRunHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      command: Schema.String.annotate({ description: 'The name of the command to be executed.' }),
      roomId: Schema.String.annotate({ description: 'The ID of the room.' }),
      params: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Parameters of the command if required. It is `undefined` by default',
        }),
      ),
      tmid: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the thread to run the command.' }),
      ),
      triggerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The triggerId generated by the client that allows the command to interact with the UI',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1MailerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.annotate({ description: 'A valid email address to send mails from.' }),
      subject: Schema.String.annotate({ description: 'The subject of the email.' }),
      body: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
        }),
      ),
      dryrun: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1MailerUnsubscribeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.String.annotate({
        description: 'The user id of the user that created the mailer',
      }),
      createdAt: Schema.String.annotate({ description: 'The time the mailer was created' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1CalendarEventsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ date: Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1CalendarEventsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['6909b8ea4e7e8bcf6985b1a8'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          uid: Schema.optionalKey(Schema.String),
          startTime: Schema.optionalKey(Schema.String),
          endTime: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          meetingUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reminderMinutesBeforeStart: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reminderTime: Schema.optionalKey(Schema.String),
          notificationSent: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
            }),
          ),
          seriesMasterId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CalendarEventsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.String.annotate({
        description: 'Enter the time at which the event starts.',
        jsonSchemaExamples: ['2025-11-05T07:17:00.000Z'],
      }),
      endTime: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Enter the time at which the event ends.',
          jsonSchemaExamples: ['2025-11-05T07:18:00.000Z'],
        }),
      ),
      subject: Schema.String.annotate({ description: 'Enter a subject for the event.' }),
      description: Schema.String.annotate({ description: 'Enter a description for the event.' }),
      reminderMinutesBeforeStart: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Enter the number of minutes before the event that the reminder should be sent.',
          jsonSchemaExamples: [10],
        }),
      ),
      busy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enter whether or not you want to set your status as busy.',
        }),
      ),
      externalId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
          jsonSchemaExamples: [
            'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CalendarEventsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.annotate({
        description: 'Enter the event ID that you want to update.',
      }),
      startTime: Schema.String.annotate({
        description: 'Enter the time at which the event starts.',
      }),
      endTime: Schema.optionalKey(
        Schema.String.annotate({ description: 'Enter the time at which the event ends.' }),
      ),
      subject: Schema.String.annotate({ description: 'Enter a subject for the event.' }),
      description: Schema.String.annotate({ description: 'Enter a description for the event.' }),
      reminderMinutesBeforeStart: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Enter the number of minutes before the event that the reminder should be sent.',
        }),
      ),
      busy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enter whether or not you want to set your status as busy.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1CalendarEventsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.annotate({
        description: 'Enter the event ID that you want to delete.',
        jsonSchemaExamples: ['6909b8ea4e7e8bcf6985b1a8'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1CalendarEventsImportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      externalId: Schema.String.annotate({
        description: 'Enter the event ID (eid) of the external calendar event.',
      }),
      startTime: Schema.String.annotate({
        description: 'Enter the time at which the event begins.',
      }),
      endTime: Schema.optionalKey(
        Schema.String.annotate({ description: 'Enter the time at which the event ends.' }),
      ),
      subject: Schema.String.annotate({ description: 'Enter the event subject.' }),
      description: Schema.String.annotate({ description: 'Enter the event description.' }),
      reminderMinutesBeforeStart: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Enter the number of minutes before the event that the reminder must be sent.',
        }),
      ),
      busy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enter whether or not you want to set your status as busy.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ExchangeTestConnectionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The configured Exchange sync provider. Either `ews` or `graph`.',
        }),
      ),
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ExchangeSyncMyCalendarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      upserted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      modified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      deleted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ExchangeSyncMyContactsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      folders: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      upserted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      modified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      deleted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      pruned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ContactsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      text: Schema.optionalKey(Schema.String),
      favorite: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(Schema.Array(ContactSchema)),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      syncedTotal: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ContactsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.String.annotate({ jsonSchemaExamples: ['690c2b2d4e7e8bcf6985b3d8'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(ContactSchema),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ContactsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        givenName: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            "Enter the contact's given name. Required and must contain a non-whitespace character.",
        }),
        surname: Schema.optionalKey(
          Schema.String.annotate({ description: "Enter the contact's surname." }),
        ),
        companyName: Schema.optionalKey(
          Schema.String.annotate({ description: "Enter the contact's company name." }),
        ),
        emails: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({ address: Schema.String, label: Schema.optionalKey(Schema.String) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['address', 'label'].includes(key)),
              ),
            ),
          )
            .check(Schema.isMaxLength(10))
            .annotate({ description: 'Up to 10 email addresses.' }),
        ),
        phones: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({ raw: Schema.String, label: Schema.optionalKey(Schema.String) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['raw', 'label'].includes(key)),
              ),
            ),
          )
            .check(Schema.isMaxLength(10))
            .annotate({
              description:
                'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
            }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['givenName', 'surname', 'companyName', 'emails', 'phones'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(ContactSchema),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ContactsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        contactId: Schema.String.annotate({ description: 'Enter the contact ID to update.' }),
        givenName: Schema.String.annotate({ description: "Enter the contact's given name." }),
        surname: Schema.optionalKey(
          Schema.String.annotate({
            description: "Enter the contact's surname. Omit the field to clear it.",
          }),
        ),
        companyName: Schema.optionalKey(
          Schema.String.annotate({ description: "Enter the contact's company name." }),
        ),
        emails: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({ address: Schema.String, label: Schema.optionalKey(Schema.String) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['address', 'label'].includes(key)),
              ),
            ),
          ).check(Schema.isMaxLength(10)),
        ),
        phones: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({ raw: Schema.String, label: Schema.optionalKey(Schema.String) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['raw', 'label'].includes(key)),
              ),
            ),
          ).check(Schema.isMaxLength(10)),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['contactId', 'givenName', 'surname', 'companyName', 'emails', 'phones'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(ContactSchema),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ContactsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        contactId: Schema.String.annotate({
          description: 'Enter the contact ID to delete.',
          jsonSchemaExamples: ['690c2b2d4e7e8bcf6985b3d8'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['contactId'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ContactsFavoriteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        contactId: Schema.String.annotate({ description: 'Enter the contact ID.' }),
        favorite: Schema.Boolean.annotate({
          description: 'Enter `true` to favorite the contact, or `false` to remove the favorite.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['contactId', 'favorite'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiAppsPublicAppIdIncomingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'app-id': Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({
        description: 'The action can either be `handover` or `close-chat`. ',
      }),
      sessionId: Schema.String.annotate({ description: 'The ID of the Rasa session.' }),
      actionData: Schema.optionalKey(
        Schema.Struct({
          targetDepartment: Schema.optionalKey(
            Schema.String.annotate({ description: 'The targeted department.' }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ msg: Schema.optionalKey(Schema.String) })),
})

export const postApiV1VideoConferenceJitsiUpdateTimeoutHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'The room Id of the room to update the jitsi timeout.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      jitsiTimeout: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiAppsPublicAppIdTemplateMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      phoneNumbers: Schema.Array(Schema.String).annotate({
        description:
          'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
      }),
      connectedWhatsAppNo: Schema.String.annotate({
        description:
          'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
      }),
      targetAgent: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
        }),
      ),
      targetDepartment: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
        }),
      ),
      template: Schema.Struct({
        namespace: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        language: Schema.optionalKey(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String),
            policy: Schema.optionalKey(Schema.String),
          }),
        ),
        components: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              parameters: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    text: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
        ),
      }).annotate({
        description:
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getAvatarContactContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contactId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rc_uid: Schema.optionalKey(Schema.String),
      rc_token: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
    }),
  ),
})
