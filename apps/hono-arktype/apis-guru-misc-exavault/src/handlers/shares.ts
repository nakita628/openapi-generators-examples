import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccessModeSchema } from '../components'

export const sharesHandler = new Hono()
  .get(
    '/shares',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'scope?': "'all' | 'active' | 'currentUser'",
        'sort?': "'created' | '-created'",
        'type?': "'receive' | 'shared_folder' | 'send'",
        'include?': 'string',
        'name?': 'string',
        'recipient?': 'string',
        'message?': 'string',
        'username?': 'string',
        'search?': 'string',
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        'accessMode?': AccessModeSchema,
        'embed?': type('boolean').describe('Whether this share can be embedded within a web page.'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
        ),
        'fileDropCreateFolders?': type('boolean').describe(
          'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
        ),
        'hasNotification?': type('boolean').describe('Whether delivery receipts should be sent.'),
        'isPublic?': type('boolean').describe(
          'Whether someone can visit the share without following a personalized recipient link.',
        ),
        'messageBody?': type('string').describe(
          'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
        ),
        'messageSubject?': type('string').describe(
          'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
        ),
        name: type('string').describe(
          'A name for the share. This will be visible on the page that recipients visit. ',
        ),
        'notificationEmails?': type('string.email[]').describe(
          'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
        ),
        'password?': type('string').describe(
          'Set a password for recipients to access the share. All recipients will use the same password.',
        ),
        'recipients?': type(
          type({
            'email?': type('string.email').describe(
              'Email address of person you are inviting to the share',
            ),
            'type?': type('string').describe(
              'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
            ),
          }),
        )
          .array()
          .describe(
            'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
          ),
        'requireEmail?': type('boolean').describe(
          'True if recipients must provide their email to view the share.',
        ),
        'resources?': type('string[]').describe(
          'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
        ),
        'sendingLocalFiles?': type('boolean').describe(
          'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
        ),
        type: type("'shared_folder' | 'receive' | 'send'").describe(
          'The type of share to create. See above for a description of each.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/complete-send/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shares/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shares/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        'accessMode?': AccessModeSchema,
        'embed?': type('boolean').describe(
          'Whether the share can be embedded in another web page.',
        ),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('New expiration date and time for the share'),
        'fileDropCreateFolders?': type('boolean').describe(
          'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
        ),
        'hasNotification?': type('boolean').describe(
          'Whether delivery receipts should be sent for this share.',
        ),
        'isPublic?': type('boolean').describe(
          'Whether people can visit the share without following a link from an invitation email',
        ),
        'messageBody?': type('string').describe(
          'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
        ),
        'messageSubject?': type('string').describe(
          'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
        ),
        'name?': type('string').describe('Name of the share.'),
        'notificationEmails?': type('string.email[]').describe(
          'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
        ),
        'password?': type('string').describe(
          'New password for the share. To leave the password unchanged, do not send this parameter.',
        ),
        'recipients?': type(
          type({
            'email?': type('string.email').describe(
              'Email address of person you are inviting to the share',
            ),
            'type?': type('string').describe(
              'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
            ),
          }),
        )
          .array()
          .describe(
            'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
          ),
        'requireEmail?': type('boolean').describe(
          'Whether visitors to the share will be required to enter their email in order to access the share.',
        ),
        'resources?': type('string[]').describe(
          'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
        ),
        'status?': type('number.integer').describe(
          'New status for the share. You can set an active share to inactive by setting the status to **0**',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
