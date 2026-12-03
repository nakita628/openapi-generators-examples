import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      type({
        'type?':
          "'file' | 'folder' | 'shared_folder' | 'send_receipt' | 'share_receipt' | 'file_drop'",
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include?': "'resource' | 'share' | 'user'",
        'action?': "'connect' | 'download' | 'upload' | 'delete' | 'all'",
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        action: type("'upload' | 'download' | 'delete' | 'all'").describe(
          'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
        ),
        'message?': type('string').describe('Custom message to include in notification emails.'),
        'recipients?': type('string.email[]').describe(
          "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
        ),
        resource: type('string').describe(
          'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
        ),
        sendEmail: type('boolean').describe(
          'Set to true if the user should be notified by email when the notification is triggered.',
        ),
        type: type("'file' | 'folder'").describe(
          "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
        ),
        usernames: type('string[]').describe(
          "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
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
    '/notifications/:id',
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
    sValidator(
      'json',
      type({
        'action?': type("'upload' | 'download' | 'delete' | 'all'").describe(
          'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
        ),
        'message?': type('string').describe(
          'Custom message to insert into the notification emails, along with the matching activity.',
        ),
        'recipients?': type('string.email[]').describe(
          "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
        ),
        'sendEmail?': type('boolean').describe(
          'Whether an email should be sent to the recipients when matching activity happens.',
        ),
        'usernames?': type('string[]').describe(
          "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
