import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateManagedAccountRequestSchema } from '../components'

export const managedAccountsHandler = new Hono()
  .get(
    '/managed_accounts',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[email][contains]': Type.Optional(Type.String({ default: 'null' })),
        'filter[email][eq]': Type.Optional(Type.String({ default: 'null' })),
        sort: Type.Optional(
          Type.Union([Type.Literal('created_at'), Type.Literal('email')], {
            examples: ['email'],
            default: 'created_at',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/managed_accounts', tbValidator('json', CreateManagedAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/managed_accounts/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/managed_accounts/:id/actions/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed_accounts/:id/actions/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
