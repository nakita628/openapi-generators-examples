import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'file',
              'folder',
              'shared_folder',
              'send_receipt',
              'share_receipt',
              'file_drop',
            ]),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          include: Schema.optionalKey(Schema.Literals(['resource', 'share', 'user'])),
          action: Schema.optionalKey(
            Schema.Literals(['connect', 'download', 'upload', 'delete', 'all']).annotate({
              jsonSchemaExamples: ['all'],
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['upload', 'download', 'delete', 'all']).annotate({
            description:
              'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            jsonSchemaExamples: ['upload'],
          }),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom message to include in notification emails.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
              jsonSchemaExamples: [['myemail@example.com']],
            }),
          ),
          resource: Schema.String.annotate({
            description:
              'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
          }),
          sendEmail: Schema.Boolean.annotate({
            description:
              'Set to true if the user should be notified by email when the notification is triggered.',
            jsonSchemaExamples: [true],
          }),
          type: Schema.Literals(['file', 'folder']).annotate({
            description:
              "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
            jsonSchemaExamples: ['file'],
          }),
          usernames: Schema.Array(Schema.String).annotate({
            description:
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['upload', 'download', 'delete', 'all']).annotate({
              description:
                'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
              jsonSchemaExamples: ['all'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Custom message to insert into the notification emails, along with the matching activity.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
              jsonSchemaExamples: [['myemail@example.com']],
            }),
          ),
          sendEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an email should be sent to the recipients when matching activity happens.',
              jsonSchemaExamples: [true],
            }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
              jsonSchemaExamples: [['notice_user_all']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
