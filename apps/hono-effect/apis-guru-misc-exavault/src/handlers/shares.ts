import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AccessModeSchema } from '../components'

export const sharesHandler = new Hono()
  .get(
    '/shares',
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          scope: Schema.optionalKey(Schema.Literals(['all', 'active', 'currentUser'])),
          sort: Schema.optionalKey(Schema.Literals(['created', '-created'])),
          type: Schema.optionalKey(Schema.Literals(['receive', 'shared_folder', 'send'])),
          include: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Customer*'] })),
          recipient: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['submitted'] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example'] })),
          search: Schema.optionalKey(Schema.String),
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
    '/shares',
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
          accessMode: Schema.optionalKey(AccessModeSchema),
          embed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this share can be embedded within a web page.',
              jsonSchemaExamples: [false],
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
              jsonSchemaExamples: ['2017-09-25T14:12:10Z'],
            }),
          ),
          fileDropCreateFolders: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
              jsonSchemaExamples: [false],
            }),
          ),
          hasNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether delivery receipts should be sent.',
              jsonSchemaExamples: [false],
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether someone can visit the share without following a personalized recipient link.',
              jsonSchemaExamples: [true],
            }),
          ),
          messageBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
              jsonSchemaExamples: [null],
            }),
          ),
          messageSubject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
              jsonSchemaExamples: ['Invitation to a shared folder'],
            }),
          ),
          name: Schema.String.annotate({
            description:
              'A name for the share. This will be visible on the page that recipients visit. ',
            jsonSchemaExamples: ['Shared Folder'],
          }),
          notificationEmails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
              jsonSchemaExamples: [['notify@example.com', 'notify2@example.com']],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Set a password for recipients to access the share. All recipients will use the same password.',
              jsonSchemaExamples: [null],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description: 'Email address of person you are inviting to the share',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                  }),
                ),
              }),
            ).annotate({
              description:
                'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
            }),
          ),
          requireEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if recipients must provide their email to view the share.',
              jsonSchemaExamples: [false],
            }),
          ),
          resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
              jsonSchemaExamples: [['/testfolder']],
            }),
          ),
          sendingLocalFiles: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
            }),
          ),
          type: Schema.Literals(['shared_folder', 'receive', 'send']).annotate({
            description: 'The type of share to create. See above for a description of each.',
            jsonSchemaExamples: ['shared_folder'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/complete-send/:id',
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
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id',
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
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [23241] }),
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
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shares/:id',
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
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [23241] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shares/:id',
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
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [23241] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessMode: Schema.optionalKey(AccessModeSchema),
          embed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the share can be embedded in another web page.',
              jsonSchemaExamples: [false],
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'New expiration date and time for the share',
              jsonSchemaExamples: ['2017-09-25T14:12:10Z'],
            }),
          ),
          fileDropCreateFolders: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
              jsonSchemaExamples: [false],
            }),
          ),
          hasNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether delivery receipts should be sent for this share.',
              jsonSchemaExamples: [false],
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether people can visit the share without following a link from an invitation email',
              jsonSchemaExamples: [true],
            }),
          ),
          messageBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
              jsonSchemaExamples: [null],
            }),
          ),
          messageSubject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
              jsonSchemaExamples: ['Invitation to a shared folder'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the share.',
              jsonSchemaExamples: ['Shared Folder'],
            }),
          ),
          notificationEmails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
              jsonSchemaExamples: [['notify@example.com', 'notify2@example.com']],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New password for the share. To leave the password unchanged, do not send this parameter.',
              jsonSchemaExamples: [null],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description: 'Email address of person you are inviting to the share',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                  }),
                ),
              }),
            ).annotate({
              description:
                'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
            }),
          ),
          requireEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether visitors to the share will be required to enter their email in order to access the share.',
              jsonSchemaExamples: [false],
            }),
          ),
          resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
              jsonSchemaExamples: [['/testfolder']],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'New status for the share. You can set an active share to inactive by setting the status to **0**',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
