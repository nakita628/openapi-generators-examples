import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AssetSchema, AssetStatusQueryParamSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/Assets',
    tbValidator(
      'query',
      Type.Object({
        status: AssetStatusQueryParamSchema,
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['5'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('AssetType'),
              Type.Literal('AssetName'),
              Type.Literal('AssetNumber'),
              Type.Literal('PurchaseDate'),
              Type.Literal('PurchasePrice'),
              Type.Literal('DisposalDate'),
              Type.Literal('DisposalPrice'),
            ],
            { examples: ['AssetName'] },
          ),
        ),
        sortDirection: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['ASC'] }),
        ),
        filterBy: Type.Optional(Type.String({ examples: ['Company Car'] })),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Assets',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Assets/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['00000000-0000-0000-0000-000000000000'] }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
