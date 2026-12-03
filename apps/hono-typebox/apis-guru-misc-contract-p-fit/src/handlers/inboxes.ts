import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { InboxModelPatchSchema, InboxModelPostSchema } from '../components'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', InboxModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', InboxModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/document_versions',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/documents',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/documents',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        how: Type.Optional(
          Type.Union([Type.Literal('FULL'), Type.Literal('SOURCE_FILES')], { default: 'FULL' }),
        ),
        what: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('DONE')], { default: 'ALL' }),
        ),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/paginated',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_receive_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_receive_date: Type.Optional(Type.String({ format: 'date-time' })),
        order_by: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/reprocess',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ default: 'predicted' })),
        reviewer: Type.Optional(
          Type.Union([Type.Literal('Human'), Type.Literal('Machine')], { default: 'Machine' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        hints: Type.Optional(
          Type.String({
            description:
              'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
