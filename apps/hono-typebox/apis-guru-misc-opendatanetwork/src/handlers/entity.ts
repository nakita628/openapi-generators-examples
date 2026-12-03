import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    tbValidator(
      'query',
      Type.Object({
        entity_id: Type.Optional(Type.String()),
        entity_name: Type.Optional(Type.String()),
        entity_type: Type.Optional(Type.String()),
        app_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entity/v1/:relation',
    tbValidator(
      'param',
      Type.Object({
        relation: Type.Union([
          Type.Literal('parent'),
          Type.Literal('child'),
          Type.Literal('sibling'),
          Type.Literal('peer'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        entity_id: Type.String(),
        variable_id: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '10',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        app_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
