import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AuthenticationProviderCreateSchema,
  UpdateAuthenticationProviderRequestSchema,
} from '../components'

export const authenticationProvidersHandler = new Hono()
  .get(
    '/authentication_providers',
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
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('short_name'),
              Type.Literal('-short_name'),
              Type.Literal('active'),
              Type.Literal('-active'),
              Type.Literal('created_at'),
              Type.Literal('-created_at'),
              Type.Literal('updated_at'),
              Type.Literal('-updated_at'),
            ],
            { examples: ['name'], default: '-created_at' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication_providers',
    tbValidator('json', AuthenticationProviderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authentication_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateAuthenticationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
