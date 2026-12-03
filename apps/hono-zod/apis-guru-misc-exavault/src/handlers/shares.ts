import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccessModeSchema } from '../components'

export const sharesHandler = new Hono()
  .get(
    '/shares',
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        scope: z.enum(['all', 'active', 'currentUser']).exactOptional(),
        sort: z.enum(['created', '-created']).exactOptional(),
        type: z.enum(['receive', 'shared_folder', 'send']).exactOptional(),
        include: z.string().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Customer*'] })
          .exactOptional(),
        recipient: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['submitted'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['example'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        accessMode: AccessModeSchema.exactOptional(),
        embed: z
          .boolean()
          .meta({
            description: 'Whether this share can be embedded within a web page.',
            examples: [false],
          })
          .exactOptional(),
        expiration: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
            examples: ['2017-09-25T14:12:10Z'],
          })
          .exactOptional(),
        fileDropCreateFolders: z
          .boolean()
          .meta({
            description:
              'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
            examples: [false],
          })
          .exactOptional(),
        hasNotification: z
          .boolean()
          .meta({ description: 'Whether delivery receipts should be sent.', examples: [false] })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({
            description:
              'Whether someone can visit the share without following a personalized recipient link.',
            examples: [true],
          })
          .exactOptional(),
        messageBody: z
          .string()
          .meta({
            description:
              'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
            examples: [null],
          })
          .exactOptional(),
        messageSubject: z
          .string()
          .meta({
            description:
              'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
            examples: ['Invitation to a shared folder'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A name for the share. This will be visible on the page that recipients visit. ',
            examples: ['Shared Folder'],
          }),
        notificationEmails: z
          .array(z.email())
          .meta({
            description:
              'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
            examples: [['notify@example.com', 'notify2@example.com']],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'Set a password for recipients to access the share. All recipients will use the same password.',
            examples: [null],
          })
          .exactOptional(),
        recipients: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of person you are inviting to the share' })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
          })
          .exactOptional(),
        requireEmail: z
          .boolean()
          .meta({
            description: 'True if recipients must provide their email to view the share.',
            examples: [false],
          })
          .exactOptional(),
        resources: z
          .array(z.string())
          .meta({
            description:
              'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
            examples: [['/testfolder']],
          })
          .exactOptional(),
        sendingLocalFiles: z
          .boolean()
          .meta({
            description:
              'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
          })
          .exactOptional(),
        type: z
          .enum(['shared_folder', 'receive', 'send'])
          .meta({
            description: 'The type of share to create. See above for a description of each.',
            examples: ['shared_folder'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/complete-send/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z
          .string()
          .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [23241] }),
      }),
    ),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z
          .string()
          .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shares/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [23241] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shares/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [23241] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z
          .string()
          .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        accessMode: AccessModeSchema.exactOptional(),
        embed: z
          .boolean()
          .meta({
            description: 'Whether the share can be embedded in another web page.',
            examples: [false],
          })
          .exactOptional(),
        expiration: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'New expiration date and time for the share',
            examples: ['2017-09-25T14:12:10Z'],
          })
          .exactOptional(),
        fileDropCreateFolders: z
          .boolean()
          .meta({
            description:
              'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
            examples: [false],
          })
          .exactOptional(),
        hasNotification: z
          .boolean()
          .meta({
            description: 'Whether delivery receipts should be sent for this share.',
            examples: [false],
          })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({
            description:
              'Whether people can visit the share without following a link from an invitation email',
            examples: [true],
          })
          .exactOptional(),
        messageBody: z
          .string()
          .meta({
            description:
              'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
            examples: [null],
          })
          .exactOptional(),
        messageSubject: z
          .string()
          .meta({
            description:
              'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
            examples: ['Invitation to a shared folder'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the share.', examples: ['Shared Folder'] })
          .exactOptional(),
        notificationEmails: z
          .array(z.email())
          .meta({
            description:
              'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
            examples: [['notify@example.com', 'notify2@example.com']],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'New password for the share. To leave the password unchanged, do not send this parameter.',
            examples: [null],
          })
          .exactOptional(),
        recipients: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of person you are inviting to the share' })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
          })
          .exactOptional(),
        requireEmail: z
          .boolean()
          .meta({
            description:
              'Whether visitors to the share will be required to enter their email in order to access the share.',
            examples: [false],
          })
          .exactOptional(),
        resources: z
          .array(z.string())
          .meta({
            description:
              'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
            examples: [['/testfolder']],
          })
          .exactOptional(),
        status: z
          .int()
          .meta({
            description:
              'New status for the share. You can set an active share to inactive by setting the status to **0**',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
