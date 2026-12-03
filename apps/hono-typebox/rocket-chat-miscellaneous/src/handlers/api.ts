import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/email-inbox.list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        _id: Type.Optional(Type.String({ description: 'Email Id' })),
        name: Type.String({ description: 'The name you wish to set for your email.' }),
        email: Type.String({ description: 'The email to be used' }),
        active: Type.Boolean({ description: 'Set whether or not the email is active.' }),
        description: Type.Optional(Type.String({ description: 'The description for this entry.' })),
        senderInfo: Type.Optional(
          Type.String({ description: 'Sender info to be attached on outgoing emails.' }),
        ),
        department: Type.Optional(
          Type.String({ description: 'The department to which the email will be available.' }),
        ),
        smtp: Type.Object(
          {
            password: Type.Optional(Type.String()),
            port: Type.Optional(Type.Integer()),
            secure: Type.Optional(Type.Boolean()),
            server: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
          },
          { description: 'An object with your SMTP credentials to be used for outgoing emails.' },
        ),
        imap: Type.Object(
          {
            password: Type.Optional(Type.String()),
            port: Type.Optional(Type.Integer()),
            secure: Type.Optional(Type.Boolean()),
            server: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
          },
          {
            description: 'An object having your IMAP credentials to be used for incomming emails.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/email-inbox/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox.search',
    tbValidator('query', Type.Object({ email: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox.send-test/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/shield.svg',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        icon: Type.Optional(Type.String()),
        channel: Type.String(),
        name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/spotlight',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        usernames: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        rid: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/smtp.check',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/fingerprint',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        setDeploymentAs: Type.String({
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
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.add',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ license: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.validate',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        license: Type.String({ description: 'The encrypted license string to validate.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.maxActiveUsers',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.get',
    tbValidator('query', Type.Object({ command: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.list',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.preview',
    tbValidator(
      'query',
      Type.Object({
        command: Type.String(),
        roomId: Type.String(),
        params: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.preview',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        command: Type.String({ description: 'The name of the command to be executed.' }),
        roomId: Type.String({ description: 'The ID of the room.' }),
        tmid: Type.String({ description: 'The ID of the thread to run the command.' }),
        params: Type.Optional(
          Type.String({
            description: 'Parameters of the command if required. It is `undefined` by default.',
          }),
        ),
        triggerId: Type.Optional(
          Type.String({
            description:
              'The triggerId generated by the client that allows the command to interact with the UI',
          }),
        ),
        previewItem: Type.Object(
          {
            id: Type.String({ description: 'The ID of the selected preview item' }),
            type: Type.String({ description: 'The type of the selected preview item' }),
            value: Type.String({ description: 'The value of the selected preview item' }),
          },
          { description: 'The data of the preview item to be executed by the command' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.run',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        command: Type.String({ description: 'The name of the command to be executed.' }),
        roomId: Type.String({ description: 'The ID of the room.' }),
        params: Type.Optional(
          Type.String({
            description: 'Parameters of the command if required. It is `undefined` by default',
          }),
        ),
        tmid: Type.Optional(
          Type.String({ description: 'The ID of the thread to run the command.' }),
        ),
        triggerId: Type.Optional(
          Type.String({
            description:
              'The triggerId generated by the client that allows the command to interact with the UI',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        from: Type.String({ description: 'A valid email address to send mails from.' }),
        subject: Type.String({ description: 'The subject of the email.' }),
        body: Type.Optional(
          Type.String({
            description:
              "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
          }),
        ),
        dryrun: Type.Optional(
          Type.String({
            description:
              'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer.unsubscribe',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        _id: Type.String({ description: 'The user id of the user that created the mailer' }),
        createdAt: Type.String({ description: 'The time the mailer was created' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.list',
    tbValidator('query', Type.Object({ date: Type.String({ examples: ['2025-01-01'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.info',
    tbValidator(
      'query',
      Type.Object({ id: Type.String({ examples: ['6909b8ea4e7e8bcf6985b1a8'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        startTime: Type.String({
          description: 'Enter the time at which the event starts.',
          examples: ['2025-11-05T07:17:00.000Z'],
        }),
        endTime: Type.Optional(
          Type.String({
            description: 'Enter the time at which the event ends.',
            examples: ['2025-11-05T07:18:00.000Z'],
          }),
        ),
        subject: Type.String({ description: 'Enter a subject for the event.' }),
        description: Type.String({ description: 'Enter a description for the event.' }),
        reminderMinutesBeforeStart: Type.Optional(
          Type.Integer({
            description:
              'Enter the number of minutes before the event that the reminder should be sent.',
            examples: [10],
          }),
        ),
        busy: Type.Optional(
          Type.Boolean({
            description: 'Enter whether or not you want to set your status as busy.',
          }),
        ),
        externalId: Type.Optional(
          Type.String({
            description:
              'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
            examples: [
              'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.update',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        eventId: Type.String({ description: 'Enter the event ID that you want to update.' }),
        startTime: Type.String({ description: 'Enter the time at which the event starts.' }),
        endTime: Type.Optional(
          Type.String({ description: 'Enter the time at which the event ends.' }),
        ),
        subject: Type.String({ description: 'Enter a subject for the event.' }),
        description: Type.String({ description: 'Enter a description for the event.' }),
        reminderMinutesBeforeStart: Type.Optional(
          Type.Integer({
            description:
              'Enter the number of minutes before the event that the reminder should be sent.',
          }),
        ),
        busy: Type.Optional(
          Type.Boolean({
            description: 'Enter whether or not you want to set your status as busy.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        eventId: Type.String({
          description: 'Enter the event ID that you want to delete.',
          examples: ['6909b8ea4e7e8bcf6985b1a8'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.import',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        externalId: Type.String({
          description: 'Enter the event ID (eid) of the external calendar event.',
        }),
        startTime: Type.String({ description: 'Enter the time at which the event begins.' }),
        endTime: Type.Optional(
          Type.String({ description: 'Enter the time at which the event ends.' }),
        ),
        subject: Type.String({ description: 'Enter the event subject.' }),
        description: Type.String({ description: 'Enter the event description.' }),
        reminderMinutesBeforeStart: Type.Optional(
          Type.Integer({
            description:
              'Enter the number of minutes before the event that the reminder must be sent.',
          }),
        ),
        busy: Type.Optional(
          Type.Boolean({
            description: 'Enter whether or not you want to set your status as busy.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.testConnection',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyCalendar',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyContacts',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        text: Type.Optional(Type.String()),
        favorite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.info',
    tbValidator(
      'query',
      Type.Object({ contactId: Type.String({ examples: ['690c2b2d4e7e8bcf6985b3d8'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          givenName: Type.String({
            minLength: 1,
            description:
              "Enter the contact's given name. Required and must contain a non-whitespace character.",
          }),
          surname: Type.Optional(Type.String({ description: "Enter the contact's surname." })),
          companyName: Type.Optional(
            Type.String({ description: "Enter the contact's company name." }),
          ),
          emails: Type.Optional(
            Type.Array(
              Type.Object(
                { address: Type.String(), label: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
              { maxItems: 10, description: 'Up to 10 email addresses.' },
            ),
          ),
          phones: Type.Optional(
            Type.Array(
              Type.Object(
                { raw: Type.String(), label: Type.Optional(Type.String()) },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.update',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          contactId: Type.String({ description: 'Enter the contact ID to update.' }),
          givenName: Type.String({ description: "Enter the contact's given name." }),
          surname: Type.Optional(
            Type.String({
              description: "Enter the contact's surname. Omit the field to clear it.",
            }),
          ),
          companyName: Type.Optional(
            Type.String({ description: "Enter the contact's company name." }),
          ),
          emails: Type.Optional(
            Type.Array(
              Type.Object(
                { address: Type.String(), label: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
              { maxItems: 10 },
            ),
          ),
          phones: Type.Optional(
            Type.Array(
              Type.Object(
                { raw: Type.String(), label: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
              { maxItems: 10 },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          contactId: Type.String({
            description: 'Enter the contact ID to delete.',
            examples: ['690c2b2d4e7e8bcf6985b3d8'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.favorite',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          contactId: Type.String({ description: 'Enter the contact ID.' }),
          favorite: Type.Boolean({
            description: 'Enter `true` to favorite the contact, or `false` to remove the favorite.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:app-id/incoming',
    tbValidator('param', Type.Object({ 'app-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.String({
          description: 'The action can either be `handover` or `close-chat`. ',
        }),
        sessionId: Type.String({ description: 'The ID of the Rasa session.' }),
        actionData: Type.Optional(
          Type.Object({
            targetDepartment: Type.Optional(
              Type.String({ description: 'The targeted department.' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'The room Id of the room to update the jitsi timeout.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        phoneNumbers: Type.Array(Type.String(), {
          description:
            'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
        }),
        connectedWhatsAppNo: Type.String({
          description:
            'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
        }),
        targetAgent: Type.Optional(
          Type.String({
            description:
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
          }),
        ),
        targetDepartment: Type.Optional(
          Type.String({
            description:
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
          }),
        ),
        template: Type.Object(
          {
            namespace: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            language: Type.Optional(
              Type.Object({
                code: Type.Optional(Type.String()),
                policy: Type.Optional(Type.String()),
              }),
            ),
            components: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Object({
                        type: Type.Optional(Type.String()),
                        text: Type.Optional(Type.String()),
                      }),
                    ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
