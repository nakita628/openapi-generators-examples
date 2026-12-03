import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const messagingHandler = new Hono()
  .get(
    '/messaging/messages',
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/email',
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        subject: v.pipe(v.string(), v.description('Email Subject.')),
        content: v.pipe(v.string(), v.description('Email Content.')),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        cc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
        ),
        bcc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        html: v.optional(v.pipe(v.boolean(), v.description('Is content of type HTML'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/email/:messageId',
    sValidator('param', v.object({ messageId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
          users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
          targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
          subject: v.pipe(v.string(), v.description('Email Subject.')),
          content: v.pipe(v.string(), v.description('Email Content.')),
          draft: v.pipe(v.boolean(), v.description('Is message a draft')),
          html: v.pipe(v.boolean(), v.description('Is content of type HTML')),
          cc: v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
          bcc: v.pipe(
            v.array(v.string()),
            v.description('Array of target IDs to be added as BCC.'),
          ),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
          attachments: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/push',
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title for push notification.'))),
        body: v.optional(v.pipe(v.string(), v.description('Body for push notification.'))),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional key-value pair data for push notification.'),
          ),
        ),
        action: v.optional(v.pipe(v.string(), v.description('Action for push notification.'))),
        image: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Icon for push notification. Available only for Android and Web Platform.',
            ),
          ),
        ),
        sound: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sound for push notification. Available only for Android and iOS Platform.',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Color for push notification. Available only for Android Platform.'),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Tag for push notification. Available only for Android Platform.'),
          ),
        ),
        badge: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Badge for push notification. Available only for iOS Platform.'),
          ),
        ),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
        contentAvailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            ),
          ),
        ),
        critical: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['normal', 'high']),
            v.description(
              'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/push/:messageId',
    sValidator('param', v.object({ messageId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
          users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
          targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
          title: v.pipe(v.string(), v.description('Title for push notification.')),
          body: v.pipe(v.string(), v.description('Body for push notification.')),
          data: v.pipe(v.object({}), v.description('Additional Data for push notification.')),
          action: v.pipe(v.string(), v.description('Action for push notification.')),
          image: v.pipe(
            v.string(),
            v.description(
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
          icon: v.pipe(
            v.string(),
            v.description(
              'Icon for push notification. Available only for Android and Web platforms.',
            ),
          ),
          sound: v.pipe(
            v.string(),
            v.description(
              'Sound for push notification. Available only for Android and iOS platforms.',
            ),
          ),
          color: v.pipe(
            v.string(),
            v.description('Color for push notification. Available only for Android platforms.'),
          ),
          tag: v.pipe(
            v.string(),
            v.description('Tag for push notification. Available only for Android platforms.'),
          ),
          badge: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Badge for push notification. Available only for iOS platforms.'),
          ),
          draft: v.pipe(v.boolean(), v.description('Is message a draft')),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
          contentAvailable: v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            ),
          ),
          critical: v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            ),
          ),
          priority: v.pipe(
            v.picklist(['normal', 'high']),
            v.description(
              'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/sms',
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        content: v.pipe(v.string(), v.description('SMS Content.')),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/sms/:messageId',
    sValidator('param', v.object({ messageId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
          users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
          targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
          content: v.pipe(v.string(), v.description('Email Content.')),
          draft: v.pipe(v.boolean(), v.description('Is message a draft')),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId',
    sValidator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/messages/:messageId',
    sValidator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/logs',
    sValidator('param', v.object({ messageId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/targets',
    sValidator('param', v.object({ messageId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers',
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/apns',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        authKey: v.optional(v.pipe(v.string(), v.description('APNS authentication key.'))),
        authKeyId: v.optional(v.pipe(v.string(), v.description('APNS authentication key ID.'))),
        teamId: v.optional(v.pipe(v.string(), v.description('APNS team ID.'))),
        bundleId: v.optional(v.pipe(v.string(), v.description('APNS bundle ID.'))),
        sandbox: v.optional(v.pipe(v.boolean(), v.description('Use APNS sandbox environment.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/apns/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          authKey: v.pipe(v.string(), v.description('APNS authentication key.')),
          authKeyId: v.pipe(v.string(), v.description('APNS authentication key ID.')),
          teamId: v.pipe(v.string(), v.description('APNS team ID.')),
          bundleId: v.pipe(v.string(), v.description('APNS bundle ID.')),
          sandbox: v.pipe(v.boolean(), v.description('Use APNS sandbox environment.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/fcm',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        serviceAccountJSON: v.optional(
          v.pipe(v.object({}), v.description('FCM service account JSON.')),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/fcm/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          serviceAccountJSON: v.pipe(v.object({}), v.description('FCM service account JSON.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/mailgun',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        apiKey: v.optional(v.pipe(v.string(), v.description('Mailgun API Key.'))),
        domain: v.optional(v.pipe(v.string(), v.description('Mailgun Domain.'))),
        isEuRegion: v.optional(v.pipe(v.boolean(), v.description('Set as EU region.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/mailgun/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          apiKey: v.pipe(v.string(), v.description('Mailgun API Key.')),
          domain: v.pipe(v.string(), v.description('Mailgun Domain.')),
          isEuRegion: v.pipe(v.boolean(), v.description('Set as EU region.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          fromName: v.pipe(v.string(), v.description('Sender Name.')),
          fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
          replyToName: v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
          replyToEmail: v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/msg91',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        templateId: v.optional(v.pipe(v.string(), v.description('Msg91 template ID'))),
        senderId: v.optional(v.pipe(v.string(), v.description('Msg91 sender ID.'))),
        authKey: v.optional(v.pipe(v.string(), v.description('Msg91 auth key.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/msg91/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          templateId: v.pipe(v.string(), v.description('Msg91 template ID.')),
          senderId: v.pipe(v.string(), v.description('Msg91 sender ID.')),
          authKey: v.pipe(v.string(), v.description('Msg91 auth key.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/sendgrid',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        apiKey: v.optional(v.pipe(v.string(), v.description('Sendgrid API key.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/sendgrid/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          apiKey: v.pipe(v.string(), v.description('Sendgrid API key.')),
          fromName: v.pipe(v.string(), v.description('Sender Name.')),
          fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
          replyToName: v.pipe(
            v.string(),
            v.description(
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
            ),
          ),
          replyToEmail: v.pipe(
            v.string(),
            v.description(
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/smtp',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        host: v.pipe(
          v.string(),
          v.description(
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          ),
        ),
        port: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The default SMTP server port.')),
        ),
        username: v.optional(v.pipe(v.string(), v.description('Authentication username.'))),
        password: v.optional(v.pipe(v.string(), v.description('Authentication password.'))),
        encryption: v.optional(
          v.pipe(
            v.picklist(['none', 'ssl', 'tls']),
            v.description("Encryption type. Can be omitted, 'ssl', or 'tls'"),
          ),
        ),
        autoTLS: v.optional(v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.'))),
        mailer: v.optional(
          v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
        ),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/smtp/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          host: v.pipe(
            v.string(),
            v.description(
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
            ),
          ),
          port: v.pipe(v.pipe(v.number(), v.integer()), v.description('SMTP port.')),
          username: v.pipe(v.string(), v.description('Authentication username.')),
          password: v.pipe(v.string(), v.description('Authentication password.')),
          encryption: v.pipe(
            v.picklist(['none', 'ssl', 'tls']),
            v.description("Encryption type. Can be 'ssl' or 'tls'"),
          ),
          autoTLS: v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.')),
          mailer: v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
          fromName: v.pipe(v.string(), v.description('Sender Name.')),
          fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
          replyToName: v.pipe(
            v.string(),
            v.description(
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
            ),
          ),
          replyToEmail: v.pipe(
            v.string(),
            v.description(
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
            ),
          ),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/telesign',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        customerId: v.optional(v.pipe(v.string(), v.description('Telesign customer ID.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Telesign API key.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/telesign/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          customerId: v.pipe(v.string(), v.description('Telesign customer ID.')),
          apiKey: v.pipe(v.string(), v.description('Telesign API key.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/textmagic',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        username: v.optional(v.pipe(v.string(), v.description('Textmagic username.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Textmagic apiKey.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/textmagic/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          username: v.pipe(v.string(), v.description('Textmagic username.')),
          apiKey: v.pipe(v.string(), v.description('Textmagic apiKey.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/twilio',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        accountSid: v.optional(v.pipe(v.string(), v.description('Twilio account secret ID.'))),
        authToken: v.optional(v.pipe(v.string(), v.description('Twilio authentication token.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/twilio/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          accountSid: v.pipe(v.string(), v.description('Twilio account secret ID.')),
          authToken: v.pipe(v.string(), v.description('Twilio authentication token.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/vonage',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        apiKey: v.optional(v.pipe(v.string(), v.description('Vonage API key.'))),
        apiSecret: v.optional(v.pipe(v.string(), v.description('Vonage API secret.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/vonage/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          apiKey: v.pipe(v.string(), v.description('Vonage API key.')),
          apiSecret: v.pipe(v.string(), v.description('Vonage API secret.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/providers/:providerId',
    sValidator('param', v.object({ providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId/logs',
    sValidator('param', v.object({ providerId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/subscribers/:subscriberId/logs',
    sValidator('param', v.object({ subscriberId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics',
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics',
    sValidator(
      'json',
      v.object({
        topicId: v.pipe(
          v.string(),
          v.description('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
        ),
        name: v.pipe(v.string(), v.description('Topic Name.')),
        subscribe: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId',
    sValidator('param', v.object({ topicId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId',
    sValidator('param', v.object({ topicId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/topics/:topicId',
    sValidator('param', v.object({ topicId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Topic Name.')),
          subscribe: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/logs',
    sValidator('param', v.object({ topicId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers',
    sValidator('param', v.object({ topicId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics/:topicId/subscribers',
    sValidator('param', v.object({ topicId: v.string() })),
    sValidator(
      'json',
      v.object({
        subscriberId: v.pipe(
          v.string(),
          v.description('Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.'),
        ),
        targetId: v.pipe(
          v.string(),
          v.description('Target ID. The target ID to link to the specified Topic ID.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    sValidator('param', v.object({ topicId: v.string(), subscriberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    sValidator('param', v.object({ topicId: v.string(), subscriberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
