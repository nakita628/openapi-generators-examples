import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/email-inbox.list',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox/:_id',
    sValidator('param', type({ _id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/email-inbox/:_id',
    sValidator('param', type({ _id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox.search',
    sValidator('query', type({ email: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox.send-test/:_id',
    sValidator('param', type({ _id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/shield.svg',
    sValidator(
      'query',
      type({ 'type?': 'string', 'icon?': 'string', channel: 'string', name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/spotlight',
    sValidator(
      'query',
      type({ query: 'string', 'usernames?': 'string', 'type?': 'string', 'rid?': 'string' }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/smtp.check',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/fingerprint',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        setDeploymentAs: type('string').describe(
          'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.info',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.add',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ 'license?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.validate',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ license: type('string').describe('The encrypted license string to validate.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.maxActiveUsers',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.get',
    sValidator('query', type({ command: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.list',
    sValidator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.preview',
    sValidator('query', type({ command: 'string', roomId: 'string', 'params?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.preview',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.run',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer.unsubscribe',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        _id: type('string').describe('The user id of the user that created the mailer'),
        createdAt: type('string').describe('The time the mailer was created'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.list',
    sValidator('query', type({ date: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.info',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.update',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ eventId: type('string').describe('Enter the event ID that you want to delete.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.import',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.testConnection',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyCalendar',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyContacts',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.list',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'text?': 'string',
        'favorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.info',
    sValidator('query', type({ contactId: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.update',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        contactId: type('string').describe('Enter the contact ID to delete.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.favorite',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        contactId: type('string').describe('Enter the contact ID.'),
        favorite: type('boolean').describe(
          'Enter `true` to favorite the contact, or `false` to remove the favorite.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:app-id/incoming',
    sValidator('param', type({ 'app-id': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        action: type('string').describe('The action can either be `handover` or `close-chat`. '),
        sessionId: type('string').describe('The ID of the Rasa session.'),
        'actionData?': type({
          'targetDepartment?': type('string').describe('The targeted department.'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The room Id of the room to update the jitsi timeout.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
