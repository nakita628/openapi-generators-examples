import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccessModeSchema } from '../components'

export const sharesHandler = new Hono()
  .get(
    '/shares',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        scope: v.optional(v.picklist(['all', 'active', 'currentUser'])),
        sort: v.optional(v.picklist(['created', '-created'])),
        type: v.optional(v.picklist(['receive', 'shared_folder', 'send'])),
        include: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Customer*'] }))),
        recipient: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
        message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['submitted'] }))),
        username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['example'] }))),
        search: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares',
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.object({
        accessMode: v.optional(AccessModeSchema),
        embed: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this share can be embedded within a web page.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
            ),
            v.metadata({ examples: ['2017-09-25T14:12:10Z'] }),
          ),
        ),
        fileDropCreateFolders: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        hasNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether delivery receipts should be sent.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        isPublic: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether someone can visit the share without following a personalized recipient link.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        messageBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        messageSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
            ),
            v.metadata({ examples: ['Invitation to a shared folder'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'A name for the share. This will be visible on the page that recipients visit. ',
          ),
          v.metadata({ examples: ['Shared Folder'] }),
        ),
        notificationEmails: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
            ),
            v.metadata({ examples: [['notify@example.com', 'notify2@example.com']] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Set a password for recipients to access the share. All recipients will use the same password.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        recipients: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of person you are inviting to the share'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
            ),
          ),
        ),
        requireEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if recipients must provide their email to view the share.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        resources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
            ),
            v.metadata({ examples: [['/testfolder']] }),
          ),
        ),
        sendingLocalFiles: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['shared_folder', 'receive', 'send']),
          v.description('The type of share to create. See above for a description of each.'),
          v.metadata({ examples: ['shared_folder'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/complete-send/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [23241] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shares/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [23241] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shares/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [23241] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          accessMode: AccessModeSchema,
          embed: v.pipe(
            v.boolean(),
            v.description('Whether the share can be embedded in another web page.'),
            v.metadata({ examples: [false] }),
          ),
          expiration: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('New expiration date and time for the share'),
            v.metadata({ examples: ['2017-09-25T14:12:10Z'] }),
          ),
          fileDropCreateFolders: v.pipe(
            v.boolean(),
            v.description(
              'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
            ),
            v.metadata({ examples: [false] }),
          ),
          hasNotification: v.pipe(
            v.boolean(),
            v.description('Whether delivery receipts should be sent for this share.'),
            v.metadata({ examples: [false] }),
          ),
          isPublic: v.pipe(
            v.boolean(),
            v.description(
              'Whether people can visit the share without following a link from an invitation email',
            ),
            v.metadata({ examples: [true] }),
          ),
          messageBody: v.pipe(
            v.string(),
            v.description(
              'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
            ),
            v.metadata({ examples: [null] }),
          ),
          messageSubject: v.pipe(
            v.string(),
            v.description(
              'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
            ),
            v.metadata({ examples: ['Invitation to a shared folder'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the share.'),
            v.metadata({ examples: ['Shared Folder'] }),
          ),
          notificationEmails: v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
            ),
            v.metadata({ examples: [['notify@example.com', 'notify2@example.com']] }),
          ),
          password: v.pipe(
            v.string(),
            v.description(
              'New password for the share. To leave the password unchanged, do not send this parameter.',
            ),
            v.metadata({ examples: [null] }),
          ),
          recipients: v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of person you are inviting to the share'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
            ),
          ),
          requireEmail: v.pipe(
            v.boolean(),
            v.description(
              'Whether visitors to the share will be required to enter their email in order to access the share.',
            ),
            v.metadata({ examples: [false] }),
          ),
          resources: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
            ),
            v.metadata({ examples: [['/testfolder']] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'New status for the share. You can set an active share to inactive by setting the status to **0**',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
