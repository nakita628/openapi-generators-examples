import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PatchedPushNotificationSchema, PushNotificationSchema } from '../components'

export const pushNotificationsHandler = new Hono()
  .get(
    '/push_notifications/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        created_at__date: Type.Optional(Type.String({ format: 'date' })),
        created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        created_at__gt: Type.Optional(Type.String()),
        created_at__gt_or_isnull: Type.Optional(Type.String()),
        created_at__gte: Type.Optional(Type.String()),
        created_at__gte_or_isnull: Type.Optional(Type.String()),
        created_at__lt: Type.Optional(Type.String()),
        created_at__lt_or_isnull: Type.Optional(Type.String()),
        created_at__lte: Type.Optional(Type.String()),
        created_at__lte_or_isnull: Type.Optional(Type.String()),
        cursor: Type.Optional(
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
        event: Type.Optional(
          Type.Union([
            Type.Literal('create'),
            Type.Literal('assign'),
            Type.Literal('unassign'),
            Type.Literal('reject'),
            Type.Literal('accept'),
            Type.Literal('unaccept'),
            Type.Literal('transit'),
            Type.Literal('activate'),
            Type.Literal('complete'),
            Type.Literal('fail'),
            Type.Literal('cancel'),
            Type.Literal('assignee_near'),
            Type.Literal('assignee_away'),
            Type.Literal('updated'),
          ]),
        ),
        event__in: Type.Optional(Type.String()),
        external_id: Type.Optional(Type.String()),
        external_id__icontains: Type.Optional(Type.String()),
        failed_at__date: Type.Optional(Type.String({ format: 'date' })),
        failed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        failed_at__gt: Type.Optional(Type.String()),
        failed_at__gt_or_isnull: Type.Optional(Type.String()),
        failed_at__gte: Type.Optional(Type.String()),
        failed_at__gte_or_isnull: Type.Optional(Type.String()),
        failed_at__lt: Type.Optional(Type.String()),
        failed_at__lt_or_isnull: Type.Optional(Type.String()),
        failed_at__lte: Type.Optional(Type.String()),
        failed_at__lte_or_isnull: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        id: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        message__icontains: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        pending_at__date: Type.Optional(Type.String({ format: 'date' })),
        pending_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        pending_at__gt: Type.Optional(Type.String()),
        pending_at__gt_or_isnull: Type.Optional(Type.String()),
        pending_at__gte: Type.Optional(Type.String()),
        pending_at__gte_or_isnull: Type.Optional(Type.String()),
        pending_at__lt: Type.Optional(Type.String()),
        pending_at__lt_or_isnull: Type.Optional(Type.String()),
        pending_at__lte: Type.Optional(Type.String()),
        pending_at__lte_or_isnull: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('queued'),
            Type.Literal('pending'),
            Type.Literal('failed'),
            Type.Literal('sent'),
          ]),
        ),
        state__in: Type.Optional(Type.String()),
        subject: Type.Optional(Type.String()),
        subject__icontains: Type.Optional(Type.String()),
        updated_at__date: Type.Optional(Type.String({ format: 'date' })),
        updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        updated_at__gt: Type.Optional(Type.String()),
        updated_at__gt_or_isnull: Type.Optional(Type.String()),
        updated_at__gte: Type.Optional(Type.String()),
        updated_at__gte_or_isnull: Type.Optional(Type.String()),
        updated_at__lt: Type.Optional(Type.String()),
        updated_at__lt_or_isnull: Type.Optional(Type.String()),
        updated_at__lte: Type.Optional(Type.String()),
        updated_at__lte_or_isnull: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push_notifications/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PushNotificationSchema),
    tbValidator('form', PushNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push_notifications/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push_notifications/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PushNotificationSchema),
    tbValidator('form', PushNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push_notifications/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push_notifications/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PatchedPushNotificationSchema),
    tbValidator('form', PatchedPushNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push_notifications/:id/resend/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PushNotificationSchema),
    tbValidator('form', PushNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
