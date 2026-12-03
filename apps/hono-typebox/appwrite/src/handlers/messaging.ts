import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const messagingHandler = new Hono()
  .get(
    '/messaging/messages',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/email',
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({
          description:
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        subject: Type.String({ description: 'Email Subject.' }),
        content: Type.String({ description: 'Email Content.' }),
        topics: Type.Optional(Type.Array(Type.String(), { description: 'List of Topic IDs.' })),
        users: Type.Optional(Type.Array(Type.String(), { description: 'List of User IDs.' })),
        targets: Type.Optional(Type.Array(Type.String(), { description: 'List of Targets IDs.' })),
        cc: Type.Optional(
          Type.Array(Type.String(), { description: 'Array of target IDs to be added as CC.' }),
        ),
        bcc: Type.Optional(
          Type.Array(Type.String(), { description: 'Array of target IDs to be added as BCC.' }),
        ),
        attachments: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          }),
        ),
        draft: Type.Optional(Type.Boolean({ description: 'Is message a draft' })),
        html: Type.Optional(Type.Boolean({ description: 'Is content of type HTML' })),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/email/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        topics: Type.Optional(Type.Array(Type.String(), { description: 'List of Topic IDs.' })),
        users: Type.Optional(Type.Array(Type.String(), { description: 'List of User IDs.' })),
        targets: Type.Optional(Type.Array(Type.String(), { description: 'List of Targets IDs.' })),
        subject: Type.Optional(Type.String({ description: 'Email Subject.' })),
        content: Type.Optional(Type.String({ description: 'Email Content.' })),
        draft: Type.Optional(Type.Boolean({ description: 'Is message a draft' })),
        html: Type.Optional(Type.Boolean({ description: 'Is content of type HTML' })),
        cc: Type.Optional(
          Type.Array(Type.String(), { description: 'Array of target IDs to be added as CC.' }),
        ),
        bcc: Type.Optional(
          Type.Array(Type.String(), { description: 'Array of target IDs to be added as BCC.' }),
        ),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          }),
        ),
        attachments: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/push',
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({
          description:
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        title: Type.Optional(Type.String({ description: 'Title for push notification.' })),
        body: Type.Optional(Type.String({ description: 'Body for push notification.' })),
        topics: Type.Optional(Type.Array(Type.String(), { description: 'List of Topic IDs.' })),
        users: Type.Optional(Type.Array(Type.String(), { description: 'List of User IDs.' })),
        targets: Type.Optional(Type.Array(Type.String(), { description: 'List of Targets IDs.' })),
        data: Type.Optional(
          Type.Object({}, { description: 'Additional key-value pair data for push notification.' }),
        ),
        action: Type.Optional(Type.String({ description: 'Action for push notification.' })),
        image: Type.Optional(
          Type.String({
            description:
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          }),
        ),
        icon: Type.Optional(
          Type.String({
            description: 'Icon for push notification. Available only for Android and Web Platform.',
          }),
        ),
        sound: Type.Optional(
          Type.String({
            description:
              'Sound for push notification. Available only for Android and iOS Platform.',
          }),
        ),
        color: Type.Optional(
          Type.String({
            description: 'Color for push notification. Available only for Android Platform.',
          }),
        ),
        tag: Type.Optional(
          Type.String({
            description: 'Tag for push notification. Available only for Android Platform.',
          }),
        ),
        badge: Type.Optional(
          Type.Integer({
            description: 'Badge for push notification. Available only for iOS Platform.',
          }),
        ),
        draft: Type.Optional(Type.Boolean({ description: 'Is message a draft' })),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          }),
        ),
        contentAvailable: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          }),
        ),
        critical: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          }),
        ),
        priority: Type.Optional(
          Type.Union([Type.Literal('normal'), Type.Literal('high')], {
            description:
              'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/push/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        topics: Type.Optional(Type.Array(Type.String(), { description: 'List of Topic IDs.' })),
        users: Type.Optional(Type.Array(Type.String(), { description: 'List of User IDs.' })),
        targets: Type.Optional(Type.Array(Type.String(), { description: 'List of Targets IDs.' })),
        title: Type.Optional(Type.String({ description: 'Title for push notification.' })),
        body: Type.Optional(Type.String({ description: 'Body for push notification.' })),
        data: Type.Optional(
          Type.Object({}, { description: 'Additional Data for push notification.' }),
        ),
        action: Type.Optional(Type.String({ description: 'Action for push notification.' })),
        image: Type.Optional(
          Type.String({
            description:
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          }),
        ),
        icon: Type.Optional(
          Type.String({
            description:
              'Icon for push notification. Available only for Android and Web platforms.',
          }),
        ),
        sound: Type.Optional(
          Type.String({
            description:
              'Sound for push notification. Available only for Android and iOS platforms.',
          }),
        ),
        color: Type.Optional(
          Type.String({
            description: 'Color for push notification. Available only for Android platforms.',
          }),
        ),
        tag: Type.Optional(
          Type.String({
            description: 'Tag for push notification. Available only for Android platforms.',
          }),
        ),
        badge: Type.Optional(
          Type.Integer({
            description: 'Badge for push notification. Available only for iOS platforms.',
          }),
        ),
        draft: Type.Optional(Type.Boolean({ description: 'Is message a draft' })),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          }),
        ),
        contentAvailable: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          }),
        ),
        critical: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          }),
        ),
        priority: Type.Optional(
          Type.Union([Type.Literal('normal'), Type.Literal('high')], {
            description:
              'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/sms',
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({
          description:
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        content: Type.String({ description: 'SMS Content.' }),
        topics: Type.Optional(Type.Array(Type.String(), { description: 'List of Topic IDs.' })),
        users: Type.Optional(Type.Array(Type.String(), { description: 'List of User IDs.' })),
        targets: Type.Optional(Type.Array(Type.String(), { description: 'List of Targets IDs.' })),
        draft: Type.Optional(Type.Boolean({ description: 'Is message a draft' })),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/sms/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        topics: Type.Optional(Type.Array(Type.String(), { description: 'List of Topic IDs.' })),
        users: Type.Optional(Type.Array(Type.String(), { description: 'List of User IDs.' })),
        targets: Type.Optional(Type.Array(Type.String(), { description: 'List of Targets IDs.' })),
        content: Type.Optional(Type.String({ description: 'Email Content.' })),
        draft: Type.Optional(Type.Boolean({ description: 'Is message a draft' })),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/messages/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/logs',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/targets',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/apns',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        authKey: Type.Optional(Type.String({ description: 'APNS authentication key.' })),
        authKeyId: Type.Optional(Type.String({ description: 'APNS authentication key ID.' })),
        teamId: Type.Optional(Type.String({ description: 'APNS team ID.' })),
        bundleId: Type.Optional(Type.String({ description: 'APNS bundle ID.' })),
        sandbox: Type.Optional(Type.Boolean({ description: 'Use APNS sandbox environment.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/apns/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        authKey: Type.Optional(Type.String({ description: 'APNS authentication key.' })),
        authKeyId: Type.Optional(Type.String({ description: 'APNS authentication key ID.' })),
        teamId: Type.Optional(Type.String({ description: 'APNS team ID.' })),
        bundleId: Type.Optional(Type.String({ description: 'APNS bundle ID.' })),
        sandbox: Type.Optional(Type.Boolean({ description: 'Use APNS sandbox environment.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/fcm',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        serviceAccountJSON: Type.Optional(
          Type.Object({}, { description: 'FCM service account JSON.' }),
        ),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/fcm/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        serviceAccountJSON: Type.Optional(
          Type.Object({}, { description: 'FCM service account JSON.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/mailgun',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        apiKey: Type.Optional(Type.String({ description: 'Mailgun API Key.' })),
        domain: Type.Optional(Type.String({ description: 'Mailgun Domain.' })),
        isEuRegion: Type.Optional(Type.Boolean({ description: 'Set as EU region.' })),
        fromName: Type.Optional(Type.String({ description: 'Sender Name.' })),
        fromEmail: Type.Optional(Type.String({ description: 'Sender email address.' })),
        replyToName: Type.Optional(
          Type.String({
            description:
              'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
          }),
        ),
        replyToEmail: Type.Optional(
          Type.String({
            description:
              'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
          }),
        ),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/mailgun/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        apiKey: Type.Optional(Type.String({ description: 'Mailgun API Key.' })),
        domain: Type.Optional(Type.String({ description: 'Mailgun Domain.' })),
        isEuRegion: Type.Optional(Type.Boolean({ description: 'Set as EU region.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        fromName: Type.Optional(Type.String({ description: 'Sender Name.' })),
        fromEmail: Type.Optional(Type.String({ description: 'Sender email address.' })),
        replyToName: Type.Optional(
          Type.String({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          }),
        ),
        replyToEmail: Type.Optional(
          Type.String({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/msg91',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        templateId: Type.Optional(Type.String({ description: 'Msg91 template ID' })),
        senderId: Type.Optional(Type.String({ description: 'Msg91 sender ID.' })),
        authKey: Type.Optional(Type.String({ description: 'Msg91 auth key.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/msg91/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        templateId: Type.Optional(Type.String({ description: 'Msg91 template ID.' })),
        senderId: Type.Optional(Type.String({ description: 'Msg91 sender ID.' })),
        authKey: Type.Optional(Type.String({ description: 'Msg91 auth key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/sendgrid',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        apiKey: Type.Optional(Type.String({ description: 'Sendgrid API key.' })),
        fromName: Type.Optional(Type.String({ description: 'Sender Name.' })),
        fromEmail: Type.Optional(Type.String({ description: 'Sender email address.' })),
        replyToName: Type.Optional(
          Type.String({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          }),
        ),
        replyToEmail: Type.Optional(
          Type.String({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          }),
        ),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/sendgrid/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        apiKey: Type.Optional(Type.String({ description: 'Sendgrid API key.' })),
        fromName: Type.Optional(Type.String({ description: 'Sender Name.' })),
        fromEmail: Type.Optional(Type.String({ description: 'Sender email address.' })),
        replyToName: Type.Optional(
          Type.String({
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
          }),
        ),
        replyToEmail: Type.Optional(
          Type.String({
            description:
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/smtp',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        host: Type.String({
          description:
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        }),
        port: Type.Optional(Type.Integer({ description: 'The default SMTP server port.' })),
        username: Type.Optional(Type.String({ description: 'Authentication username.' })),
        password: Type.Optional(Type.String({ description: 'Authentication password.' })),
        encryption: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('ssl'), Type.Literal('tls')], {
            description: "Encryption type. Can be omitted, 'ssl', or 'tls'",
          }),
        ),
        autoTLS: Type.Optional(Type.Boolean({ description: 'Enable SMTP AutoTLS feature.' })),
        mailer: Type.Optional(
          Type.String({ description: 'The value to use for the X-Mailer header.' }),
        ),
        fromName: Type.Optional(Type.String({ description: 'Sender Name.' })),
        fromEmail: Type.Optional(Type.String({ description: 'Sender email address.' })),
        replyToName: Type.Optional(
          Type.String({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          }),
        ),
        replyToEmail: Type.Optional(
          Type.String({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          }),
        ),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/smtp/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        host: Type.Optional(
          Type.String({
            description:
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          }),
        ),
        port: Type.Optional(Type.Integer({ description: 'SMTP port.' })),
        username: Type.Optional(Type.String({ description: 'Authentication username.' })),
        password: Type.Optional(Type.String({ description: 'Authentication password.' })),
        encryption: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('ssl'), Type.Literal('tls')], {
            description: "Encryption type. Can be 'ssl' or 'tls'",
          }),
        ),
        autoTLS: Type.Optional(Type.Boolean({ description: 'Enable SMTP AutoTLS feature.' })),
        mailer: Type.Optional(
          Type.String({ description: 'The value to use for the X-Mailer header.' }),
        ),
        fromName: Type.Optional(Type.String({ description: 'Sender Name.' })),
        fromEmail: Type.Optional(Type.String({ description: 'Sender email address.' })),
        replyToName: Type.Optional(
          Type.String({
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
          }),
        ),
        replyToEmail: Type.Optional(
          Type.String({
            description:
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
          }),
        ),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/telesign',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        from: Type.Optional(
          Type.String({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        ),
        customerId: Type.Optional(Type.String({ description: 'Telesign customer ID.' })),
        apiKey: Type.Optional(Type.String({ description: 'Telesign API key.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/telesign/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        customerId: Type.Optional(Type.String({ description: 'Telesign customer ID.' })),
        apiKey: Type.Optional(Type.String({ description: 'Telesign API key.' })),
        from: Type.Optional(Type.String({ description: 'Sender number.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/textmagic',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        from: Type.Optional(
          Type.String({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        ),
        username: Type.Optional(Type.String({ description: 'Textmagic username.' })),
        apiKey: Type.Optional(Type.String({ description: 'Textmagic apiKey.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/textmagic/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        username: Type.Optional(Type.String({ description: 'Textmagic username.' })),
        apiKey: Type.Optional(Type.String({ description: 'Textmagic apiKey.' })),
        from: Type.Optional(Type.String({ description: 'Sender number.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/twilio',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        from: Type.Optional(
          Type.String({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        ),
        accountSid: Type.Optional(Type.String({ description: 'Twilio account secret ID.' })),
        authToken: Type.Optional(Type.String({ description: 'Twilio authentication token.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/twilio/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        accountSid: Type.Optional(Type.String({ description: 'Twilio account secret ID.' })),
        authToken: Type.Optional(Type.String({ description: 'Twilio authentication token.' })),
        from: Type.Optional(Type.String({ description: 'Sender number.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/vonage',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Provider name.' }),
        from: Type.Optional(
          Type.String({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        ),
        apiKey: Type.Optional(Type.String({ description: 'Vonage API key.' })),
        apiSecret: Type.Optional(Type.String({ description: 'Vonage API secret.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/vonage/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Provider name.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Set as enabled.' })),
        apiKey: Type.Optional(Type.String({ description: 'Vonage API key.' })),
        apiSecret: Type.Optional(Type.String({ description: 'Vonage API secret.' })),
        from: Type.Optional(Type.String({ description: 'Sender number.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/providers/:providerId',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId/logs',
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/subscribers/:subscriberId/logs',
    tbValidator('param', Type.Object({ subscriberId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics',
    tbValidator(
      'json',
      Type.Object({
        topicId: Type.String({
          description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.',
        }),
        name: Type.String({ description: 'Topic Name.' }),
        subscribe: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId',
    tbValidator('param', Type.Object({ topicId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId',
    tbValidator('param', Type.Object({ topicId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/topics/:topicId',
    tbValidator('param', Type.Object({ topicId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Topic Name.' })),
        subscribe: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/logs',
    tbValidator('param', Type.Object({ topicId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers',
    tbValidator('param', Type.Object({ topicId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics/:topicId/subscribers',
    tbValidator('param', Type.Object({ topicId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        subscriberId: Type.String({
          description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
        }),
        targetId: Type.String({
          description: 'Target ID. The target ID to link to the specified Topic ID.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    tbValidator('param', Type.Object({ topicId: Type.String(), subscriberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    tbValidator('param', Type.Object({ topicId: Type.String(), subscriberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
