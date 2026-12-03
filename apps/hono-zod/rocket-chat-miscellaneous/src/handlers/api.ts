import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/email-inbox.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        _id: z.string().meta({ description: 'Email Id' }).exactOptional(),
        name: z.string().meta({ description: 'The name you wish to set for your email.' }),
        email: z.string().meta({ description: 'The email to be used' }),
        active: z.boolean().meta({ description: 'Set whether or not the email is active.' }),
        description: z
          .string()
          .meta({ description: 'The description for this entry.' })
          .exactOptional(),
        senderInfo: z
          .string()
          .meta({ description: 'Sender info to be attached on outgoing emails.' })
          .exactOptional(),
        department: z
          .string()
          .meta({ description: 'The department to which the email will be available.' })
          .exactOptional(),
        smtp: z
          .object({
            password: z.string().exactOptional(),
            port: z.int().exactOptional(),
            secure: z.boolean().exactOptional(),
            server: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .meta({
            description: 'An object with your SMTP credentials to be used for outgoing emails.',
          }),
        imap: z
          .object({
            password: z.string().exactOptional(),
            port: z.int().exactOptional(),
            secure: z.boolean().exactOptional(),
            server: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .meta({
            description: 'An object having your IMAP credentials to be used for incomming emails.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/email-inbox/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox.search',
    sValidator('query', z.object({ email: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox.send-test/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/shield.svg',
    sValidator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        channel: z.string(),
        name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/spotlight',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        usernames: z.string().exactOptional(),
        type: z.string().exactOptional(),
        rid: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/smtp.check',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/fingerprint',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        setDeploymentAs: z
          .string()
          .meta({
            description:
              'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
            examples: ['new-workspace'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.info',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.add',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ license: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.validate',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        license: z.string().meta({ description: 'The encrypted license string to validate.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.maxActiveUsers',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.get',
    sValidator('query', z.object({ command: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.list',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.preview',
    sValidator(
      'query',
      z.object({ command: z.string(), roomId: z.string(), params: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.preview',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        command: z.string().meta({ description: 'The name of the command to be executed.' }),
        roomId: z.string().meta({ description: 'The ID of the room.' }),
        tmid: z.string().meta({ description: 'The ID of the thread to run the command.' }),
        params: z
          .string()
          .meta({
            description: 'Parameters of the command if required. It is `undefined` by default.',
          })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'The triggerId generated by the client that allows the command to interact with the UI',
          })
          .exactOptional(),
        previewItem: z
          .object({
            id: z.string().meta({ description: 'The ID of the selected preview item' }),
            type: z.string().meta({ description: 'The type of the selected preview item' }),
            value: z.string().meta({ description: 'The value of the selected preview item' }),
          })
          .meta({ description: 'The data of the preview item to be executed by the command' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.run',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        command: z.string().meta({ description: 'The name of the command to be executed.' }),
        roomId: z.string().meta({ description: 'The ID of the room.' }),
        params: z
          .string()
          .meta({
            description: 'Parameters of the command if required. It is `undefined` by default',
          })
          .exactOptional(),
        tmid: z
          .string()
          .meta({ description: 'The ID of the thread to run the command.' })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'The triggerId generated by the client that allows the command to interact with the UI',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        from: z.string().meta({ description: 'A valid email address to send mails from.' }),
        subject: z.string().meta({ description: 'The subject of the email.' }),
        body: z
          .string()
          .meta({
            description:
              "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
          })
          .exactOptional(),
        dryrun: z
          .string()
          .meta({
            description:
              'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer.unsubscribe',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        _id: z.string().meta({ description: 'The user id of the user that created the mailer' }),
        createdAt: z.string().meta({ description: 'The time the mailer was created' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.list',
    sValidator('query', z.object({ date: z.string().meta({ examples: ['2025-01-01'] }) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.info',
    sValidator(
      'query',
      z.object({ id: z.string().meta({ examples: ['6909b8ea4e7e8bcf6985b1a8'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        startTime: z
          .string()
          .meta({
            description: 'Enter the time at which the event starts.',
            examples: ['2025-11-05T07:17:00.000Z'],
          }),
        endTime: z
          .string()
          .meta({
            description: 'Enter the time at which the event ends.',
            examples: ['2025-11-05T07:18:00.000Z'],
          })
          .exactOptional(),
        subject: z.string().meta({ description: 'Enter a subject for the event.' }),
        description: z.string().meta({ description: 'Enter a description for the event.' }),
        reminderMinutesBeforeStart: z
          .int()
          .meta({
            description:
              'Enter the number of minutes before the event that the reminder should be sent.',
            examples: [10],
          })
          .exactOptional(),
        busy: z
          .boolean()
          .meta({ description: 'Enter whether or not you want to set your status as busy.' })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description:
              'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
            examples: [
              'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        eventId: z.string().meta({ description: 'Enter the event ID that you want to update.' }),
        startTime: z.string().meta({ description: 'Enter the time at which the event starts.' }),
        endTime: z
          .string()
          .meta({ description: 'Enter the time at which the event ends.' })
          .exactOptional(),
        subject: z.string().meta({ description: 'Enter a subject for the event.' }),
        description: z.string().meta({ description: 'Enter a description for the event.' }),
        reminderMinutesBeforeStart: z
          .int()
          .meta({
            description:
              'Enter the number of minutes before the event that the reminder should be sent.',
          })
          .exactOptional(),
        busy: z
          .boolean()
          .meta({ description: 'Enter whether or not you want to set your status as busy.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        eventId: z
          .string()
          .meta({
            description: 'Enter the event ID that you want to delete.',
            examples: ['6909b8ea4e7e8bcf6985b1a8'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.import',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        externalId: z
          .string()
          .meta({ description: 'Enter the event ID (eid) of the external calendar event.' }),
        startTime: z.string().meta({ description: 'Enter the time at which the event begins.' }),
        endTime: z
          .string()
          .meta({ description: 'Enter the time at which the event ends.' })
          .exactOptional(),
        subject: z.string().meta({ description: 'Enter the event subject.' }),
        description: z.string().meta({ description: 'Enter the event description.' }),
        reminderMinutesBeforeStart: z
          .int()
          .meta({
            description:
              'Enter the number of minutes before the event that the reminder must be sent.',
          })
          .exactOptional(),
        busy: z
          .boolean()
          .meta({ description: 'Enter whether or not you want to set your status as busy.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.testConnection',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyCalendar',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyContacts',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
        favorite: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.info',
    sValidator(
      'query',
      z.object({ contactId: z.string().meta({ examples: ['690c2b2d4e7e8bcf6985b3d8'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        givenName: z
          .string()
          .min(1)
          .meta({
            description:
              "Enter the contact's given name. Required and must contain a non-whitespace character.",
          }),
        surname: z.string().meta({ description: "Enter the contact's surname." }).exactOptional(),
        companyName: z
          .string()
          .meta({ description: "Enter the contact's company name." })
          .exactOptional(),
        emails: z
          .array(z.strictObject({ address: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .meta({ description: 'Up to 10 email addresses.' })
          .exactOptional(),
        phones: z
          .array(z.strictObject({ raw: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .meta({
            description:
              'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        contactId: z.string().meta({ description: 'Enter the contact ID to update.' }),
        givenName: z.string().meta({ description: "Enter the contact's given name." }),
        surname: z
          .string()
          .meta({ description: "Enter the contact's surname. Omit the field to clear it." })
          .exactOptional(),
        companyName: z
          .string()
          .meta({ description: "Enter the contact's company name." })
          .exactOptional(),
        emails: z
          .array(z.strictObject({ address: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .exactOptional(),
        phones: z
          .array(z.strictObject({ raw: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        contactId: z
          .string()
          .meta({
            description: 'Enter the contact ID to delete.',
            examples: ['690c2b2d4e7e8bcf6985b3d8'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.favorite',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        contactId: z.string().meta({ description: 'Enter the contact ID.' }),
        favorite: z
          .boolean()
          .meta({
            description: 'Enter `true` to favorite the contact, or `false` to remove the favorite.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:app-id/incoming',
    sValidator('param', z.object({ 'app-id': z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        action: z
          .string()
          .meta({ description: 'The action can either be `handover` or `close-chat`. ' }),
        sessionId: z.string().meta({ description: 'The ID of the Rasa session.' }),
        actionData: z
          .object({
            targetDepartment: z
              .string()
              .meta({ description: 'The targeted department.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({ description: 'The room Id of the room to update the jitsi timeout.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'json',
      z.object({
        phoneNumbers: z
          .array(z.string())
          .meta({
            description:
              'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          }),
        connectedWhatsAppNo: z
          .string()
          .meta({
            description:
              'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          }),
        targetAgent: z
          .string()
          .meta({
            description:
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
          })
          .exactOptional(),
        targetDepartment: z
          .string()
          .meta({
            description:
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
          })
          .exactOptional(),
        template: z
          .object({
            namespace: z.string().exactOptional(),
            name: z.string().exactOptional(),
            language: z
              .object({ code: z.string().exactOptional(), policy: z.string().exactOptional() })
              .exactOptional(),
            components: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  parameters: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        text: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
