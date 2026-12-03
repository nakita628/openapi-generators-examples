import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SendEmailRequestSchema, ShareEmailOptionsSchema } from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails',
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 256 })) }),
    ),
    tbValidator('json', SendEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id',
    tbValidator('param', Type.Object({ email_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/emails/:email_id',
    tbValidator('param', Type.Object({ email_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:email_id/cancel',
    tbValidator('param', Type.Object({ email_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:email_id/share',
    tbValidator('param', Type.Object({ email_id: Type.String() })),
    tbValidator('json', ShareEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/batch',
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 256 })) }),
    ),
    tbValidator('json', Type.Array(SendEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments',
    tbValidator('param', Type.Object({ email_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        after: Type.Optional(Type.String({ format: 'uuid' })),
        before: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        email_id: Type.String({ format: 'uuid' }),
        attachment_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        after: Type.Optional(Type.String({ format: 'uuid' })),
        before: Type.Optional(Type.String({ format: 'uuid' })),
        to: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id',
    tbValidator('param', Type.Object({ email_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments',
    tbValidator('param', Type.Object({ email_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        after: Type.Optional(Type.String({ format: 'uuid' })),
        before: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        email_id: Type.String({ format: 'uuid' }),
        attachment_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/metrics',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
        timezone: Type.Optional(Type.String({ default: 'UTC' })),
        granularity: Type.Optional(
          Type.Union(
            [
              Type.Literal('hourly'),
              Type.Literal('daily'),
              Type.Literal('weekly'),
              Type.Literal('monthly'),
            ],
            { default: 'daily' },
          ),
        ),
        metrics: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('received'),
              Type.Literal('delivered'),
              Type.Literal('complained'),
              Type.Literal('suppressed'),
              Type.Literal('bounced'),
              Type.Literal('bounced_transient'),
              Type.Literal('bounced_permanent'),
              Type.Literal('bounced_undetermined'),
              Type.Literal('opened'),
              Type.Literal('clicked'),
              Type.Literal('unsubscribed'),
              Type.Literal('delivery_delayed'),
              Type.Literal('failed'),
              Type.Literal('sent'),
              Type.Literal('unique_opened'),
              Type.Literal('unique_clicked'),
              Type.Literal('delivery_rate'),
              Type.Literal('open_rate'),
              Type.Literal('click_rate'),
              Type.Literal('bounce_rate'),
              Type.Literal('complaint_rate'),
              Type.Literal('unsubscribe_rate'),
            ]),
          ),
        ),
        dimensions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('period'),
              Type.Literal('domain'),
              Type.Literal('email'),
              Type.Literal('broadcast'),
            ]),
          ),
        ),
        domain_id: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        email_id: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        broadcast_id: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
