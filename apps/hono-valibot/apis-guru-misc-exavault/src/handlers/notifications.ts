import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      v.object({
        type: v.optional(
          v.picklist([
            'file',
            'folder',
            'shared_folder',
            'send_receipt',
            'share_receipt',
            'file_drop',
          ]),
        ),
        offset: v.pipe(
          v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        include: v.optional(v.picklist(['resource', 'share', 'user'])),
        action: v.optional(
          v.pipe(
            v.picklist(['connect', 'download', 'upload', 'delete', 'all']),
            v.metadata({ examples: ['all'] }),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['upload', 'download', 'delete', 'all']),
          v.description(
            'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
          ),
          v.metadata({ examples: ['upload'] }),
        ),
        message: v.optional(
          v.pipe(v.string(), v.description('Custom message to include in notification emails.')),
        ),
        recipients: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
            ),
            v.metadata({ examples: [['myemail@example.com']] }),
          ),
        ),
        resource: v.pipe(
          v.string(),
          v.description(
            'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
          ),
        ),
        sendEmail: v.pipe(
          v.boolean(),
          v.description(
            'Set to true if the user should be notified by email when the notification is triggered.',
          ),
          v.metadata({ examples: [true] }),
        ),
        type: v.pipe(
          v.picklist(['file', 'folder']),
          v.description(
            "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
          ),
          v.metadata({ examples: ['file'] }),
        ),
        usernames: v.pipe(
          v.array(v.string()),
          v.description(
            "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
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
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/:id',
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
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          action: v.pipe(
            v.picklist(['upload', 'download', 'delete', 'all']),
            v.description(
              'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            ),
            v.metadata({ examples: ['all'] }),
          ),
          message: v.pipe(
            v.string(),
            v.description(
              'Custom message to insert into the notification emails, along with the matching activity.',
            ),
          ),
          recipients: v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
            ),
            v.metadata({ examples: [['myemail@example.com']] }),
          ),
          sendEmail: v.pipe(
            v.boolean(),
            v.description(
              'Whether an email should be sent to the recipients when matching activity happens.',
            ),
            v.metadata({ examples: [true] }),
          ),
          usernames: v.pipe(
            v.array(v.string()),
            v.description(
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
            ),
            v.metadata({ examples: [['notice_user_all']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
