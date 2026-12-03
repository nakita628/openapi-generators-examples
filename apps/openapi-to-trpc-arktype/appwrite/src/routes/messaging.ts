import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LogListSchema,
  MessageListSchema,
  MessageSchema,
  ProviderListSchema,
  ProviderSchema,
  SubscriberListSchema,
  SubscriberSchema,
  TargetListSchema,
  TopicListSchema,
  TopicSchema,
} from '../components'

const t = initTRPC.create()

export const messagingRouter = t.router({
  getMessagingMessages: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(MessageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingMessagesEmail: t.procedure
    .input(
      type({
        messageId: type('string').describe(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        subject: type('string').describe('Email Subject.'),
        content: type('string').describe('Email Content.'),
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
        'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
        'attachments?': type('string[]').describe(
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
        'draft?': type('boolean').describe('Is message a draft'),
        'html?': type('boolean').describe('Is content of type HTML'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingMessagesEmailMessageId: t.procedure
    .input(
      type({
        messageId: 'string',
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'subject?': type('string').describe('Email Subject.'),
        'content?': type('string').describe('Email Content.'),
        'draft?': type('boolean').describe('Is message a draft'),
        'html?': type('boolean').describe('Is content of type HTML'),
        'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
        'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
        'attachments?': type('string[]').describe(
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingMessagesPush: t.procedure
    .input(
      type({
        messageId: type('string').describe(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        'title?': type('string').describe('Title for push notification.'),
        'body?': type('string').describe('Body for push notification.'),
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'data?': type({}).describe('Additional key-value pair data for push notification.'),
        'action?': type('string').describe('Action for push notification.'),
        'image?': type('string').describe(
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
        'icon?': type('string').describe(
          'Icon for push notification. Available only for Android and Web Platform.',
        ),
        'sound?': type('string').describe(
          'Sound for push notification. Available only for Android and iOS Platform.',
        ),
        'color?': type('string').describe(
          'Color for push notification. Available only for Android Platform.',
        ),
        'tag?': type('string').describe(
          'Tag for push notification. Available only for Android Platform.',
        ),
        'badge?': type('number.integer').describe(
          'Badge for push notification. Available only for iOS Platform.',
        ),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
        'contentAvailable?': type('boolean').describe(
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        ),
        'critical?': type('boolean').describe(
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        ),
        'priority?': type("'normal' | 'high'").describe(
          'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingMessagesPushMessageId: t.procedure
    .input(
      type({
        messageId: 'string',
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'title?': type('string').describe('Title for push notification.'),
        'body?': type('string').describe('Body for push notification.'),
        'data?': type({}).describe('Additional Data for push notification.'),
        'action?': type('string').describe('Action for push notification.'),
        'image?': type('string').describe(
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
        'icon?': type('string').describe(
          'Icon for push notification. Available only for Android and Web platforms.',
        ),
        'sound?': type('string').describe(
          'Sound for push notification. Available only for Android and iOS platforms.',
        ),
        'color?': type('string').describe(
          'Color for push notification. Available only for Android platforms.',
        ),
        'tag?': type('string').describe(
          'Tag for push notification. Available only for Android platforms.',
        ),
        'badge?': type('number.integer').describe(
          'Badge for push notification. Available only for iOS platforms.',
        ),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
        'contentAvailable?': type('boolean').describe(
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        ),
        'critical?': type('boolean').describe(
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        ),
        'priority?': type("'normal' | 'high'").describe(
          'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingMessagesSms: t.procedure
    .input(
      type({
        messageId: type('string').describe(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        content: type('string').describe('SMS Content.'),
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingMessagesSmsMessageId: t.procedure
    .input(
      type({
        messageId: 'string',
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'content?': type('string').describe('Email Content.'),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingMessagesMessageId: t.procedure
    .input(type({ messageId: 'string' }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingMessagesMessageId: t.procedure
    .input(type({ messageId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingMessagesMessageIdLogs: t.procedure
    .input(type({ messageId: 'string', 'queries?': 'string[]' }))
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingMessagesMessageIdTargets: t.procedure
    .input(type({ messageId: 'string', 'queries?': 'string[]' }))
    .output(TargetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProviders: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(ProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersApns: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'authKey?': type('string').describe('APNS authentication key.'),
        'authKeyId?': type('string').describe('APNS authentication key ID.'),
        'teamId?': type('string').describe('APNS team ID.'),
        'bundleId?': type('string').describe('APNS bundle ID.'),
        'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersApnsProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'authKey?': type('string').describe('APNS authentication key.'),
        'authKeyId?': type('string').describe('APNS authentication key ID.'),
        'teamId?': type('string').describe('APNS team ID.'),
        'bundleId?': type('string').describe('APNS bundle ID.'),
        'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersFcm: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersFcmProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersMailgun: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'apiKey?': type('string').describe('Mailgun API Key.'),
        'domain?': type('string').describe('Mailgun Domain.'),
        'isEuRegion?': type('boolean').describe('Set as EU region.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersMailgunProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'apiKey?': type('string').describe('Mailgun API Key.'),
        'domain?': type('string').describe('Mailgun Domain.'),
        'isEuRegion?': type('boolean').describe('Set as EU region.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersMsg91: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'templateId?': type('string').describe('Msg91 template ID'),
        'senderId?': type('string').describe('Msg91 sender ID.'),
        'authKey?': type('string').describe('Msg91 auth key.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersMsg91ProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'templateId?': type('string').describe('Msg91 template ID.'),
        'senderId?': type('string').describe('Msg91 sender ID.'),
        'authKey?': type('string').describe('Msg91 auth key.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersSendgrid: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'apiKey?': type('string').describe('Sendgrid API key.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersSendgridProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'apiKey?': type('string').describe('Sendgrid API key.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the Reply To field for the mail. Default value is Sender Name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the Reply To field for the mail. Default value is Sender Email.',
        ),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersSmtp: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        host: type('string').describe(
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        ),
        'port?': type('number.integer').describe('The default SMTP server port.'),
        'username?': type('string').describe('Authentication username.'),
        'password?': type('string').describe('Authentication password.'),
        'encryption?': type("'none' | 'ssl' | 'tls'").describe(
          "Encryption type. Can be omitted, 'ssl', or 'tls'",
        ),
        'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
        'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersSmtpProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'host?': type('string').describe(
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        ),
        'port?': type('number.integer').describe('SMTP port.'),
        'username?': type('string').describe('Authentication username.'),
        'password?': type('string').describe('Authentication password.'),
        'encryption?': type("'none' | 'ssl' | 'tls'").describe(
          "Encryption type. Can be 'ssl' or 'tls'",
        ),
        'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
        'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the Reply To field for the mail. Default value is Sender Name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the Reply To field for the mail. Default value is Sender Email.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersTelesign: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'customerId?': type('string').describe('Telesign customer ID.'),
        'apiKey?': type('string').describe('Telesign API key.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersTelesignProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'customerId?': type('string').describe('Telesign customer ID.'),
        'apiKey?': type('string').describe('Telesign API key.'),
        'from?': type('string').describe('Sender number.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersTextmagic: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'username?': type('string').describe('Textmagic username.'),
        'apiKey?': type('string').describe('Textmagic apiKey.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersTextmagicProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'username?': type('string').describe('Textmagic username.'),
        'apiKey?': type('string').describe('Textmagic apiKey.'),
        'from?': type('string').describe('Sender number.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersTwilio: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'accountSid?': type('string').describe('Twilio account secret ID.'),
        'authToken?': type('string').describe('Twilio authentication token.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersTwilioProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'accountSid?': type('string').describe('Twilio account secret ID.'),
        'authToken?': type('string').describe('Twilio authentication token.'),
        'from?': type('string').describe('Sender number.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersVonage: t.procedure
    .input(
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'apiKey?': type('string').describe('Vonage API key.'),
        'apiSecret?': type('string').describe('Vonage API secret.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersVonageProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'apiKey?': type('string').describe('Vonage API key.'),
        'apiSecret?': type('string').describe('Vonage API secret.'),
        'from?': type('string').describe('Sender number.'),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProvidersProviderId: t.procedure
    .input(type({ providerId: 'string' }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingProvidersProviderId: t.procedure
    .input(type({ providerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProvidersProviderIdLogs: t.procedure
    .input(type({ providerId: 'string', 'queries?': 'string[]' }))
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingSubscribersSubscriberIdLogs: t.procedure
    .input(type({ subscriberId: 'string', 'queries?': 'string[]' }))
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopics: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(TopicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingTopics: t.procedure
    .input(
      type({
        topicId: type('string').describe('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
        name: type('string').describe('Topic Name.'),
        'subscribe?': type('string[]').describe(
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicId: t.procedure
    .input(type({ topicId: 'string' }))
    .output(TopicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingTopicsTopicId: t.procedure.input(type({ topicId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMessagingTopicsTopicId: t.procedure
    .input(
      type({
        topicId: 'string',
        'name?': type('string').describe('Topic Name.'),
        'subscribe?': type('string[]').describe(
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicIdLogs: t.procedure
    .input(type({ topicId: 'string', 'queries?': 'string[]' }))
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicIdSubscribers: t.procedure
    .input(type({ topicId: 'string', 'queries?': 'string[]', 'search?': 'string' }))
    .output(SubscriberListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingTopicsTopicIdSubscribers: t.procedure
    .input(
      type({
        topicId: 'string',
        subscriberId: type('string').describe(
          'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
        ),
        targetId: type('string').describe(
          'Target ID. The target ID to link to the specified Topic ID.',
        ),
      }),
    )
    .output(SubscriberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicIdSubscribersSubscriberId: t.procedure
    .input(type({ topicId: 'string', subscriberId: 'string' }))
    .output(SubscriberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingTopicsTopicIdSubscribersSubscriberId: t.procedure
    .input(type({ topicId: 'string', subscriberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
