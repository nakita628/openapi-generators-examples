import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/email-inbox.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String.annotate({ description: 'Email Id' })),
          name: Schema.String.annotate({ description: 'The name you wish to set for your email.' }),
          email: Schema.String.annotate({ description: 'The email to be used' }),
          active: Schema.Boolean.annotate({
            description: 'Set whether or not the email is active.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description for this entry.' }),
          ),
          senderInfo: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Sender info to be attached on outgoing emails.',
            }),
          ),
          department: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The department to which the email will be available.',
            }),
          ),
          smtp: Schema.Struct({
            password: Schema.optionalKey(Schema.String),
            port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            secure: Schema.optionalKey(Schema.Boolean),
            server: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }).annotate({
            description: 'An object with your SMTP credentials to be used for outgoing emails.',
          }),
          imap: Schema.Struct({
            password: Schema.optionalKey(Schema.String),
            port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            secure: Schema.optionalKey(Schema.Boolean),
            server: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }).annotate({
            description: 'An object having your IMAP credentials to be used for incomming emails.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/email-inbox/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox.search',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox.send-test/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/shield.svg',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          icon: Schema.optionalKey(Schema.String),
          channel: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/spotlight',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          usernames: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          rid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/smtp.check',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/fingerprint',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setDeploymentAs: Schema.String.annotate({
            description:
              'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
            jsonSchemaExamples: ['new-workspace'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.info',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.add',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.validate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.String.annotate({
            description: 'The encrypted license string to validate.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.maxActiveUsers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.get',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ command: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.preview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.String,
          roomId: Schema.String,
          params: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.preview',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.String.annotate({
            description: 'The name of the command to be executed.',
          }),
          roomId: Schema.String.annotate({ description: 'The ID of the room.' }),
          tmid: Schema.String.annotate({ description: 'The ID of the thread to run the command.' }),
          params: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parameters of the command if required. It is `undefined` by default.',
            }),
          ),
          triggerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The triggerId generated by the client that allows the command to interact with the UI',
            }),
          ),
          previewItem: Schema.Struct({
            id: Schema.String.annotate({ description: 'The ID of the selected preview item' }),
            type: Schema.String.annotate({ description: 'The type of the selected preview item' }),
            value: Schema.String.annotate({
              description: 'The value of the selected preview item',
            }),
          }).annotate({
            description: 'The data of the preview item to be executed by the command',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.run',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.String.annotate({
            description: 'The name of the command to be executed.',
          }),
          roomId: Schema.String.annotate({ description: 'The ID of the room.' }),
          params: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parameters of the command if required. It is `undefined` by default',
            }),
          ),
          tmid: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the thread to run the command.' }),
          ),
          triggerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The triggerId generated by the client that allows the command to interact with the UI',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({
            description: 'A valid email address to send mails from.',
          }),
          subject: Schema.String.annotate({ description: 'The subject of the email.' }),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
            }),
          ),
          dryrun: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer.unsubscribe',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({
            description: 'The user id of the user that created the mailer',
          }),
          createdAt: Schema.String.annotate({ description: 'The time the mailer was created' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ date: Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['6909b8ea4e7e8bcf6985b1a8'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.String.annotate({
            description: 'Enter the time at which the event starts.',
            jsonSchemaExamples: ['2025-11-05T07:17:00.000Z'],
          }),
          endTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enter the time at which the event ends.',
              jsonSchemaExamples: ['2025-11-05T07:18:00.000Z'],
            }),
          ),
          subject: Schema.String.annotate({ description: 'Enter a subject for the event.' }),
          description: Schema.String.annotate({
            description: 'Enter a description for the event.',
          }),
          reminderMinutesBeforeStart: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Enter the number of minutes before the event that the reminder should be sent.',
              jsonSchemaExamples: [10],
            }),
          ),
          busy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether or not you want to set your status as busy.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
              jsonSchemaExamples: [
                'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.update',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.annotate({
            description: 'Enter the event ID that you want to update.',
          }),
          startTime: Schema.String.annotate({
            description: 'Enter the time at which the event starts.',
          }),
          endTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'Enter the time at which the event ends.' }),
          ),
          subject: Schema.String.annotate({ description: 'Enter a subject for the event.' }),
          description: Schema.String.annotate({
            description: 'Enter a description for the event.',
          }),
          reminderMinutesBeforeStart: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Enter the number of minutes before the event that the reminder should be sent.',
            }),
          ),
          busy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether or not you want to set your status as busy.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.annotate({
            description: 'Enter the event ID that you want to delete.',
            jsonSchemaExamples: ['6909b8ea4e7e8bcf6985b1a8'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.import',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalId: Schema.String.annotate({
            description: 'Enter the event ID (eid) of the external calendar event.',
          }),
          startTime: Schema.String.annotate({
            description: 'Enter the time at which the event begins.',
          }),
          endTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'Enter the time at which the event ends.' }),
          ),
          subject: Schema.String.annotate({ description: 'Enter the event subject.' }),
          description: Schema.String.annotate({ description: 'Enter the event description.' }),
          reminderMinutesBeforeStart: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Enter the number of minutes before the event that the reminder must be sent.',
            }),
          ),
          busy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether or not you want to set your status as busy.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.testConnection',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyCalendar',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.syncMyContacts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
          favorite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contacts.info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['690c2b2d4e7e8bcf6985b3d8'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            givenName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "Enter the contact's given name. Required and must contain a non-whitespace character.",
            }),
            surname: Schema.optionalKey(
              Schema.String.annotate({ description: "Enter the contact's surname." }),
            ),
            companyName: Schema.optionalKey(
              Schema.String.annotate({ description: "Enter the contact's company name." }),
            ),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    address: Schema.String,
                    label: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['address', 'label'].includes(key)),
                  ),
                ),
              )
                .check(Schema.isMaxLength(10))
                .annotate({ description: 'Up to 10 email addresses.' }),
            ),
            phones: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ raw: Schema.String, label: Schema.optionalKey(Schema.String) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['raw', 'label'].includes(key)),
                  ),
                ),
              )
                .check(Schema.isMaxLength(10))
                .annotate({
                  description:
                    'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['givenName', 'surname', 'companyName', 'emails', 'phones'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.update',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            contactId: Schema.String.annotate({ description: 'Enter the contact ID to update.' }),
            givenName: Schema.String.annotate({ description: "Enter the contact's given name." }),
            surname: Schema.optionalKey(
              Schema.String.annotate({
                description: "Enter the contact's surname. Omit the field to clear it.",
              }),
            ),
            companyName: Schema.optionalKey(
              Schema.String.annotate({ description: "Enter the contact's company name." }),
            ),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    address: Schema.String,
                    label: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['address', 'label'].includes(key)),
                  ),
                ),
              ).check(Schema.isMaxLength(10)),
            ),
            phones: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ raw: Schema.String, label: Schema.optionalKey(Schema.String) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['raw', 'label'].includes(key)),
                  ),
                ),
              ).check(Schema.isMaxLength(10)),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['contactId', 'givenName', 'surname', 'companyName', 'emails', 'phones'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            contactId: Schema.String.annotate({
              description: 'Enter the contact ID to delete.',
              jsonSchemaExamples: ['690c2b2d4e7e8bcf6985b3d8'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['contactId'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.favorite',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            contactId: Schema.String.annotate({ description: 'Enter the contact ID.' }),
            favorite: Schema.Boolean.annotate({
              description:
                'Enter `true` to favorite the contact, or `false` to remove the favorite.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['contactId', 'favorite'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:app-id/incoming',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'app-id': Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({
            description: 'The action can either be `handover` or `close-chat`. ',
          }),
          sessionId: Schema.String.annotate({ description: 'The ID of the Rasa session.' }),
          actionData: Schema.optionalKey(
            Schema.Struct({
              targetDepartment: Schema.optionalKey(
                Schema.String.annotate({ description: 'The targeted department.' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'The room Id of the room to update the jitsi timeout.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumbers: Schema.Array(Schema.String).annotate({
            description:
              'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          }),
          connectedWhatsAppNo: Schema.String.annotate({
            description:
              'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          }),
          targetAgent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            }),
          ),
          targetDepartment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            }),
          ),
          template: Schema.Struct({
            namespace: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            language: Schema.optionalKey(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                policy: Schema.optionalKey(Schema.String),
              }),
            ),
            components: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  parameters: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
