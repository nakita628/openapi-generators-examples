import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ActiveWidgetSchema,
  ListOrderTypeSchema,
  NotificationSubscriptionSchema,
  PaymentInfoSchema,
  ProfilePictureUploadSchema,
  SuspendUserRequestSchema,
  UserUpdateContentSchema,
} from '../components'

export const userIdHandler = new Hono()
  .get(
    '/:userId',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserUpdateContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/approve',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:userId/delete-account',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/documents',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        recent: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        type_filter: z
          .enum([
            'ALL',
            'TEXT_DOCUMENTS',
            'PRESENTATIONS',
            'SPREADSHEETS',
            'PDFS',
            'IMAGES',
            'SUBTITLES',
            'DESIGNS',
            'LOCALIZATION',
            'WEB',
            'STYLE_GUIDES',
            'GLOSSARIES',
          ])
          .default('ALL')
          .exactOptional(),
        language_code: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        order_by: z
          .enum(['id', 'updated_at', 'created_at', 'name'])
          .default('updated_at')
          .exactOptional(),
        order_type: ListOrderTypeSchema.default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/downgrade-proofreader',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/earnings',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/freeze-account',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/make-proofreader',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/notifications/subscribe',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', NotificationSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/notifications/unsubscribe',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', NotificationSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/payment',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/payment',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', PaymentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/permissions',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/profile-picture',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ProfilePictureUploadSchema),
    sValidator('form', ProfilePictureUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/projects/vendor',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        joined: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/reject',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/resend-email-confirmation',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/responsivity',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats/popular-pairs',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats/projects',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/suspend',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SuspendUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/unfreeze-account',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/user-groups',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/user-groups',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ActiveWidgetSchema),
    (c) => { throw new Error('Not implemented') },
  )
