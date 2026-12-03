import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ContactAddressBackgroundImportSchema } from '../components'

export const contactAddressImportHandler = new Hono()
  .get(
    '/contact_address_import/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        completed_at__date: Type.Optional(Type.String({ format: 'date' })),
        completed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        completed_at__gt: Type.Optional(Type.String()),
        completed_at__gt_or_isnull: Type.Optional(Type.String()),
        completed_at__gte: Type.Optional(Type.String()),
        completed_at__gte_or_isnull: Type.Optional(Type.String()),
        completed_at__lt: Type.Optional(Type.String()),
        completed_at__lt_or_isnull: Type.Optional(Type.String()),
        completed_at__lte: Type.Optional(Type.String()),
        completed_at__lte_or_isnull: Type.Optional(Type.String()),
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
        started_at__date: Type.Optional(Type.String({ format: 'date' })),
        started_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        started_at__gt: Type.Optional(Type.String()),
        started_at__gt_or_isnull: Type.Optional(Type.String()),
        started_at__gte: Type.Optional(Type.String()),
        started_at__gte_or_isnull: Type.Optional(Type.String()),
        started_at__lt: Type.Optional(Type.String()),
        started_at__lt_or_isnull: Type.Optional(Type.String()),
        started_at__lte: Type.Optional(Type.String()),
        started_at__lte_or_isnull: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('started'),
            Type.Literal('completed'),
            Type.Literal('failed'),
          ]),
        ),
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
    '/contact_address_import/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', ContactAddressBackgroundImportSchema),
    tbValidator('form', ContactAddressBackgroundImportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact_address_import/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
