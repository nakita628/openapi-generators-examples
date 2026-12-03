import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AssetTypeSchema, CreateAccountSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    tbValidator(
      'query',
      Type.Object({
        skip: Type.Optional(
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
        take: Type.Optional(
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
        asset_type: Type.Optional(AssetTypeSchema),
        identifier: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Return only accounts, matching the specified identifier.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', tbValidator('json', CreateAccountSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:accountId',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        account_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
