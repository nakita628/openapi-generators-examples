import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const taskEventsHandler = new Hono()
  .get(
    '/task_events/',
    tbValidator(
      'query',
      Type.Object({
        assignee: Type.Optional(Type.String()),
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
        field: Type.Optional(
          Type.Union([Type.Literal(''), Type.Literal('state'), Type.Literal('assignee_proximity')]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        from_state: Type.Optional(
          Type.Union([
            Type.Literal('unassigned'),
            Type.Literal('assigned'),
            Type.Literal('accepted'),
            Type.Literal('transit'),
            Type.Literal('active'),
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('cancelled'),
            Type.Literal('away'),
            Type.Literal('near'),
          ]),
        ),
        from_state__in: Type.Optional(Type.String()),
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
        task: Type.Optional(Type.String()),
        task__account: Type.Optional(Type.String()),
        to_state: Type.Optional(
          Type.Union([
            Type.Literal('unassigned'),
            Type.Literal('assigned'),
            Type.Literal('accepted'),
            Type.Literal('transit'),
            Type.Literal('active'),
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('cancelled'),
            Type.Literal('away'),
            Type.Literal('near'),
          ]),
        ),
        to_state__in: Type.Optional(Type.String()),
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
        user: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_events/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
