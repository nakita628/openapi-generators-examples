import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const aiSessionsHandler = new Hono()
  .get(
    '/ai_sessions',
    tbValidator(
      'query',
      Type.Object({
        source: Type.Literal('api'),
        marker: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union(
            [Type.Literal('created_at'), Type.Literal('updated_at'), Type.Literal('name')],
            { default: 'updated_at' },
          ),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        client_ids: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai_sessions/:ai_session_id',
    tbValidator('param', Type.Object({ ai_session_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
