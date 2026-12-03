import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CodeHexSchema,
  IdReadOnlySchema,
  ItemSchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  ItemUpdateSchema,
  LabelSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/items',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ format: 'date-time' })),
        after_id: Type.Optional(Type.String()),
        after_code: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        before_id: Type.Optional(Type.String()),
        before_code: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        from_id: Type.Optional(Type.String()),
        from_code: Type.Optional(Type.String()),
        id_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        populate: Type.Optional(Type.String()),
        results_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        select: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String({ default: '-id' })),
        until: Type.Optional(Type.String()),
        until_id: Type.Optional(Type.String()),
        timeout_s: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until_code: Type.Optional(Type.String()),
        id: Type.Optional(IdReadOnlySchema),
        time_created: Type.Optional(TimeCreatedSchema),
        time_updated: Type.Optional(TimeUpdatedSchema),
        code_hex: Type.Optional(CodeHexSchema),
        is_present: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        label: Type.Optional(LabelSchema),
        location: Type.Optional(IdReadOnlySchema),
        metadata: Type.Optional(Type.String()),
        move_count: Type.Optional(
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
        protocol: Type.Optional(ItemProtocolSchema),
        sets: Type.Optional(IdReadOnlySchema),
        technology: Type.Optional(TechnologySchema),
        text: Type.Optional(Type.String()),
        time_last_present: Type.Optional(Type.String()),
        time_moved: Type.Optional(TimeMovedSchema),
        type: Type.Optional(ItemTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/items', tbValidator('json', ItemSchema), (c) => { throw new Error('Not implemented') })
  .get('/items/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/items/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ItemUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/items/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
