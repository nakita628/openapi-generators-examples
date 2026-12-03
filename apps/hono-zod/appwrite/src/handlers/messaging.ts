import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const messagingHandler = new Hono()
  .get(
    '/messaging/messages',
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/email',
    sValidator(
      'json',
      z.object({
        messageId: z
          .string()
          .meta({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        subject: z.string().meta({ description: 'Email Subject.' }),
        content: z.string().meta({ description: 'Email Content.' }),
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        cc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as CC.' })
          .exactOptional(),
        bcc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as BCC.' })
          .exactOptional(),
        attachments: z
          .array(z.string())
          .meta({
            description:
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/email/:messageId',
    sValidator('param', z.object({ messageId: z.string() })),
    sValidator(
      'json',
      z.object({
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        subject: z.string().meta({ description: 'Email Subject.' }).exactOptional(),
        content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
        cc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as CC.' })
          .exactOptional(),
        bcc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as BCC.' })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
        attachments: z
          .array(z.string())
          .meta({
            description:
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/push',
    sValidator(
      'json',
      z.object({
        messageId: z
          .string()
          .meta({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
        body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        data: z
          .object({})
          .meta({ description: 'Additional key-value pair data for push notification.' })
          .exactOptional(),
        action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
        image: z
          .string()
          .meta({
            description:
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description: 'Icon for push notification. Available only for Android and Web Platform.',
          })
          .exactOptional(),
        sound: z
          .string()
          .meta({
            description:
              'Sound for push notification. Available only for Android and iOS Platform.',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description: 'Color for push notification. Available only for Android Platform.',
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag for push notification. Available only for Android Platform.' })
          .exactOptional(),
        badge: z
          .int()
          .meta({ description: 'Badge for push notification. Available only for iOS Platform.' })
          .exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
        contentAvailable: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          })
          .exactOptional(),
        critical: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          })
          .exactOptional(),
        priority: z
          .enum(['normal', 'high'])
          .meta({
            description:
              'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/push/:messageId',
    sValidator('param', z.object({ messageId: z.string() })),
    sValidator(
      'json',
      z.object({
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
        body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
        data: z
          .object({})
          .meta({ description: 'Additional Data for push notification.' })
          .exactOptional(),
        action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
        image: z
          .string()
          .meta({
            description:
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'Icon for push notification. Available only for Android and Web platforms.',
          })
          .exactOptional(),
        sound: z
          .string()
          .meta({
            description:
              'Sound for push notification. Available only for Android and iOS platforms.',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description: 'Color for push notification. Available only for Android platforms.',
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag for push notification. Available only for Android platforms.' })
          .exactOptional(),
        badge: z
          .int()
          .meta({ description: 'Badge for push notification. Available only for iOS platforms.' })
          .exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
        contentAvailable: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          })
          .exactOptional(),
        critical: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          })
          .exactOptional(),
        priority: z
          .enum(['normal', 'high'])
          .meta({
            description:
              'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/sms',
    sValidator(
      'json',
      z.object({
        messageId: z
          .string()
          .meta({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        content: z.string().meta({ description: 'SMS Content.' }),
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/sms/:messageId',
    sValidator('param', z.object({ messageId: z.string() })),
    sValidator(
      'json',
      z.object({
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId',
    sValidator('param', z.object({ messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/messages/:messageId',
    sValidator('param', z.object({ messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/logs',
    sValidator('param', z.object({ messageId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/targets',
    sValidator('param', z.object({ messageId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers',
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/apns',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
        authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
        teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
        bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
        sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/apns/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
        authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
        teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
        bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
        sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/fcm',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        serviceAccountJSON: z
          .object({})
          .meta({ description: 'FCM service account JSON.' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/fcm/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        serviceAccountJSON: z
          .object({})
          .meta({ description: 'FCM service account JSON.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/mailgun',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
        domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
        isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/mailgun/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
        domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
        isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/msg91',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        templateId: z.string().meta({ description: 'Msg91 template ID' }).exactOptional(),
        senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
        authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/msg91/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        templateId: z.string().meta({ description: 'Msg91 template ID.' }).exactOptional(),
        senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
        authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/sendgrid',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/sendgrid/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/smtp',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        host: z
          .string()
          .meta({
            description:
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          }),
        port: z.int().meta({ description: 'The default SMTP server port.' }).exactOptional(),
        username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
        password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
        encryption: z
          .enum(['none', 'ssl', 'tls'])
          .meta({ description: "Encryption type. Can be omitted, 'ssl', or 'tls'" })
          .exactOptional(),
        autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
        mailer: z
          .string()
          .meta({ description: 'The value to use for the X-Mailer header.' })
          .exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/smtp/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          })
          .exactOptional(),
        port: z.int().meta({ description: 'SMTP port.' }).exactOptional(),
        username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
        password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
        encryption: z
          .enum(['none', 'ssl', 'tls'])
          .meta({ description: "Encryption type. Can be 'ssl' or 'tls'" })
          .exactOptional(),
        autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
        mailer: z
          .string()
          .meta({ description: 'The value to use for the X-Mailer header.' })
          .exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/telesign',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/telesign/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/textmagic',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/textmagic/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/twilio',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
        authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/twilio/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
        authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/vonage',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
        apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/vonage/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
        apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/providers/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId/logs',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/subscribers/:subscriberId/logs',
    sValidator('param', z.object({ subscriberId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics',
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics',
    sValidator(
      'json',
      z.object({
        topicId: z
          .string()
          .meta({ description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.' }),
        name: z.string().meta({ description: 'Topic Name.' }),
        subscribe: z
          .array(z.string())
          .meta({
            description:
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId',
    sValidator('param', z.object({ topicId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId',
    sValidator('param', z.object({ topicId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/topics/:topicId',
    sValidator('param', z.object({ topicId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Topic Name.' }).exactOptional(),
        subscribe: z
          .array(z.string())
          .meta({
            description:
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/logs',
    sValidator('param', z.object({ topicId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers',
    sValidator('param', z.object({ topicId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics/:topicId/subscribers',
    sValidator('param', z.object({ topicId: z.string() })),
    sValidator(
      'json',
      z.object({
        subscriberId: z
          .string()
          .meta({
            description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
          }),
        targetId: z
          .string()
          .meta({ description: 'Target ID. The target ID to link to the specified Topic ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    sValidator('param', z.object({ topicId: z.string(), subscriberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    sValidator('param', z.object({ topicId: z.string(), subscriberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
