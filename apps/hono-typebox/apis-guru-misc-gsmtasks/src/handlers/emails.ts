import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EmailSchema, PatchedEmailSchema } from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails/',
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
        from_email: Type.Optional(Type.String()),
        from_email__icontains: Type.Optional(Type.String()),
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
        received_at__date: Type.Optional(Type.String({ format: 'date' })),
        received_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        received_at__gt: Type.Optional(Type.String()),
        received_at__gt_or_isnull: Type.Optional(Type.String()),
        received_at__gte: Type.Optional(Type.String()),
        received_at__gte_or_isnull: Type.Optional(Type.String()),
        received_at__lt: Type.Optional(Type.String()),
        received_at__lt_or_isnull: Type.Optional(Type.String()),
        received_at__lte: Type.Optional(Type.String()),
        received_at__lte_or_isnull: Type.Optional(Type.String()),
        reply_to_email: Type.Optional(Type.String()),
        reply_to_email__icontains: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        sent_at__date: Type.Optional(Type.String({ format: 'date' })),
        sent_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        sent_at__gt: Type.Optional(Type.String()),
        sent_at__gt_or_isnull: Type.Optional(Type.String()),
        sent_at__gte: Type.Optional(Type.String()),
        sent_at__gte_or_isnull: Type.Optional(Type.String()),
        sent_at__lt: Type.Optional(Type.String()),
        sent_at__lt_or_isnull: Type.Optional(Type.String()),
        sent_at__lte: Type.Optional(Type.String()),
        sent_at__lte_or_isnull: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('queued'),
            Type.Literal('over_quota'),
            Type.Literal('sent'),
            Type.Literal('failed'),
            Type.Literal('received'),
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
    '/emails/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', EmailSchema),
    tbValidator('form', EmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:id/',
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
    '/emails/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', EmailSchema),
    tbValidator('form', EmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/emails/:id/',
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
    '/emails/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PatchedEmailSchema),
    tbValidator('form', PatchedEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:id/resend/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', EmailSchema),
    tbValidator('form', EmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
