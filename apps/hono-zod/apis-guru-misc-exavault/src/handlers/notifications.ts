import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      z.object({
        type: z
          .enum(['file', 'folder', 'shared_folder', 'send_receipt', 'share_receipt', 'file_drop'])
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        sort: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        include: z.enum(['resource', 'share', 'user']).exactOptional(),
        action: z
          .enum(['connect', 'download', 'upload', 'delete', 'all'])
          .meta({ examples: ['all'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['upload', 'download', 'delete', 'all'])
          .meta({
            description:
              'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            examples: ['upload'],
          }),
        message: z
          .string()
          .meta({ description: 'Custom message to include in notification emails.' })
          .exactOptional(),
        recipients: z
          .array(z.email())
          .meta({
            description:
              "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
            examples: [['myemail@example.com']],
          })
          .exactOptional(),
        resource: z
          .string()
          .meta({
            description:
              'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
          }),
        sendEmail: z
          .boolean()
          .meta({
            description:
              'Set to true if the user should be notified by email when the notification is triggered.',
            examples: [true],
          }),
        type: z
          .enum(['file', 'folder'])
          .meta({
            description:
              "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
            examples: ['file'],
          }),
        usernames: z
          .array(z.string())
          .meta({
            description:
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['upload', 'download', 'delete', 'all'])
          .meta({
            description:
              'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            examples: ['all'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Custom message to insert into the notification emails, along with the matching activity.',
          })
          .exactOptional(),
        recipients: z
          .array(z.email())
          .meta({
            description:
              "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
            examples: [['myemail@example.com']],
          })
          .exactOptional(),
        sendEmail: z
          .boolean()
          .meta({
            description:
              'Whether an email should be sent to the recipients when matching activity happens.',
            examples: [true],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
            examples: [['notice_user_all']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
