import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContactSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1EmailInboxList: t.procedure
    .input(type({ 'offset?': 'number.integer', 'sort?': 'unknown', 'count?': 'number.integer' }))
    .output(
      type({
        'emailInboxes?': type(
          type({
            '_id?': 'string',
            'active?': 'boolean',
            'name?': 'string',
            'email?': 'string',
            'description?': 'string',
            'senderInfo?': 'string',
            'department?': 'string',
            'smtp?': type({
              'server?': 'string',
              'port?': 'number.integer',
              'username?': 'string',
              'password?': 'string',
              'secure?': 'boolean',
            }),
            'imap?': type({
              'server?': 'string',
              'port?': 'number.integer',
              'username?': 'string',
              'password?': 'string',
              'secure?': 'boolean',
            }),
            '_createdAt?': 'string',
            '_updatedAt?': 'string',
            '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailInbox: t.procedure
    .input(
      type({
        '_id?': type('string').describe('Email Id'),
        name: type('string').describe('The name you wish to set for your email.'),
        email: type('string').describe('The email to be used'),
        active: type('boolean').describe('Set whether or not the email is active.'),
        'description?': type('string').describe('The description for this entry.'),
        'senderInfo?': type('string').describe('Sender info to be attached on outgoing emails.'),
        'department?': type('string').describe(
          'The department to which the email will be available.',
        ),
        smtp: type({
          'password?': 'string',
          'port?': 'number.integer',
          'secure?': 'boolean',
          'server?': 'string',
          'username?': 'string',
        }).describe('An object with your SMTP credentials to be used for outgoing emails.'),
        imap: type({
          'password?': 'string',
          'port?': 'number.integer',
          'secure?': 'boolean',
          'server?': 'string',
          'username?': 'string',
        }).describe('An object having your IMAP credentials to be used for incomming emails.'),
      }),
    )
    .output(type({ '_id?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmailInboxId: t.procedure
    .input(type({ _id: 'string' }))
    .output(
      type({
        '_id?': 'string',
        'active?': 'boolean',
        'name?': 'string',
        'email?': 'string',
        'description?': 'string',
        'senderInfo?': 'string',
        'department?': 'string',
        'smtp?': type({
          'server?': 'string',
          'port?': 'number.integer',
          'username?': 'string',
          'password?': 'string',
          'secure?': 'boolean',
        }),
        'imap?': type({
          'server?': 'string',
          'port?': 'number.integer',
          'username?': 'string',
          'password?': 'string',
          'secure?': 'boolean',
        }),
        '_createdAt?': 'string',
        '_updatedAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmailInboxId: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ '_id?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmailInboxSearch: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type({
        'emailInbox?': type({
          '_id?': 'string',
          'active?': 'boolean',
          'name?': 'string',
          'email?': 'string',
          'description?': 'string',
          'senderInfo?': 'string',
          'department?': 'string',
          'smtp?': type({
            'server?': 'string',
            'port?': 'number.integer',
            'username?': 'string',
            'password?': 'string',
            'secure?': 'boolean',
          }),
          'imap?': type({
            'server?': 'string',
            'port?': 'number.integer',
            'username?': 'string',
            'password?': 'string',
            'secure?': 'boolean',
          }),
          '_createdAt?': 'string',
          '_updatedAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailInboxSendTestId: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ '_id?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ShieldSvg: t.procedure
    .input(type({ 'type?': 'string', 'icon?': 'string', channel: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spotlight: t.procedure
    .input(type({ query: 'string', 'usernames?': 'string', 'type?': 'string', 'rid?': 'string' }))
    .output(
      type({
        'users?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'username?': 'string',
            'status?': 'string',
            'avatarETag?': 'string',
          }),
        ).array(),
        'rooms?': type(type({})).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SmtpCheck: t.procedure
    .output(type({ 'isSMTPConfigured?': 'boolean', 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Fingerprint: t.procedure
    .input(
      type({
        setDeploymentAs: type('string').describe(
          'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LicensesInfo: t.procedure
    .output(
      type({
        'license?': type({
          'license?': type({
            'version?': 'string',
            'information?': type({
              'id?': 'string',
              'autoRenew?': 'boolean',
              'createdAt?': 'string',
              'visualExpiration?': 'string',
              'notifyAdminsAt?': 'string',
              'notifyUsersAt?': 'string',
              'trial?': 'boolean',
              'cancellable?': 'boolean',
              'offline?': 'boolean',
              'grantedBy?': type({}),
              'grantedTo?': type({}),
              'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
            }),
            'validation?': type({
              'serverUrls?': type(type({ 'value?': 'string', 'type?': 'string' })).array(),
              'cloudWorkspaceId?': 'string',
              'serverUniqueId?': 'string',
              'validPeriods?': type(
                type({ 'validUntil?': 'string', 'invalidBehavior?': 'string' }),
              ).array(),
              'legalTextAgreement?': type({ 'type?': 'string', 'acceptedVia?': 'string' }),
              'statisticsReport?': type({
                'required?': 'boolean',
                'allowedStaleInDays?': 'number.integer',
              }),
            }),
            'grantedModules?': type(type({ 'module?': 'string' })).array(),
            'limits?': type({
              'guestUsers?': type(
                type({ 'max?': 'number.integer', 'behavior?': 'string' }),
              ).array(),
              'roomsPerGuest?': type(
                type({ 'max?': 'number.integer', 'behavior?': 'string' }),
              ).array(),
              'monthlyActiveContacts?': type(
                type({ 'max?': 'number.integer', 'behavior?': 'string' }),
              ).array(),
            }),
            'cloudMeta?': type({}),
          }),
          'activeModules?': 'string[]',
          'preventedActions?': type({
            'activeUsers?': 'boolean',
            'guestUsers?': 'boolean',
            'roomsPerGuest?': 'boolean',
            'privateApps?': 'boolean',
            'marketplaceApps?': 'boolean',
            'monthlyActiveContacts?': 'boolean',
          }),
          'limits?': type({
            'activeUsers?': type({ 'max?': 'number.integer' }),
            'guestUsers?': type({ 'max?': 'number.integer' }),
            'privateApps?': type({ 'max?': 'number.integer' }),
            'marketplaceApps?': type({ 'max?': 'number.integer' }),
            'monthlyActiveContacts?': type({ 'max?': 'number.integer' }),
          }),
          'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
          'trial?': 'boolean',
        }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LicensesAdd: t.procedure
    .input(type({ 'license?': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LicensesValidate: t.procedure
    .input(type({ license: type('string').describe('The encrypted license string to validate.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LicensesMaxActiveUsers: t.procedure
    .output(
      type({
        'maxActiveUsers?': 'number.integer',
        'activeUsers?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsGet: t.procedure
    .input(type({ command: 'string' }))
    .output(
      type({
        'command?': type({
          'command?': 'string',
          'params?': 'string',
          'description?': 'string',
          'clientOnly?': 'boolean',
        }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsList: t.procedure
    .input(type({ 'count?': 'number.integer', 'offset?': 'number.integer', 'sort?': 'string' }))
    .output(
      type({
        'commands?': type(type({ 'command?': 'string', 'clientOnly?': 'boolean' })).array(),
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsPreview: t.procedure
    .input(type({ command: 'string', roomId: 'string', 'params?': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CommandsPreview: t.procedure
    .input(
      type({
        command: type('string').describe('The name of the command to be executed.'),
        roomId: type('string').describe('The ID of the room.'),
        tmid: type('string').describe('The ID of the thread to run the command.'),
        'params?': type('string').describe(
          'Parameters of the command if required. It is `undefined` by default.',
        ),
        'triggerId?': type('string').describe(
          'The triggerId generated by the client that allows the command to interact with the UI',
        ),
        previewItem: type({
          id: type('string').describe('The ID of the selected preview item'),
          type: type('string').describe('The type of the selected preview item'),
          value: type('string').describe('The value of the selected preview item'),
        }).describe('The data of the preview item to be executed by the command'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CommandsRun: t.procedure
    .input(
      type({
        command: type('string').describe('The name of the command to be executed.'),
        roomId: type('string').describe('The ID of the room.'),
        'params?': type('string').describe(
          'Parameters of the command if required. It is `undefined` by default',
        ),
        'tmid?': type('string').describe('The ID of the thread to run the command.'),
        'triggerId?': type('string').describe(
          'The triggerId generated by the client that allows the command to interact with the UI',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Mailer: t.procedure
    .input(
      type({
        from: type('string').describe('A valid email address to send mails from.'),
        subject: type('string').describe('The subject of the email.'),
        'body?': type('string').describe(
          "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
        ),
        'dryrun?': type('string').describe(
          'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MailerUnsubscribe: t.procedure
    .input(
      type({
        _id: type('string').describe('The user id of the user that created the mailer'),
        createdAt: type('string').describe('The time the mailer was created'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarEventsList: t.procedure
    .input(type({ date: 'string' }))
    .output(type({ 'data?': type(type({})).array(), 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarEventsInfo: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'event?': type({
          '_id?': 'string',
          'uid?': 'string',
          'startTime?': 'string',
          'endTime?': 'string',
          'subject?': 'string',
          'description?': 'string',
          'meetingUrl?': 'string | null',
          'reminderMinutesBeforeStart?': 'number.integer',
          'reminderTime?': 'string',
          'notificationSent?': 'boolean',
          '_updatedAt?': 'string',
          'source?': type('string').describe(
            'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
          ),
          'seriesMasterId?': type('string').describe(
            'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
          ),
        }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsCreate: t.procedure
    .input(
      type({
        startTime: type('string').describe('Enter the time at which the event starts.'),
        'endTime?': type('string').describe('Enter the time at which the event ends.'),
        subject: type('string').describe('Enter a subject for the event.'),
        description: type('string').describe('Enter a description for the event.'),
        'reminderMinutesBeforeStart?': type('number.integer').describe(
          'Enter the number of minutes before the event that the reminder should be sent.',
        ),
        'busy?': type('boolean').describe(
          'Enter whether or not you want to set your status as busy.',
        ),
        'externalId?': type('string').describe(
          'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
        ),
      }),
    )
    .output(type({ 'id?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsUpdate: t.procedure
    .input(
      type({
        eventId: type('string').describe('Enter the event ID that you want to update.'),
        startTime: type('string').describe('Enter the time at which the event starts.'),
        'endTime?': type('string').describe('Enter the time at which the event ends.'),
        subject: type('string').describe('Enter a subject for the event.'),
        description: type('string').describe('Enter a description for the event.'),
        'reminderMinutesBeforeStart?': type('number.integer').describe(
          'Enter the number of minutes before the event that the reminder should be sent.',
        ),
        'busy?': type('boolean').describe(
          'Enter whether or not you want to set your status as busy.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsDelete: t.procedure
    .input(
      type({ eventId: type('string').describe('Enter the event ID that you want to delete.') }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsImport: t.procedure
    .input(
      type({
        externalId: type('string').describe(
          'Enter the event ID (eid) of the external calendar event.',
        ),
        startTime: type('string').describe('Enter the time at which the event begins.'),
        'endTime?': type('string').describe('Enter the time at which the event ends.'),
        subject: type('string').describe('Enter the event subject.'),
        description: type('string').describe('Enter the event description.'),
        'reminderMinutesBeforeStart?': type('number.integer').describe(
          'Enter the number of minutes before the event that the reminder must be sent.',
        ),
        'busy?': type('boolean').describe(
          'Enter whether or not you want to set your status as busy.',
        ),
      }),
    )
    .output(type({ 'id?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeTestConnection: t.procedure
    .output(
      type({
        'provider?': type('string').describe(
          'The configured Exchange sync provider. Either `ews` or `graph`.',
        ),
        'message?': 'string',
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeSyncMyCalendar: t.procedure
    .output(
      type({
        'upserted?': 'number.integer',
        'modified?': 'number.integer',
        'deleted?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeSyncMyContacts: t.procedure
    .output(
      type({
        'folders?': 'number.integer',
        'upserted?': 'number.integer',
        'modified?': 'number.integer',
        'deleted?': 'number.integer',
        'pruned?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ContactsList: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'text?': 'string',
        'favorite?': 'boolean',
      }),
    )
    .output(
      type({
        'items?': type(ContactSchema).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'syncedTotal?': type('number.integer').describe(
          'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
        ),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ContactsInfo: t.procedure
    .input(type({ contactId: 'string' }))
    .output(type({ 'contact?': ContactSchema, 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsCreate: t.procedure
    .input(
      type({
        givenName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Enter the contact's given name. Required and must contain a non-whitespace character.",
          ),
        'surname?': type('string').describe("Enter the contact's surname."),
        'companyName?': type('string').describe("Enter the contact's company name."),
        'emails?': type(
          type(type({ address: 'string', 'label?': 'string', '+': 'reject' })).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Up to 10 email addresses.'),
        'phones?': type(type(type({ raw: 'string', 'label?': 'string', '+': 'reject' })).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
          ),
        '+': 'reject',
      }),
    )
    .output(type({ 'contact?': ContactSchema, 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsUpdate: t.procedure
    .input(
      type({
        contactId: type('string').describe('Enter the contact ID to update.'),
        givenName: type('string').describe("Enter the contact's given name."),
        'surname?': type('string').describe(
          "Enter the contact's surname. Omit the field to clear it.",
        ),
        'companyName?': type('string').describe("Enter the contact's company name."),
        'emails?': type(
          type(type({ address: 'string', 'label?': 'string', '+': 'reject' })).array(),
        ).and(type('unknown[] <= 10')),
        'phones?': type(
          type(type({ raw: 'string', 'label?': 'string', '+': 'reject' })).array(),
        ).and(type('unknown[] <= 10')),
        '+': 'reject',
      }),
    )
    .output(type({ 'contact?': ContactSchema, 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsDelete: t.procedure
    .input(
      type({
        contactId: type('string').describe('Enter the contact ID to delete.'),
        '+': 'reject',
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsFavorite: t.procedure
    .input(
      type({
        contactId: type('string').describe('Enter the contact ID.'),
        favorite: type('boolean').describe(
          'Enter `true` to favorite the contact, or `false` to remove the favorite.',
        ),
        '+': 'reject',
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdIncoming: t.procedure
    .input(
      type({
        'app-id': 'string',
        action: type('string').describe('The action can either be `handover` or `close-chat`. '),
        sessionId: type('string').describe('The ID of the Rasa session.'),
        'actionData?': type({
          'targetDepartment?': type('string').describe('The targeted department.'),
        }),
      }),
    )
    .output(type({ 'msg?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceJitsiUpdateTimeout: t.procedure
    .input(
      type({
        roomId: type('string').describe('The room Id of the room to update the jitsi timeout.'),
      }),
    )
    .output(type({ 'jitsiTimeout?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdTemplateMessage: t.procedure
    .input(
      type({
        appId: 'string',
        phoneNumbers: type('string[]').describe(
          'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
        ),
        connectedWhatsAppNo: type('string').describe(
          'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
        ),
        'targetAgent?': type('string').describe(
          'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
        ),
        'targetDepartment?': type('string').describe(
          'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
        ),
        template: type({
          'namespace?': 'string',
          'name?': 'string',
          'language?': type({ 'code?': 'string', 'policy?': 'string' }),
          'components?': type(
            type({
              'type?': 'string',
              'parameters?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
            }),
          ).array(),
        }).describe(
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
