import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const taskAddressFeaturesHandler = new Hono()
  .get(
    '/task_address_features/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        assignee: Type.Optional(Type.String()),
        category: Type.Optional(
          Type.Union([
            Type.Literal('assignment'),
            Type.Literal('pick_up'),
            Type.Literal('drop_off'),
            Type.Literal('warehouse'),
          ]),
        ),
        complete_after__date: Type.Optional(Type.String({ format: 'date' })),
        complete_after__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        complete_after__gt: Type.Optional(Type.String()),
        complete_after__gt_or_isnull: Type.Optional(Type.String()),
        complete_after__gte: Type.Optional(Type.String()),
        complete_after__gte_or_isnull: Type.Optional(Type.String()),
        complete_after__lt: Type.Optional(Type.String()),
        complete_after__lt_or_isnull: Type.Optional(Type.String()),
        complete_after__lte: Type.Optional(Type.String()),
        complete_after__lte_or_isnull: Type.Optional(Type.String()),
        complete_before__date: Type.Optional(Type.String({ format: 'date' })),
        complete_before__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        complete_before__gt: Type.Optional(Type.String()),
        complete_before__gt_or_isnull: Type.Optional(Type.String()),
        complete_before__gte: Type.Optional(Type.String()),
        complete_before__gte_or_isnull: Type.Optional(Type.String()),
        complete_before__lt: Type.Optional(Type.String()),
        complete_before__lt_or_isnull: Type.Optional(Type.String()),
        complete_before__lte: Type.Optional(Type.String()),
        complete_before__lte_or_isnull: Type.Optional(Type.String()),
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
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        owner: Type.Optional(Type.String()),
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
        position__date: Type.Optional(Type.String({ format: 'date' })),
        position__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        position__gt: Type.Optional(Type.String()),
        position__gt_or_isnull: Type.Optional(Type.String()),
        position__gte: Type.Optional(Type.String()),
        position__gte_or_isnull: Type.Optional(Type.String()),
        position__lt: Type.Optional(Type.String()),
        position__lt_or_isnull: Type.Optional(Type.String()),
        position__lte: Type.Optional(Type.String()),
        position__lte_or_isnull: Type.Optional(Type.String()),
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
  .get(
    '/task_address_features/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
