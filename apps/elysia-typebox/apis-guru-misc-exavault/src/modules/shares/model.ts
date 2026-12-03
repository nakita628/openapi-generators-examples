import { t, type UnwrapSchema } from 'elysia'
import { AccessModeSchema } from '../../components/schemas'

export const SharesModel = {
  listSharesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    scope: t.Optional(t.UnionEnum(['all', 'active', 'currentUser'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['created', '-created'], { default: undefined })),
    type: t.Optional(t.UnionEnum(['receive', 'shared_folder', 'send'], { default: undefined })),
    include: t.Optional(t.String()),
    name: t.Optional(t.String({ example: 'Customer*' })),
    recipient: t.Optional(t.String({ example: 'test@example.com' })),
    message: t.Optional(t.String({ example: 'submitted' })),
    username: t.Optional(t.String({ example: 'example' })),
    search: t.Optional(t.String()),
  }),
  listSharesHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addShareHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addShareBody: t.Object(
    {
      accessMode: t.Optional(AccessModeSchema),
      embed: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether this share can be embedded within a web page.',
        }),
      ),
      expiration: t.Optional(
        t.Date({
          example: '2017-09-25T14:12:10Z',
          description:
            'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
        }),
      ),
      fileDropCreateFolders: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
        }),
      ),
      hasNotification: t.Optional(
        t.Boolean({ example: false, description: 'Whether delivery receipts should be sent.' }),
      ),
      isPublic: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether someone can visit the share without following a personalized recipient link.',
        }),
      ),
      messageBody: t.Optional(
        t.String({
          example: null,
          description:
            'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
        }),
      ),
      messageSubject: t.Optional(
        t.String({
          example: 'Invitation to a shared folder',
          description:
            'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
        }),
      ),
      name: t.String({
        example: 'Shared Folder',
        description:
          'A name for the share. This will be visible on the page that recipients visit. ',
      }),
      notificationEmails: t.Optional(
        t.Array(t.String({ format: 'email' }), {
          example: ['notify@example.com', 'notify2@example.com'],
          description:
            'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
        }),
      ),
      password: t.Optional(
        t.String({
          example: null,
          description:
            'Set a password for recipients to access the share. All recipients will use the same password.',
        }),
      ),
      recipients: t.Optional(
        t.Array(
          t.Object({
            email: t.Optional(
              t.String({
                format: 'email',
                description: 'Email address of person you are inviting to the share',
              }),
            ),
            type: t.Optional(
              t.String({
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
      requireEmail: t.Optional(
        t.Boolean({
          example: false,
          description: 'True if recipients must provide their email to view the share.',
        }),
      ),
      resources: t.Optional(
        t.Array(t.String(), {
          example: ['/testfolder'],
          description:
            'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
        }),
      ),
      sendingLocalFiles: t.Optional(
        t.Boolean({
          description:
            'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
        }),
      ),
      type: t.UnionEnum(['shared_folder', 'receive', 'send'], {
        example: 'shared_folder',
        description: 'The type of share to create. See above for a description of each.',
        default: undefined,
      }),
    },
    { title: 'AddShareRequestBody' },
  ),
  completeDirectSendParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  completeDirectSendHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  getShareByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 23241 }),
  }),
  getShareByIdQuery: t.Object({ include: t.Optional(t.String()) }),
  getShareByIdHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  deleteShareByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 23241 }),
  }),
  deleteShareByIdHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String(),
  }),
  updateShareByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 23241 }),
  }),
  updateShareByIdHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  updateShareByIdBody: t.Object(
    {
      accessMode: t.Optional(AccessModeSchema),
      embed: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the share can be embedded in another web page.',
        }),
      ),
      expiration: t.Optional(
        t.Date({
          example: '2017-09-25T14:12:10Z',
          description: 'New expiration date and time for the share',
        }),
      ),
      fileDropCreateFolders: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
        }),
      ),
      hasNotification: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether delivery receipts should be sent for this share.',
        }),
      ),
      isPublic: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether people can visit the share without following a link from an invitation email',
        }),
      ),
      messageBody: t.Optional(
        t.String({
          example: null,
          description:
            'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
        }),
      ),
      messageSubject: t.Optional(
        t.String({
          example: 'Invitation to a shared folder',
          description:
            'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
        }),
      ),
      name: t.Optional(t.String({ example: 'Shared Folder', description: 'Name of the share.' })),
      notificationEmails: t.Optional(
        t.Array(t.String({ format: 'email' }), {
          example: ['notify@example.com', 'notify2@example.com'],
          description:
            'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
        }),
      ),
      password: t.Optional(
        t.String({
          example: null,
          description:
            'New password for the share. To leave the password unchanged, do not send this parameter.',
        }),
      ),
      recipients: t.Optional(
        t.Array(
          t.Object({
            email: t.Optional(
              t.String({
                format: 'email',
                description: 'Email address of person you are inviting to the share',
              }),
            ),
            type: t.Optional(
              t.String({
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
      requireEmail: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether visitors to the share will be required to enter their email in order to access the share.',
        }),
      ),
      resources: t.Optional(
        t.Array(t.String(), {
          example: ['/testfolder'],
          description:
            'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
        }),
      ),
      status: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'New status for the share. You can set an active share to inactive by setting the status to **0**',
        }),
      ),
    },
    { title: 'UpdateShareRequestBody' },
  ),
} as const

export type SharesModel = { [k in keyof typeof SharesModel]: UnwrapSchema<(typeof SharesModel)[k]> }
