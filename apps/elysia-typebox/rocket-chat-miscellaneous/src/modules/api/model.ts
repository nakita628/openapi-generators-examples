import { t, type UnwrapSchema } from 'elysia'
import { ContactSchema } from '../../components/schemas'

export const ApiModel = {
  getApiV1EmailInboxListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1EmailInboxListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1EmailInboxListResponse200: t.Object({
    emailInboxes: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          active: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          email: t.Optional(t.String()),
          description: t.Optional(t.String()),
          senderInfo: t.Optional(t.String()),
          department: t.Optional(t.String()),
          smtp: t.Optional(
            t.Object({
              server: t.Optional(t.String()),
              port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              username: t.Optional(t.String()),
              password: t.Optional(t.String()),
              secure: t.Optional(t.Boolean()),
            }),
          ),
          imap: t.Optional(
            t.Object({
              server: t.Optional(t.String()),
              port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              username: t.Optional(t.String()),
              password: t.Optional(t.String()),
              secure: t.Optional(t.Boolean()),
            }),
          ),
          _createdAt: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          _createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EmailInboxListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EmailInboxListResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1EmailInboxHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1EmailInboxBody: t.Object({
    _id: t.Optional(t.String({ description: 'Email Id' })),
    name: t.String({ description: 'The name you wish to set for your email.' }),
    email: t.String({ description: 'The email to be used' }),
    active: t.Boolean({ description: 'Set whether or not the email is active.' }),
    description: t.Optional(t.String({ description: 'The description for this entry.' })),
    senderInfo: t.Optional(
      t.String({ description: 'Sender info to be attached on outgoing emails.' }),
    ),
    department: t.Optional(
      t.String({ description: 'The department to which the email will be available.' }),
    ),
    smtp: t.Object(
      {
        password: t.Optional(t.String()),
        port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        secure: t.Optional(t.Boolean()),
        server: t.Optional(t.String()),
        username: t.Optional(t.String()),
      },
      { description: 'An object with your SMTP credentials to be used for outgoing emails.' },
    ),
    imap: t.Object(
      {
        password: t.Optional(t.String()),
        port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        secure: t.Optional(t.Boolean()),
        server: t.Optional(t.String()),
        username: t.Optional(t.String()),
      },
      { description: 'An object having your IMAP credentials to be used for incomming emails.' },
    ),
  }),
  postApiV1EmailInboxResponse200: t.Object({
    _id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1EmailInboxResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmailInboxResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmailInboxResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EmailInboxIdParams: t.Object({ _id: t.String() }),
  getApiV1EmailInboxIdHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1EmailInboxIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    email: t.Optional(t.String()),
    description: t.Optional(t.String()),
    senderInfo: t.Optional(t.String()),
    department: t.Optional(t.String()),
    smtp: t.Optional(
      t.Object({
        server: t.Optional(t.String()),
        port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
        secure: t.Optional(t.Boolean()),
      }),
    ),
    imap: t.Optional(
      t.Object({
        server: t.Optional(t.String()),
        port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
        secure: t.Optional(t.Boolean()),
      }),
    ),
    _createdAt: t.Optional(t.String()),
    _updatedAt: t.Optional(t.String()),
    _createdBy: t.Optional(
      t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EmailInboxIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EmailInboxIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EmailInboxIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1EmailInboxIdParams: t.Object({ _id: t.String() }),
  deleteApiV1EmailInboxIdHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  deleteApiV1EmailInboxIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  deleteApiV1EmailInboxIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1EmailInboxIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1EmailInboxIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EmailInboxSearchQuery: t.Object({ email: t.String() }),
  getApiV1EmailInboxSearchHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EmailInboxSearchResponse200: t.Object({
    emailInbox: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        email: t.Optional(t.String()),
        description: t.Optional(t.String()),
        senderInfo: t.Optional(t.String()),
        department: t.Optional(t.String()),
        smtp: t.Optional(
          t.Object({
            server: t.Optional(t.String()),
            port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            username: t.Optional(t.String()),
            password: t.Optional(t.String()),
            secure: t.Optional(t.Boolean()),
          }),
        ),
        imap: t.Optional(
          t.Object({
            server: t.Optional(t.String()),
            port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            username: t.Optional(t.String()),
            password: t.Optional(t.String()),
            secure: t.Optional(t.Boolean()),
          }),
        ),
        _createdAt: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        _createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EmailInboxSearchResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EmailInboxSearchResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1EmailInboxSendTestIdParams: t.Object({ _id: t.String() }),
  postApiV1EmailInboxSendTestIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1EmailInboxSendTestIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1EmailInboxSendTestIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmailInboxSendTestIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ShieldSvgQuery: t.Object({
    type: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    channel: t.String(),
    name: t.String(),
  }),
  getApiV1SpotlightQuery: t.Object({
    query: t.String(),
    usernames: t.Optional(t.String()),
    type: t.Optional(t.String()),
    rid: t.Optional(t.String()),
  }),
  getApiV1SpotlightHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1SpotlightResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          avatarETag: t.Optional(t.String()),
        }),
      ),
    ),
    rooms: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SpotlightResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SmtpCheckHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1SmtpCheckResponse200: t.Object({
    isSMTPConfigured: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SmtpCheckResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1FingerprintHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1FingerprintBody: t.Object({
    setDeploymentAs: t.String({
      example: 'new-workspace',
      description:
        'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
    }),
  }),
  postApiV1FingerprintResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1FingerprintResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1FingerprintResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1FingerprintResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LicensesInfoHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1LicensesInfoResponse200: t.Object({
    license: t.Optional(
      t.Object({
        license: t.Optional(
          t.Object({
            version: t.Optional(t.String()),
            information: t.Optional(
              t.Object({
                id: t.Optional(t.String()),
                autoRenew: t.Optional(t.Boolean()),
                createdAt: t.Optional(t.String()),
                visualExpiration: t.Optional(t.String()),
                notifyAdminsAt: t.Optional(t.String()),
                notifyUsersAt: t.Optional(t.String()),
                trial: t.Optional(t.Boolean()),
                cancellable: t.Optional(t.Boolean()),
                offline: t.Optional(t.Boolean()),
                grantedBy: t.Optional(t.Object({})),
                grantedTo: t.Optional(t.Object({})),
                tags: t.Optional(
                  t.Array(
                    t.Object({ name: t.Optional(t.String()), color: t.Optional(t.String()) }),
                  ),
                ),
              }),
            ),
            validation: t.Optional(
              t.Object({
                serverUrls: t.Optional(
                  t.Array(
                    t.Object({ value: t.Optional(t.String()), type: t.Optional(t.String()) }),
                  ),
                ),
                cloudWorkspaceId: t.Optional(t.String()),
                serverUniqueId: t.Optional(t.String()),
                validPeriods: t.Optional(
                  t.Array(
                    t.Object({
                      validUntil: t.Optional(t.String()),
                      invalidBehavior: t.Optional(t.String()),
                    }),
                  ),
                ),
                legalTextAgreement: t.Optional(
                  t.Object({ type: t.Optional(t.String()), acceptedVia: t.Optional(t.String()) }),
                ),
                statisticsReport: t.Optional(
                  t.Object({
                    required: t.Optional(t.Boolean()),
                    allowedStaleInDays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  }),
                ),
              }),
            ),
            grantedModules: t.Optional(t.Array(t.Object({ module: t.Optional(t.String()) }))),
            limits: t.Optional(
              t.Object({
                guestUsers: t.Optional(
                  t.Array(
                    t.Object({
                      max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      behavior: t.Optional(t.String()),
                    }),
                  ),
                ),
                roomsPerGuest: t.Optional(
                  t.Array(
                    t.Object({
                      max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      behavior: t.Optional(t.String()),
                    }),
                  ),
                ),
                monthlyActiveContacts: t.Optional(
                  t.Array(
                    t.Object({
                      max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      behavior: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
            cloudMeta: t.Optional(t.Object({})),
          }),
        ),
        activeModules: t.Optional(t.Array(t.String())),
        preventedActions: t.Optional(
          t.Object({
            activeUsers: t.Optional(t.Boolean()),
            guestUsers: t.Optional(t.Boolean()),
            roomsPerGuest: t.Optional(t.Boolean()),
            privateApps: t.Optional(t.Boolean()),
            marketplaceApps: t.Optional(t.Boolean()),
            monthlyActiveContacts: t.Optional(t.Boolean()),
          }),
        ),
        limits: t.Optional(
          t.Object({
            activeUsers: t.Optional(
              t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
            ),
            guestUsers: t.Optional(
              t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
            ),
            privateApps: t.Optional(
              t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
            ),
            marketplaceApps: t.Optional(
              t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
            ),
            monthlyActiveContacts: t.Optional(
              t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
            ),
          }),
        ),
        tags: t.Optional(
          t.Array(t.Object({ name: t.Optional(t.String()), color: t.Optional(t.String()) })),
        ),
        trial: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LicensesInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LicensesAddHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1LicensesAddBody: t.Object({ license: t.Optional(t.String()) }),
  postApiV1LicensesAddResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LicensesAddResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LicensesAddResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LicensesAddResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LicensesValidateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LicensesValidateBody: t.Object({
    license: t.String({ description: 'The encrypted license string to validate.' }),
  }),
  postApiV1LicensesValidateResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LicensesValidateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    reasons: t.Optional(
      t.Array(
        t.Object({
          behavior: t.Optional(t.String()),
          reason: t.Optional(t.String()),
          modules: t.Optional(t.Array(t.String())),
          limit: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  postApiV1LicensesValidateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LicensesValidateResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getLicensesMaxActiveUsersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getLicensesMaxActiveUsersResponse200: t.Object({
    maxActiveUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    activeUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getLicensesMaxActiveUsersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CommandsGetQuery: t.Object({ command: t.String() }),
  getApiV1CommandsGetHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1CommandsGetResponse200: t.Object({
    command: t.Optional(
      t.Object({
        command: t.Optional(t.String()),
        params: t.Optional(t.String()),
        description: t.Optional(t.String()),
        clientOnly: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CommandsGetResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CommandsGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CommandsListQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  getApiV1CommandsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1CommandsListResponse200: t.Object({
    commands: t.Optional(
      t.Array(t.Object({ command: t.Optional(t.String()), clientOnly: t.Optional(t.Boolean()) })),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CommandsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CommandsPreviewQuery: t.Object({
    command: t.String(),
    roomId: t.String(),
    params: t.Optional(t.String()),
  }),
  getApiV1CommandsPreviewHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1CommandsPreviewResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1CommandsPreviewResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CommandsPreviewResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CommandsPreviewResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CommandsPreviewHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CommandsPreviewBody: t.Object({
    command: t.String({ description: 'The name of the command to be executed.' }),
    roomId: t.String({ description: 'The ID of the room.' }),
    tmid: t.String({ description: 'The ID of the thread to run the command.' }),
    params: t.Optional(
      t.String({
        description: 'Parameters of the command if required. It is `undefined` by default.',
      }),
    ),
    triggerId: t.Optional(
      t.String({
        description:
          'The triggerId generated by the client that allows the command to interact with the UI',
      }),
    ),
    previewItem: t.Object(
      {
        id: t.String({ description: 'The ID of the selected preview item' }),
        type: t.String({ description: 'The type of the selected preview item' }),
        value: t.String({ description: 'The value of the selected preview item' }),
      },
      { description: 'The data of the preview item to be executed by the command' },
    ),
  }),
  postApiV1CommandsPreviewResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CommandsPreviewResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CommandsPreviewResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CommandsPreviewResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CommandsRunHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1CommandsRunBody: t.Object({
    command: t.String({ description: 'The name of the command to be executed.' }),
    roomId: t.String({ description: 'The ID of the room.' }),
    params: t.Optional(
      t.String({
        description: 'Parameters of the command if required. It is `undefined` by default',
      }),
    ),
    tmid: t.Optional(t.String({ description: 'The ID of the thread to run the command.' })),
    triggerId: t.Optional(
      t.String({
        description:
          'The triggerId generated by the client that allows the command to interact with the UI',
      }),
    ),
  }),
  postApiV1CommandsRunResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CommandsRunResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CommandsRunResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CommandsRunResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1MailerHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1MailerBody: t.Object({
    from: t.String({ description: 'A valid email address to send mails from.' }),
    subject: t.String({ description: 'The subject of the email.' }),
    body: t.Optional(
      t.String({
        description:
          "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
      }),
    ),
    dryrun: t.Optional(
      t.String({
        description:
          'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
      }),
    ),
  }),
  postApiV1MailerResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1MailerResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ function: t.Optional(t.String()) })),
  }),
  postApiV1MailerResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1MailerUnsubscribeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1MailerUnsubscribeBody: t.Object({
    _id: t.String({ description: 'The user id of the user that created the mailer' }),
    createdAt: t.String({ description: 'The time the mailer was created' }),
  }),
  postApiV1MailerUnsubscribeResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1MailerUnsubscribeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CalendarEventsListQuery: t.Object({ date: t.String({ example: '2025-01-01' }) }),
  getApiV1CalendarEventsListHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1CalendarEventsListResponse200: t.Object({
    data: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CalendarEventsListResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CalendarEventsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CalendarEventsInfoQuery: t.Object({
    id: t.String({ example: '6909b8ea4e7e8bcf6985b1a8' }),
  }),
  getApiV1CalendarEventsInfoHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1CalendarEventsInfoResponse200: t.Object({
    event: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        uid: t.Optional(t.String()),
        startTime: t.Optional(t.String()),
        endTime: t.Optional(t.String()),
        subject: t.Optional(t.String()),
        description: t.Optional(t.String()),
        meetingUrl: t.Optional(t.Union([t.String(), t.Null()])),
        reminderMinutesBeforeStart: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        reminderTime: t.Optional(t.String()),
        notificationSent: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        source: t.Optional(
          t.String({
            description:
              'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
          }),
        ),
        seriesMasterId: t.Optional(
          t.String({
            description:
              'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CalendarEventsInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CalendarEventsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsCreateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CalendarEventsCreateBody: t.Object({
    startTime: t.String({
      example: '2025-11-05T07:17:00.000Z',
      description: 'Enter the time at which the event starts.',
    }),
    endTime: t.Optional(
      t.String({
        example: '2025-11-05T07:18:00.000Z',
        description: 'Enter the time at which the event ends.',
      }),
    ),
    subject: t.String({ description: 'Enter a subject for the event.' }),
    description: t.String({ description: 'Enter a description for the event.' }),
    reminderMinutesBeforeStart: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description:
          'Enter the number of minutes before the event that the reminder should be sent.',
      }),
    ),
    busy: t.Optional(
      t.Boolean({ description: 'Enter whether or not you want to set your status as busy.' }),
    ),
    externalId: t.Optional(
      t.String({
        example: 'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
        description:
          'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
      }),
    ),
  }),
  postApiV1CalendarEventsCreateResponse200: t.Object({
    id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1CalendarEventsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsUpdateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CalendarEventsUpdateBody: t.Object({
    eventId: t.String({ description: 'Enter the event ID that you want to update.' }),
    startTime: t.String({ description: 'Enter the time at which the event starts.' }),
    endTime: t.Optional(t.String({ description: 'Enter the time at which the event ends.' })),
    subject: t.String({ description: 'Enter a subject for the event.' }),
    description: t.String({ description: 'Enter a description for the event.' }),
    reminderMinutesBeforeStart: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Enter the number of minutes before the event that the reminder should be sent.',
      }),
    ),
    busy: t.Optional(
      t.Boolean({ description: 'Enter whether or not you want to set your status as busy.' }),
    ),
  }),
  postApiV1CalendarEventsUpdateResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CalendarEventsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CalendarEventsDeleteBody: t.Object({
    eventId: t.String({
      example: '6909b8ea4e7e8bcf6985b1a8',
      description: 'Enter the event ID that you want to delete.',
    }),
  }),
  postApiV1CalendarEventsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CalendarEventsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsImportHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CalendarEventsImportBody: t.Object({
    externalId: t.String({
      description: 'Enter the event ID (eid) of the external calendar event.',
    }),
    startTime: t.String({ description: 'Enter the time at which the event begins.' }),
    endTime: t.Optional(t.String({ description: 'Enter the time at which the event ends.' })),
    subject: t.String({ description: 'Enter the event subject.' }),
    description: t.String({ description: 'Enter the event description.' }),
    reminderMinutesBeforeStart: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Enter the number of minutes before the event that the reminder must be sent.',
      }),
    ),
    busy: t.Optional(
      t.Boolean({ description: 'Enter whether or not you want to set your status as busy.' }),
    ),
  }),
  postApiV1CalendarEventsImportResponse200: t.Object({
    id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1CalendarEventsImportResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CalendarEventsImportResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeTestConnectionHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ExchangeTestConnectionResponse200: t.Object({
    provider: t.Optional(
      t.String({ description: 'The configured Exchange sync provider. Either `ews` or `graph`.' }),
    ),
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ExchangeTestConnectionResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeTestConnectionResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeTestConnectionResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeTestConnectionResponse500: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyCalendarHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ExchangeSyncMyCalendarResponse200: t.Object({
    upserted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    modified: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deleted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ExchangeSyncMyCalendarResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyCalendarResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyCalendarResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyCalendarResponse500: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyContactsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ExchangeSyncMyContactsResponse200: t.Object({
    folders: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    upserted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    modified: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deleted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pruned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ExchangeSyncMyContactsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyContactsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyContactsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ExchangeSyncMyContactsResponse500: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ContactsListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    text: t.Optional(t.String()),
    favorite: t.Optional(t.Boolean()),
  }),
  getApiV1ContactsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ContactsListResponse200: t.Object({
    items: t.Optional(t.Array(ContactSchema)),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    syncedTotal: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ContactsListResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ContactsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ContactsListResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ContactsInfoQuery: t.Object({
    contactId: t.String({ example: '690c2b2d4e7e8bcf6985b3d8' }),
  }),
  getApiV1ContactsInfoHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ContactsInfoResponse200: t.Object({
    contact: t.Optional(ContactSchema),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ContactsInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ContactsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ContactsInfoResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ContactsInfoResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsCreateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ContactsCreateBody: t.Object(
    {
      givenName: t.String({
        minLength: 1,
        description:
          "Enter the contact's given name. Required and must contain a non-whitespace character.",
      }),
      surname: t.Optional(t.String({ description: "Enter the contact's surname." })),
      companyName: t.Optional(t.String({ description: "Enter the contact's company name." })),
      emails: t.Optional(
        t.Array(
          t.Object(
            { address: t.String(), label: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
          { maxItems: 10, description: 'Up to 10 email addresses.' },
        ),
      ),
      phones: t.Optional(
        t.Array(
          t.Object(
            { raw: t.String(), label: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
          {
            maxItems: 10,
            description:
              'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  postApiV1ContactsCreateResponse200: t.Object({
    contact: t.Optional(ContactSchema),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ContactsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsCreateResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ContactsUpdateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ContactsUpdateBody: t.Object(
    {
      contactId: t.String({ description: 'Enter the contact ID to update.' }),
      givenName: t.String({ description: "Enter the contact's given name." }),
      surname: t.Optional(
        t.String({ description: "Enter the contact's surname. Omit the field to clear it." }),
      ),
      companyName: t.Optional(t.String({ description: "Enter the contact's company name." })),
      emails: t.Optional(
        t.Array(
          t.Object(
            { address: t.String(), label: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
          { maxItems: 10 },
        ),
      ),
      phones: t.Optional(
        t.Array(
          t.Object(
            { raw: t.String(), label: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
          { maxItems: 10 },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  postApiV1ContactsUpdateResponse200: t.Object({
    contact: t.Optional(ContactSchema),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ContactsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsUpdateResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ContactsUpdateResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ContactsDeleteBody: t.Object(
    {
      contactId: t.String({
        example: '690c2b2d4e7e8bcf6985b3d8',
        description: 'Enter the contact ID to delete.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1ContactsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ContactsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsDeleteResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ContactsDeleteResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsFavoriteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ContactsFavoriteBody: t.Object(
    {
      contactId: t.String({ description: 'Enter the contact ID.' }),
      favorite: t.Boolean({
        description: 'Enter `true` to favorite the contact, or `false` to remove the favorite.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1ContactsFavoriteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ContactsFavoriteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsFavoriteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ContactsFavoriteResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ContactsFavoriteResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiAppsPublicAppIdIncomingParams: t.Object({ 'app-id': t.String() }),
  postApiAppsPublicAppIdIncomingHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiAppsPublicAppIdIncomingBody: t.Object({
    action: t.String({ description: 'The action can either be `handover` or `close-chat`. ' }),
    sessionId: t.String({ description: 'The ID of the Rasa session.' }),
    actionData: t.Optional(
      t.Object({
        targetDepartment: t.Optional(t.String({ description: 'The targeted department.' })),
      }),
    ),
  }),
  postApiAppsPublicAppIdIncomingResponse200: t.Object({ msg: t.Optional(t.String()) }),
  postApiAppsPublicAppIdIncomingResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutBody: t.Object({
    roomId: t.String({ description: 'The room Id of the room to update the jitsi timeout.' }),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutResponse200: t.Object({
    jitsiTimeout: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiAppsPublicAppIdTemplateMessageParams: t.Object({ appId: t.String() }),
  postApiAppsPublicAppIdTemplateMessageBody: t.Object({
    phoneNumbers: t.Array(t.String(), {
      description:
        'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
    }),
    connectedWhatsAppNo: t.String({
      description:
        'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
    }),
    targetAgent: t.Optional(
      t.String({
        description:
          'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
      }),
    ),
    targetDepartment: t.Optional(
      t.String({
        description:
          'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
      }),
    ),
    template: t.Object(
      {
        namespace: t.Optional(t.String()),
        name: t.Optional(t.String()),
        language: t.Optional(
          t.Object({ code: t.Optional(t.String()), policy: t.Optional(t.String()) }),
        ),
        components: t.Optional(
          t.Array(
            t.Object({
              type: t.Optional(t.String()),
              parameters: t.Optional(
                t.Array(t.Object({ type: t.Optional(t.String()), text: t.Optional(t.String()) })),
              ),
            }),
          ),
        ),
      },
      {
        description:
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
      },
    ),
  }),
  postApiAppsPublicAppIdTemplateMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiAppsPublicAppIdTemplateMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiAppsPublicAppIdTemplateMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiAppsPublicAppIdTemplateMessageResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
