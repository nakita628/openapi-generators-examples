import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EmailStateEnumSchema, PatchedSMSSchema, SMSSchema } from '../components'

export const smsHandler = new Hono()
  .get(
    '/sms/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        alphanumeric_sender_id: Type.Optional(Type.String()),
        alphanumeric_sender_id__icontains: Type.Optional(Type.String()),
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
        phone: Type.Optional(Type.String()),
        phone__icontains: Type.Optional(Type.String()),
        price: Type.Optional(Type.String()),
        price__gt: Type.Optional(Type.String()),
        price__gte: Type.Optional(Type.String()),
        price__lt: Type.Optional(Type.String()),
        price__lte: Type.Optional(Type.String()),
        provider: Type.Optional(Type.Union([Type.Literal('twilio'), Type.Literal('smsapi')])),
        provider__in: Type.Optional(Type.String()),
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
        search: Type.Optional(Type.String()),
        segments_count: Type.Optional(Type.String()),
        segments_count__gt: Type.Optional(Type.String()),
        segments_count__gte: Type.Optional(Type.String()),
        segments_count__lt: Type.Optional(Type.String()),
        segments_count__lte: Type.Optional(Type.String()),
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
    '/sms/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', SMSSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.String({ format: 'uri' }),
        alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        external_id: Type.Optional(Type.String({ maxLength: 34 })),
        failed_at: Type.String({ format: 'date-time', readOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        notification: Type.String({ format: 'uri', readOnly: true }),
        phone: Type.String({ maxLength: 128 }),
        received_at: Type.String({ format: 'date-time', readOnly: true }),
        segments_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sender: Type.String({ format: 'uri', readOnly: true }),
        sent_at: Type.String({ format: 'date-time', readOnly: true }),
        state: EmailStateEnumSchema,
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/:id/',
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
    '/sms/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', SMSSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.String({ format: 'uri' }),
        alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        external_id: Type.Optional(Type.String({ maxLength: 34 })),
        failed_at: Type.String({ format: 'date-time', readOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        notification: Type.String({ format: 'uri', readOnly: true }),
        phone: Type.String({ maxLength: 128 }),
        received_at: Type.String({ format: 'date-time', readOnly: true }),
        segments_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sender: Type.String({ format: 'uri', readOnly: true }),
        sent_at: Type.String({ format: 'date-time', readOnly: true }),
        state: EmailStateEnumSchema,
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/:id/',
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
    '/sms/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PatchedSMSSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Optional(Type.String({ format: 'uri' })),
        alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
        created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        external_id: Type.Optional(Type.String({ maxLength: 34 })),
        failed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        notification: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        phone: Type.Optional(Type.String({ maxLength: 128 })),
        received_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        segments_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sender: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        sent_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        state: Type.Optional(EmailStateEnumSchema),
        url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/:id/resend/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', SMSSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.String({ format: 'uri' }),
        alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        external_id: Type.Optional(Type.String({ maxLength: 34 })),
        failed_at: Type.String({ format: 'date-time', readOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        notification: Type.String({ format: 'uri', readOnly: true }),
        phone: Type.String({ maxLength: 128 }),
        received_at: Type.String({ format: 'date-time', readOnly: true }),
        segments_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sender: Type.String({ format: 'uri', readOnly: true }),
        sent_at: Type.String({ format: 'date-time', readOnly: true }),
        state: EmailStateEnumSchema,
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
