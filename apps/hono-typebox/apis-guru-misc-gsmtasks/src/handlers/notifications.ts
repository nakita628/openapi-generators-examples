import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AssigneeProximityEnumSchema,
  BlankEnumSchema,
  EventEnumSchema,
  MethodEnumSchema,
  NotificationSchema,
  NullEnumSchema,
  RecipientEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/',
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
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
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
        recipient: Type.Optional(
          Type.Union([
            Type.Literal('account'),
            Type.Literal('assignee'),
            Type.Literal('orderer'),
            Type.Literal('contact'),
            Type.Literal('client'),
          ]),
        ),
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
        task: Type.Optional(Type.String()),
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
        via_app: Type.Optional(Type.String()),
        via_email: Type.Optional(Type.String()),
        via_sms: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', NotificationSchema),
    tbValidator(
      'form',
      Type.Object({
        add_tracking_link: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        assignee_proximity: Type.Optional(
          Type.Union([
            Type.Union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema]),
            Type.Null(),
          ]),
        ),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        emails: Type.Optional(
          Type.Union([Type.Array(Type.String({ format: 'email' })), Type.Null()]),
        ),
        event: Type.Optional(
          Type.Union([Type.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
        ),
        id: Type.String({ format: 'uuid', readOnly: true }),
        message: Type.Optional(Type.String()),
        method: MethodEnumSchema,
        phones: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
        recipient: Type.Optional(
          Type.Union([
            Type.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema]),
            Type.Null(),
          ]),
        ),
        sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        sms_count: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        state: Type.Optional(
          Type.Union([
            Type.Union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema]),
            Type.Null(),
          ]),
        ),
        task: Type.String({ format: 'uri' }),
        template: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
        via_app: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        via_email: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        via_sms: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
