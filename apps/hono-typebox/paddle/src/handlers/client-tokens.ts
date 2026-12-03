import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ClientTokensStatusQuerySchema,
  ClientTokenCreateSchema,
  ClientTokenUpdateSchema,
} from '../components'

export const clientTokensHandler = new Hono()
  .get(
    '/client-tokens',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(ClientTokensStatusQuerySchema, { default: ['active'] })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/client-tokens', tbValidator('json', ClientTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/client-tokens/:client_token_id',
    tbValidator('param', Type.Object({ client_token_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/client-tokens/:client_token_id',
    tbValidator('param', Type.Object({ client_token_id: Type.String() })),
    tbValidator('json', ClientTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
