import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AccessModeSchema } from '../components'

export const sharesHandler = new Hono()
  .get(
    '/shares',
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scope: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('active'), Type.Literal('currentUser')]),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('created'), Type.Literal('-created')])),
        type: Type.Optional(
          Type.Union([
            Type.Literal('receive'),
            Type.Literal('shared_folder'),
            Type.Literal('send'),
          ]),
        ),
        include: Type.Optional(Type.String()),
        name: Type.Optional(Type.String({ examples: ['Customer*'] })),
        recipient: Type.Optional(Type.String({ examples: ['test@example.com'] })),
        message: Type.Optional(Type.String({ examples: ['submitted'] })),
        username: Type.Optional(Type.String({ examples: ['example'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares',
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accessMode: Type.Optional(AccessModeSchema),
        embed: Type.Optional(
          Type.Boolean({
            description: 'Whether this share can be embedded within a web page.',
            examples: [false],
          }),
        ),
        expiration: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
            examples: ['2017-09-25T14:12:10Z'],
          }),
        ),
        fileDropCreateFolders: Type.Optional(
          Type.Boolean({
            description:
              'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
            examples: [false],
          }),
        ),
        hasNotification: Type.Optional(
          Type.Boolean({
            description: 'Whether delivery receipts should be sent.',
            examples: [false],
          }),
        ),
        isPublic: Type.Optional(
          Type.Boolean({
            description:
              'Whether someone can visit the share without following a personalized recipient link.',
            examples: [true],
          }),
        ),
        messageBody: Type.Optional(
          Type.String({
            description:
              'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
            examples: [null],
          }),
        ),
        messageSubject: Type.Optional(
          Type.String({
            description:
              'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
            examples: ['Invitation to a shared folder'],
          }),
        ),
        name: Type.String({
          description:
            'A name for the share. This will be visible on the page that recipients visit. ',
          examples: ['Shared Folder'],
        }),
        notificationEmails: Type.Optional(
          Type.Array(Type.String({ format: 'email' }), {
            description:
              'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
            examples: [['notify@example.com', 'notify2@example.com']],
          }),
        ),
        password: Type.Optional(
          Type.String({
            description:
              'Set a password for recipients to access the share. All recipients will use the same password.',
            examples: [null],
          }),
        ),
        recipients: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description: 'Email address of person you are inviting to the share',
                }),
              ),
              type: Type.Optional(
                Type.String({
                  description:
                    'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                }),
              ),
            }),
            {
              description:
                'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
            },
          ),
        ),
        requireEmail: Type.Optional(
          Type.Boolean({
            description: 'True if recipients must provide their email to view the share.',
            examples: [false],
          }),
        ),
        resources: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
            examples: [['/testfolder']],
          }),
        ),
        sendingLocalFiles: Type.Optional(
          Type.Boolean({
            description:
              'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
          }),
        ),
        type: Type.Union(
          [Type.Literal('shared_folder'), Type.Literal('receive'), Type.Literal('send')],
          {
            description: 'The type of share to create. See above for a description of each.',
            examples: ['shared_folder'],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/complete-send/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': Type.String({
          examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': Type.String({
          examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shares/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shares/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': Type.String({
          examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accessMode: Type.Optional(AccessModeSchema),
        embed: Type.Optional(
          Type.Boolean({
            description: 'Whether the share can be embedded in another web page.',
            examples: [false],
          }),
        ),
        expiration: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'New expiration date and time for the share',
            examples: ['2017-09-25T14:12:10Z'],
          }),
        ),
        fileDropCreateFolders: Type.Optional(
          Type.Boolean({
            description:
              'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
            examples: [false],
          }),
        ),
        hasNotification: Type.Optional(
          Type.Boolean({
            description: 'Whether delivery receipts should be sent for this share.',
            examples: [false],
          }),
        ),
        isPublic: Type.Optional(
          Type.Boolean({
            description:
              'Whether people can visit the share without following a link from an invitation email',
            examples: [true],
          }),
        ),
        messageBody: Type.Optional(
          Type.String({
            description:
              'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
            examples: [null],
          }),
        ),
        messageSubject: Type.Optional(
          Type.String({
            description:
              'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
            examples: ['Invitation to a shared folder'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name of the share.', examples: ['Shared Folder'] }),
        ),
        notificationEmails: Type.Optional(
          Type.Array(Type.String({ format: 'email' }), {
            description:
              'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
            examples: [['notify@example.com', 'notify2@example.com']],
          }),
        ),
        password: Type.Optional(
          Type.String({
            description:
              'New password for the share. To leave the password unchanged, do not send this parameter.',
            examples: [null],
          }),
        ),
        recipients: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description: 'Email address of person you are inviting to the share',
                }),
              ),
              type: Type.Optional(
                Type.String({
                  description:
                    'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                }),
              ),
            }),
            {
              description:
                'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
            },
          ),
        ),
        requireEmail: Type.Optional(
          Type.Boolean({
            description:
              'Whether visitors to the share will be required to enter their email in order to access the share.',
            examples: [false],
          }),
        ),
        resources: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
            examples: [['/testfolder']],
          }),
        ),
        status: Type.Optional(
          Type.Integer({
            description:
              'New status for the share. You can set an active share to inactive by setting the status to **0**',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
