import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WorkingStateSchema } from '../components'

export const usersOnDutyLogHandler = new Hono()
  .get(
    '/users_on_duty_log/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        account_role: Type.Optional(Type.String()),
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
        mode: Type.Optional(Type.Union([Type.Literal('online'), Type.Literal('offline')])),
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
        status: Type.Optional(Type.Union([Type.Literal('on_duty'), Type.Literal('off_duty')])),
        timestamp__date: Type.Optional(Type.String({ format: 'date' })),
        timestamp__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        timestamp__gt: Type.Optional(Type.String()),
        timestamp__gt_or_isnull: Type.Optional(Type.String()),
        timestamp__gte: Type.Optional(Type.String()),
        timestamp__gte_or_isnull: Type.Optional(Type.String()),
        timestamp__lt: Type.Optional(Type.String()),
        timestamp__lt_or_isnull: Type.Optional(Type.String()),
        timestamp__lte: Type.Optional(Type.String()),
        timestamp__lte_or_isnull: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users_on_duty_log/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', WorkingStateSchema),
    tbValidator('form', WorkingStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users_on_duty_log/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
