import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PatchedRecurrenceSchema, RecurrenceSchema, TimezoneEnumSchema } from '../components'

export const recurrencesHandler = new Hono()
  .get(
    '/recurrences/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String({ format: 'uuid' })),
        account__in: Type.Optional(Type.String()),
        assign_worker: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        assignee: Type.Optional(Type.String({ format: 'uuid' })),
        assignee__in: Type.Optional(Type.String()),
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
        created_by: Type.Optional(Type.String({ format: 'uuid' })),
        created_by__in: Type.Optional(Type.String()),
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
        is_active: Type.Optional(Type.String()),
        last_errored_at__date: Type.Optional(Type.String({ format: 'date' })),
        last_errored_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        last_errored_at__gt: Type.Optional(Type.String()),
        last_errored_at__gt_or_isnull: Type.Optional(Type.String()),
        last_errored_at__gte: Type.Optional(Type.String()),
        last_errored_at__gte_or_isnull: Type.Optional(Type.String()),
        last_errored_at__lt: Type.Optional(Type.String()),
        last_errored_at__lt_or_isnull: Type.Optional(Type.String()),
        last_errored_at__lte: Type.Optional(Type.String()),
        last_errored_at__lte_or_isnull: Type.Optional(Type.String()),
        last_recurred_at__date: Type.Optional(Type.String({ format: 'date' })),
        last_recurred_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        last_recurred_at__gt: Type.Optional(Type.String()),
        last_recurred_at__gt_or_isnull: Type.Optional(Type.String()),
        last_recurred_at__gte: Type.Optional(Type.String()),
        last_recurred_at__gte_or_isnull: Type.Optional(Type.String()),
        last_recurred_at__lt: Type.Optional(Type.String()),
        last_recurred_at__lt_or_isnull: Type.Optional(Type.String()),
        last_recurred_at__lte: Type.Optional(Type.String()),
        last_recurred_at__lte_or_isnull: Type.Optional(Type.String()),
        last_scheduled_at__date: Type.Optional(Type.String({ format: 'date' })),
        last_scheduled_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        last_scheduled_at__gt: Type.Optional(Type.String()),
        last_scheduled_at__gt_or_isnull: Type.Optional(Type.String()),
        last_scheduled_at__gte: Type.Optional(Type.String()),
        last_scheduled_at__gte_or_isnull: Type.Optional(Type.String()),
        last_scheduled_at__lt: Type.Optional(Type.String()),
        last_scheduled_at__lt_or_isnull: Type.Optional(Type.String()),
        last_scheduled_at__lte: Type.Optional(Type.String()),
        last_scheduled_at__lte_or_isnull: Type.Optional(Type.String()),
        next_scheduled_at__date: Type.Optional(Type.String({ format: 'date' })),
        next_scheduled_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        next_scheduled_at__gt: Type.Optional(Type.String()),
        next_scheduled_at__gt_or_isnull: Type.Optional(Type.String()),
        next_scheduled_at__gte: Type.Optional(Type.String()),
        next_scheduled_at__gte_or_isnull: Type.Optional(Type.String()),
        next_scheduled_at__lt: Type.Optional(Type.String()),
        next_scheduled_at__lt_or_isnull: Type.Optional(Type.String()),
        next_scheduled_at__lte: Type.Optional(Type.String()),
        next_scheduled_at__lte_or_isnull: Type.Optional(Type.String()),
        order: Type.Optional(Type.String({ format: 'uuid' })),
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
        search: Type.Optional(Type.String()),
        tasks_data__address__formatted_address__exact: Type.Optional(Type.String()),
        tasks_data__address__formatted_address__icontains: Type.Optional(Type.String()),
        tasks_data__address__formatted_address__in: Type.Optional(Type.String()),
        tasks_data__category__exact: Type.Optional(Type.String()),
        tasks_data__category__in: Type.Optional(Type.String()),
        tasks_data__contact__company__exact: Type.Optional(Type.String()),
        tasks_data__contact__company__icontains: Type.Optional(Type.String()),
        tasks_data__contact__company__in: Type.Optional(Type.String()),
        tasks_data__contact__emails__contains: Type.Optional(Type.String()),
        tasks_data__contact__emails__isnull: Type.Optional(Type.String()),
        tasks_data__contact__name__exact: Type.Optional(Type.String()),
        tasks_data__contact__name__icontains: Type.Optional(Type.String()),
        tasks_data__contact__name__in: Type.Optional(Type.String()),
        tasks_data__contact__notes__exact: Type.Optional(Type.String()),
        tasks_data__contact__notes__icontains: Type.Optional(Type.String()),
        tasks_data__contact__phones__contains: Type.Optional(Type.String()),
        tasks_data__contact__phones__isnull: Type.Optional(Type.String()),
        tasks_data__description__icontains: Type.Optional(Type.String()),
        tasks_data__state__exact: Type.Optional(Type.String()),
        tasks_data__state__in: Type.Optional(Type.String()),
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
    '/recurrences/',
    tbValidator('json', RecurrenceSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.String({ format: 'uri' }),
        assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        created_by: Type.String({ format: 'uri', readOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        is_active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_recurred_at: Type.String({ format: 'date-time', readOnly: true }),
        last_scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
        next_scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
        order: Type.String({ format: 'uri' }),
        rrule: Type.String(),
        tasks_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
        timezone: Type.Optional(TimezoneEnumSchema),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recurrences/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recurrences/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', RecurrenceSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.String({ format: 'uri' }),
        assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        created_by: Type.String({ format: 'uri', readOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        is_active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_recurred_at: Type.String({ format: 'date-time', readOnly: true }),
        last_scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
        next_scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
        order: Type.String({ format: 'uri' }),
        rrule: Type.String(),
        tasks_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
        timezone: Type.Optional(TimezoneEnumSchema),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/recurrences/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedRecurrenceSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Optional(Type.String({ format: 'uri' })),
        assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        created_by: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
        is_active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_recurred_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        last_scheduled_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        next_scheduled_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        order: Type.Optional(Type.String({ format: 'uri' })),
        rrule: Type.Optional(Type.String()),
        tasks_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
        timezone: Type.Optional(TimezoneEnumSchema),
        updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
