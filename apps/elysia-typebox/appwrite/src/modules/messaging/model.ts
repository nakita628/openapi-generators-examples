import { t, type UnwrapSchema } from 'elysia'

export const MessagingModel = {
  messagingListMessagesQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  messagingCreateEmailBody: t.Object({
    messageId: t.String({
      description:
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    subject: t.String({ description: 'Email Subject.' }),
    content: t.String({ description: 'Email Content.' }),
    topics: t.Optional(t.Array(t.String(), { description: 'List of Topic IDs.' })),
    users: t.Optional(t.Array(t.String(), { description: 'List of User IDs.' })),
    targets: t.Optional(t.Array(t.String(), { description: 'List of Targets IDs.' })),
    cc: t.Optional(t.Array(t.String(), { description: 'Array of target IDs to be added as CC.' })),
    bcc: t.Optional(
      t.Array(t.String(), { description: 'Array of target IDs to be added as BCC.' }),
    ),
    attachments: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
      }),
    ),
    draft: t.Optional(t.Boolean({ description: 'Is message a draft' })),
    html: t.Optional(t.Boolean({ description: 'Is content of type HTML' })),
    scheduledAt: t.Optional(
      t.String({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      }),
    ),
  }),
  messagingUpdateEmailParams: t.Object({ messageId: t.String() }),
  messagingUpdateEmailBody: t.Object({
    topics: t.Optional(t.Array(t.String(), { description: 'List of Topic IDs.' })),
    users: t.Optional(t.Array(t.String(), { description: 'List of User IDs.' })),
    targets: t.Optional(t.Array(t.String(), { description: 'List of Targets IDs.' })),
    subject: t.Optional(t.String({ description: 'Email Subject.' })),
    content: t.Optional(t.String({ description: 'Email Content.' })),
    draft: t.Optional(t.Boolean({ description: 'Is message a draft' })),
    html: t.Optional(t.Boolean({ description: 'Is content of type HTML' })),
    cc: t.Optional(t.Array(t.String(), { description: 'Array of target IDs to be added as CC.' })),
    bcc: t.Optional(
      t.Array(t.String(), { description: 'Array of target IDs to be added as BCC.' }),
    ),
    scheduledAt: t.Optional(
      t.String({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      }),
    ),
    attachments: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
      }),
    ),
  }),
  messagingCreatePushBody: t.Object({
    messageId: t.String({
      description:
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    title: t.Optional(t.String({ description: 'Title for push notification.' })),
    body: t.Optional(t.String({ description: 'Body for push notification.' })),
    topics: t.Optional(t.Array(t.String(), { description: 'List of Topic IDs.' })),
    users: t.Optional(t.Array(t.String(), { description: 'List of User IDs.' })),
    targets: t.Optional(t.Array(t.String(), { description: 'List of Targets IDs.' })),
    data: t.Optional(
      t.Object({}, { description: 'Additional key-value pair data for push notification.' }),
    ),
    action: t.Optional(t.String({ description: 'Action for push notification.' })),
    image: t.Optional(
      t.String({
        description:
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      }),
    ),
    icon: t.Optional(
      t.String({
        description: 'Icon for push notification. Available only for Android and Web Platform.',
      }),
    ),
    sound: t.Optional(
      t.String({
        description: 'Sound for push notification. Available only for Android and iOS Platform.',
      }),
    ),
    color: t.Optional(
      t.String({
        description: 'Color for push notification. Available only for Android Platform.',
      }),
    ),
    tag: t.Optional(
      t.String({ description: 'Tag for push notification. Available only for Android Platform.' }),
    ),
    badge: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Badge for push notification. Available only for iOS Platform.',
      }),
    ),
    draft: t.Optional(t.Boolean({ description: 'Is message a draft' })),
    scheduledAt: t.Optional(
      t.String({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      }),
    ),
    contentAvailable: t.Optional(
      t.Boolean({
        description:
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      }),
    ),
    critical: t.Optional(
      t.Boolean({
        description:
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      }),
    ),
    priority: t.Optional(
      t.UnionEnum(['normal', 'high'], {
        description:
          'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
        default: undefined,
      }),
    ),
  }),
  messagingUpdatePushParams: t.Object({ messageId: t.String() }),
  messagingUpdatePushBody: t.Object({
    topics: t.Optional(t.Array(t.String(), { description: 'List of Topic IDs.' })),
    users: t.Optional(t.Array(t.String(), { description: 'List of User IDs.' })),
    targets: t.Optional(t.Array(t.String(), { description: 'List of Targets IDs.' })),
    title: t.Optional(t.String({ description: 'Title for push notification.' })),
    body: t.Optional(t.String({ description: 'Body for push notification.' })),
    data: t.Optional(t.Object({}, { description: 'Additional Data for push notification.' })),
    action: t.Optional(t.String({ description: 'Action for push notification.' })),
    image: t.Optional(
      t.String({
        description:
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      }),
    ),
    icon: t.Optional(
      t.String({
        description: 'Icon for push notification. Available only for Android and Web platforms.',
      }),
    ),
    sound: t.Optional(
      t.String({
        description: 'Sound for push notification. Available only for Android and iOS platforms.',
      }),
    ),
    color: t.Optional(
      t.String({
        description: 'Color for push notification. Available only for Android platforms.',
      }),
    ),
    tag: t.Optional(
      t.String({ description: 'Tag for push notification. Available only for Android platforms.' }),
    ),
    badge: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Badge for push notification. Available only for iOS platforms.',
      }),
    ),
    draft: t.Optional(t.Boolean({ description: 'Is message a draft' })),
    scheduledAt: t.Optional(
      t.String({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      }),
    ),
    contentAvailable: t.Optional(
      t.Boolean({
        description:
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      }),
    ),
    critical: t.Optional(
      t.Boolean({
        description:
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      }),
    ),
    priority: t.Optional(
      t.UnionEnum(['normal', 'high'], {
        description:
          'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
        default: undefined,
      }),
    ),
  }),
  messagingCreateSmsBody: t.Object({
    messageId: t.String({
      description:
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    content: t.String({ description: 'SMS Content.' }),
    topics: t.Optional(t.Array(t.String(), { description: 'List of Topic IDs.' })),
    users: t.Optional(t.Array(t.String(), { description: 'List of User IDs.' })),
    targets: t.Optional(t.Array(t.String(), { description: 'List of Targets IDs.' })),
    draft: t.Optional(t.Boolean({ description: 'Is message a draft' })),
    scheduledAt: t.Optional(
      t.String({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      }),
    ),
  }),
  messagingUpdateSmsParams: t.Object({ messageId: t.String() }),
  messagingUpdateSmsBody: t.Object({
    topics: t.Optional(t.Array(t.String(), { description: 'List of Topic IDs.' })),
    users: t.Optional(t.Array(t.String(), { description: 'List of User IDs.' })),
    targets: t.Optional(t.Array(t.String(), { description: 'List of Targets IDs.' })),
    content: t.Optional(t.String({ description: 'Email Content.' })),
    draft: t.Optional(t.Boolean({ description: 'Is message a draft' })),
    scheduledAt: t.Optional(
      t.String({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      }),
    ),
  }),
  messagingGetMessageParams: t.Object({ messageId: t.String() }),
  messagingDeleteParams: t.Object({ messageId: t.String() }),
  messagingListMessageLogsParams: t.Object({ messageId: t.String() }),
  messagingListMessageLogsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  messagingListTargetsParams: t.Object({ messageId: t.String() }),
  messagingListTargetsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  messagingListProvidersQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  messagingCreateApnsProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    authKey: t.Optional(t.String({ description: 'APNS authentication key.' })),
    authKeyId: t.Optional(t.String({ description: 'APNS authentication key ID.' })),
    teamId: t.Optional(t.String({ description: 'APNS team ID.' })),
    bundleId: t.Optional(t.String({ description: 'APNS bundle ID.' })),
    sandbox: t.Optional(t.Boolean({ description: 'Use APNS sandbox environment.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateApnsProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateApnsProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    authKey: t.Optional(t.String({ description: 'APNS authentication key.' })),
    authKeyId: t.Optional(t.String({ description: 'APNS authentication key ID.' })),
    teamId: t.Optional(t.String({ description: 'APNS team ID.' })),
    bundleId: t.Optional(t.String({ description: 'APNS bundle ID.' })),
    sandbox: t.Optional(t.Boolean({ description: 'Use APNS sandbox environment.' })),
  }),
  messagingCreateFcmProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    serviceAccountJSON: t.Optional(t.Object({}, { description: 'FCM service account JSON.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateFcmProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateFcmProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    serviceAccountJSON: t.Optional(t.Object({}, { description: 'FCM service account JSON.' })),
  }),
  messagingCreateMailgunProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    apiKey: t.Optional(t.String({ description: 'Mailgun API Key.' })),
    domain: t.Optional(t.String({ description: 'Mailgun Domain.' })),
    isEuRegion: t.Optional(t.Boolean({ description: 'Set as EU region.' })),
    fromName: t.Optional(t.String({ description: 'Sender Name.' })),
    fromEmail: t.Optional(t.String({ description: 'Sender email address.' })),
    replyToName: t.Optional(
      t.String({
        description:
          'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
      }),
    ),
    replyToEmail: t.Optional(
      t.String({
        description:
          'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateMailgunProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateMailgunProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    apiKey: t.Optional(t.String({ description: 'Mailgun API Key.' })),
    domain: t.Optional(t.String({ description: 'Mailgun Domain.' })),
    isEuRegion: t.Optional(t.Boolean({ description: 'Set as EU region.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    fromName: t.Optional(t.String({ description: 'Sender Name.' })),
    fromEmail: t.Optional(t.String({ description: 'Sender email address.' })),
    replyToName: t.Optional(
      t.String({
        description: 'Name set in the reply to field for the mail. Default value is sender name.',
      }),
    ),
    replyToEmail: t.Optional(
      t.String({
        description: 'Email set in the reply to field for the mail. Default value is sender email.',
      }),
    ),
  }),
  messagingCreateMsg91ProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    templateId: t.Optional(t.String({ description: 'Msg91 template ID' })),
    senderId: t.Optional(t.String({ description: 'Msg91 sender ID.' })),
    authKey: t.Optional(t.String({ description: 'Msg91 auth key.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateMsg91ProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateMsg91ProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    templateId: t.Optional(t.String({ description: 'Msg91 template ID.' })),
    senderId: t.Optional(t.String({ description: 'Msg91 sender ID.' })),
    authKey: t.Optional(t.String({ description: 'Msg91 auth key.' })),
  }),
  messagingCreateSendgridProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    apiKey: t.Optional(t.String({ description: 'Sendgrid API key.' })),
    fromName: t.Optional(t.String({ description: 'Sender Name.' })),
    fromEmail: t.Optional(t.String({ description: 'Sender email address.' })),
    replyToName: t.Optional(
      t.String({
        description: 'Name set in the reply to field for the mail. Default value is sender name.',
      }),
    ),
    replyToEmail: t.Optional(
      t.String({
        description: 'Email set in the reply to field for the mail. Default value is sender email.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateSendgridProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateSendgridProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    apiKey: t.Optional(t.String({ description: 'Sendgrid API key.' })),
    fromName: t.Optional(t.String({ description: 'Sender Name.' })),
    fromEmail: t.Optional(t.String({ description: 'Sender email address.' })),
    replyToName: t.Optional(
      t.String({
        description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
      }),
    ),
    replyToEmail: t.Optional(
      t.String({
        description: 'Email set in the Reply To field for the mail. Default value is Sender Email.',
      }),
    ),
  }),
  messagingCreateSmtpProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    host: t.String({
      description:
        'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
    }),
    port: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The default SMTP server port.' }),
    ),
    username: t.Optional(t.String({ description: 'Authentication username.' })),
    password: t.Optional(t.String({ description: 'Authentication password.' })),
    encryption: t.Optional(
      t.UnionEnum(['none', 'ssl', 'tls'], {
        description: "Encryption type. Can be omitted, 'ssl', or 'tls'",
        default: undefined,
      }),
    ),
    autoTLS: t.Optional(t.Boolean({ description: 'Enable SMTP AutoTLS feature.' })),
    mailer: t.Optional(t.String({ description: 'The value to use for the X-Mailer header.' })),
    fromName: t.Optional(t.String({ description: 'Sender Name.' })),
    fromEmail: t.Optional(t.String({ description: 'Sender email address.' })),
    replyToName: t.Optional(
      t.String({
        description: 'Name set in the reply to field for the mail. Default value is sender name.',
      }),
    ),
    replyToEmail: t.Optional(
      t.String({
        description: 'Email set in the reply to field for the mail. Default value is sender email.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateSmtpProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateSmtpProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    host: t.Optional(
      t.String({
        description:
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      }),
    ),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SMTP port.' })),
    username: t.Optional(t.String({ description: 'Authentication username.' })),
    password: t.Optional(t.String({ description: 'Authentication password.' })),
    encryption: t.Optional(
      t.UnionEnum(['none', 'ssl', 'tls'], {
        description: "Encryption type. Can be 'ssl' or 'tls'",
        default: undefined,
      }),
    ),
    autoTLS: t.Optional(t.Boolean({ description: 'Enable SMTP AutoTLS feature.' })),
    mailer: t.Optional(t.String({ description: 'The value to use for the X-Mailer header.' })),
    fromName: t.Optional(t.String({ description: 'Sender Name.' })),
    fromEmail: t.Optional(t.String({ description: 'Sender email address.' })),
    replyToName: t.Optional(
      t.String({
        description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
      }),
    ),
    replyToEmail: t.Optional(
      t.String({
        description: 'Email set in the Reply To field for the mail. Default value is Sender Email.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingCreateTelesignProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    from: t.Optional(
      t.String({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    ),
    customerId: t.Optional(t.String({ description: 'Telesign customer ID.' })),
    apiKey: t.Optional(t.String({ description: 'Telesign API key.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateTelesignProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateTelesignProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    customerId: t.Optional(t.String({ description: 'Telesign customer ID.' })),
    apiKey: t.Optional(t.String({ description: 'Telesign API key.' })),
    from: t.Optional(t.String({ description: 'Sender number.' })),
  }),
  messagingCreateTextmagicProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    from: t.Optional(
      t.String({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    ),
    username: t.Optional(t.String({ description: 'Textmagic username.' })),
    apiKey: t.Optional(t.String({ description: 'Textmagic apiKey.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateTextmagicProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateTextmagicProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    username: t.Optional(t.String({ description: 'Textmagic username.' })),
    apiKey: t.Optional(t.String({ description: 'Textmagic apiKey.' })),
    from: t.Optional(t.String({ description: 'Sender number.' })),
  }),
  messagingCreateTwilioProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    from: t.Optional(
      t.String({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    ),
    accountSid: t.Optional(t.String({ description: 'Twilio account secret ID.' })),
    authToken: t.Optional(t.String({ description: 'Twilio authentication token.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateTwilioProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateTwilioProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    accountSid: t.Optional(t.String({ description: 'Twilio account secret ID.' })),
    authToken: t.Optional(t.String({ description: 'Twilio authentication token.' })),
    from: t.Optional(t.String({ description: 'Sender number.' })),
  }),
  messagingCreateVonageProviderBody: t.Object({
    providerId: t.String({
      description:
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Provider name.' }),
    from: t.Optional(
      t.String({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    ),
    apiKey: t.Optional(t.String({ description: 'Vonage API key.' })),
    apiSecret: t.Optional(t.String({ description: 'Vonage API secret.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
  }),
  messagingUpdateVonageProviderParams: t.Object({ providerId: t.String() }),
  messagingUpdateVonageProviderBody: t.Object({
    name: t.Optional(t.String({ description: 'Provider name.' })),
    enabled: t.Optional(t.Boolean({ description: 'Set as enabled.' })),
    apiKey: t.Optional(t.String({ description: 'Vonage API key.' })),
    apiSecret: t.Optional(t.String({ description: 'Vonage API secret.' })),
    from: t.Optional(t.String({ description: 'Sender number.' })),
  }),
  messagingGetProviderParams: t.Object({ providerId: t.String() }),
  messagingDeleteProviderParams: t.Object({ providerId: t.String() }),
  messagingListProviderLogsParams: t.Object({ providerId: t.String() }),
  messagingListProviderLogsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  messagingListSubscriberLogsParams: t.Object({ subscriberId: t.String() }),
  messagingListSubscriberLogsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  messagingListTopicsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  messagingCreateTopicBody: t.Object({
    topicId: t.String({ description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.' }),
    name: t.String({ description: 'Topic Name.' }),
    subscribe: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      }),
    ),
  }),
  messagingGetTopicParams: t.Object({ topicId: t.String() }),
  messagingDeleteTopicParams: t.Object({ topicId: t.String() }),
  messagingUpdateTopicParams: t.Object({ topicId: t.String() }),
  messagingUpdateTopicBody: t.Object({
    name: t.Optional(t.String({ description: 'Topic Name.' })),
    subscribe: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      }),
    ),
  }),
  messagingListTopicLogsParams: t.Object({ topicId: t.String() }),
  messagingListTopicLogsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  messagingListSubscribersParams: t.Object({ topicId: t.String() }),
  messagingListSubscribersQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  messagingCreateSubscriberParams: t.Object({ topicId: t.String() }),
  messagingCreateSubscriberBody: t.Object({
    subscriberId: t.String({
      description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
    }),
    targetId: t.String({
      description: 'Target ID. The target ID to link to the specified Topic ID.',
    }),
  }),
  messagingGetSubscriberParams: t.Object({ topicId: t.String(), subscriberId: t.String() }),
  messagingDeleteSubscriberParams: t.Object({ topicId: t.String(), subscriberId: t.String() }),
} as const

export type MessagingModel = {
  [k in keyof typeof MessagingModel]: UnwrapSchema<(typeof MessagingModel)[k]>
}
