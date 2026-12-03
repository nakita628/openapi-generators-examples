import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/email-inbox.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        _id: v.optional(v.pipe(v.string(), v.description('Email Id'))),
        name: v.pipe(v.string(), v.description('The name you wish to set for your email.')),
        email: v.pipe(v.string(), v.description('The email to be used')),
        active: v.pipe(v.boolean(), v.description('Set whether or not the email is active.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description for this entry.')),
        ),
        senderInfo: v.optional(
          v.pipe(v.string(), v.description('Sender info to be attached on outgoing emails.')),
        ),
        department: v.optional(
          v.pipe(v.string(), v.description('The department to which the email will be available.')),
        ),
        smtp: v.pipe(
          v.partial(
            v.object({
              password: v.string(),
              port: v.pipe(v.number(), v.integer()),
              secure: v.boolean(),
              server: v.string(),
              username: v.string(),
            }),
          ),
          v.description('An object with your SMTP credentials to be used for outgoing emails.'),
        ),
        imap: v.pipe(
          v.partial(
            v.object({
              password: v.string(),
              port: v.pipe(v.number(), v.integer()),
              secure: v.boolean(),
              server: v.string(),
              username: v.string(),
            }),
          ),
          v.description('An object having your IMAP credentials to be used for incomming emails.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/email-inbox/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox.search',
    sValidator('query', v.object({ email: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox.send-test/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/shield.svg',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.string()),
        icon: v.optional(v.string()),
        channel: v.string(),
        name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/spotlight',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        usernames: v.optional(v.string()),
        type: v.optional(v.string()),
        rid: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/smtp.check',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/fingerprint',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        setDeploymentAs: v.pipe(
          v.string(),
          v.description(
            'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
          ),
          v.metadata({ examples: ['new-workspace'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.info',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.add',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.partial(v.object({ license: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.validate',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        license: v.pipe(v.string(), v.description('The encrypted license string to validate.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.maxActiveUsers',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.get',
    sValidator('query', v.object({ command: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.preview',
    sValidator(
      'query',
      v.object({ command: v.string(), roomId: v.string(), params: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.preview',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        command: v.pipe(v.string(), v.description('The name of the command to be executed.')),
        roomId: v.pipe(v.string(), v.description('The ID of the room.')),
        tmid: v.pipe(v.string(), v.description('The ID of the thread to run the command.')),
        params: v.optional(
          v.pipe(
            v.string(),
            v.description('Parameters of the command if required. It is `undefined` by default.'),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The triggerId generated by the client that allows the command to interact with the UI',
            ),
          ),
        ),
        previewItem: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('The ID of the selected preview item')),
            type: v.pipe(v.string(), v.description('The type of the selected preview item')),
            value: v.pipe(v.string(), v.description('The value of the selected preview item')),
          }),
          v.description('The data of the preview item to be executed by the command'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.run',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        command: v.pipe(v.string(), v.description('The name of the command to be executed.')),
        roomId: v.pipe(v.string(), v.description('The ID of the room.')),
        params: v.optional(
          v.pipe(
            v.string(),
            v.description('Parameters of the command if required. It is `undefined` by default'),
          ),
        ),
        tmid: v.optional(
          v.pipe(v.string(), v.description('The ID of the thread to run the command.')),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The triggerId generated by the client that allows the command to interact with the UI',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        from: v.pipe(v.string(), v.description('A valid email address to send mails from.')),
        subject: v.pipe(v.string(), v.description('The subject of the email.')),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
            ),
          ),
        ),
        dryrun: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer.unsubscribe',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        _id: v.pipe(v.string(), v.description('The user id of the user that created the mailer')),
        createdAt: v.pipe(v.string(), v.description('The time the mailer was created')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.list',
    sValidator(
      'query',
      v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2025-01-01'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.info',
    sValidator(
      'query',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['6909b8ea4e7e8bcf6985b1a8'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.create',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        startTime: v.pipe(
          v.string(),
          v.description('Enter the time at which the event starts.'),
          v.metadata({ examples: ['2025-11-05T07:17:00.000Z'] }),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Enter the time at which the event ends.'),
            v.metadata({ examples: ['2025-11-05T07:18:00.000Z'] }),
          ),
        ),
        subject: v.pipe(v.string(), v.description('Enter a subject for the event.')),
        description: v.pipe(v.string(), v.description('Enter a description for the event.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder should be sent.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
            ),
            v.metadata({
              examples: [
                'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.update',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        eventId: v.pipe(v.string(), v.description('Enter the event ID that you want to update.')),
        startTime: v.pipe(v.string(), v.description('Enter the time at which the event starts.')),
        endTime: v.optional(
          v.pipe(v.string(), v.description('Enter the time at which the event ends.')),
        ),
        subject: v.pipe(v.string(), v.description('Enter a subject for the event.')),
        description: v.pipe(v.string(), v.description('Enter a description for the event.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder should be sent.',
            ),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        eventId: v.pipe(
          v.string(),
          v.description('Enter the event ID that you want to delete.'),
          v.metadata({ examples: ['6909b8ea4e7e8bcf6985b1a8'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.import',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        externalId: v.pipe(
          v.string(),
          v.description('Enter the event ID (eid) of the external calendar event.'),
        ),
        startTime: v.pipe(v.string(), v.description('Enter the time at which the event begins.')),
        endTime: v.optional(
          v.pipe(v.string(), v.description('Enter the time at which the event ends.')),
        ),
        subject: v.pipe(v.string(), v.description('Enter the event subject.')),
        description: v.pipe(v.string(), v.description('Enter the event description.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder must be sent.',
            ),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.testConnection',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyCalendar',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyContacts',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
          text: v.string(),
          favorite: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.info',
    sValidator(
      'query',
      v.object({
        contactId: v.pipe(v.string(), v.metadata({ examples: ['690c2b2d4e7e8bcf6985b3d8'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.create',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        givenName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "Enter the contact's given name. Required and must contain a non-whitespace character.",
          ),
        ),
        surname: v.optional(v.pipe(v.string(), v.description("Enter the contact's surname."))),
        companyName: v.optional(
          v.pipe(v.string(), v.description("Enter the contact's company name.")),
        ),
        emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.strictObject({ address: v.string(), label: v.optional(v.string()) })),
              v.maxLength(10),
            ),
            v.description('Up to 10 email addresses.'),
          ),
        ),
        phones: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.strictObject({ raw: v.string(), label: v.optional(v.string()) })),
              v.maxLength(10),
            ),
            v.description(
              'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.update',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        contactId: v.pipe(v.string(), v.description('Enter the contact ID to update.')),
        givenName: v.pipe(v.string(), v.description("Enter the contact's given name.")),
        surname: v.optional(
          v.pipe(
            v.string(),
            v.description("Enter the contact's surname. Omit the field to clear it."),
          ),
        ),
        companyName: v.optional(
          v.pipe(v.string(), v.description("Enter the contact's company name.")),
        ),
        emails: v.optional(
          v.pipe(
            v.array(v.strictObject({ address: v.string(), label: v.optional(v.string()) })),
            v.maxLength(10),
          ),
        ),
        phones: v.optional(
          v.pipe(
            v.array(v.strictObject({ raw: v.string(), label: v.optional(v.string()) })),
            v.maxLength(10),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        contactId: v.pipe(
          v.string(),
          v.description('Enter the contact ID to delete.'),
          v.metadata({ examples: ['690c2b2d4e7e8bcf6985b3d8'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.favorite',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        contactId: v.pipe(v.string(), v.description('Enter the contact ID.')),
        favorite: v.pipe(
          v.boolean(),
          v.description('Enter `true` to favorite the contact, or `false` to remove the favorite.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:app-id/incoming',
    sValidator('param', v.object({ 'app-id': v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        action: v.pipe(
          v.string(),
          v.description('The action can either be `handover` or `close-chat`. '),
        ),
        sessionId: v.pipe(v.string(), v.description('The ID of the Rasa session.')),
        actionData: v.optional(
          v.partial(
            v.object({
              targetDepartment: v.pipe(v.string(), v.description('The targeted department.')),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room Id of the room to update the jitsi timeout.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'json',
      v.object({
        phoneNumbers: v.pipe(
          v.array(v.string()),
          v.description(
            'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          ),
        ),
        connectedWhatsAppNo: v.pipe(
          v.string(),
          v.description(
            'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          ),
        ),
        targetAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        targetDepartment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        template: v.pipe(
          v.partial(
            v.object({
              namespace: v.string(),
              name: v.string(),
              language: v.partial(v.object({ code: v.string(), policy: v.string() })),
              components: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    parameters: v.array(
                      v.partial(v.object({ type: v.string(), text: v.string() })),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
