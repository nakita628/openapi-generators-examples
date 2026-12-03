import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AcceptSellerLeadRequestSchema,
  BulkUpsertSellerCommissionsRequestSchema,
  CreateSellerLeadRequestSchema,
  ResendSellerLeadRequestRequestSchema,
  UpsertMappingRequestSchema,
  UpsertSellerCommissionsRequestSchema,
  UpsertSellerRequestSchema,
} from '../components'

export const sellerRegisterHandler = new Hono()
  .get(
    '/seller-register/pvt/seller-leads',
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        isConnected: Type.Optional(Type.String({ default: '' })),
        search: Type.Optional(Type.String({ default: 'user email' })),
        status: Type.Optional(Type.String({ default: 'invited' })),
        orderBy: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/seller-leads',
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexample' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', CreateSellerLeadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    tbValidator('param', Type.Object({ sellerLeadId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    tbValidator('param', Type.Object({ sellerLeadId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', AcceptSellerLeadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    tbValidator('param', Type.Object({ sellerLeadId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/seller',
    tbValidator('param', Type.Object({ sellerLeadId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        isActive: Type.Optional(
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/status',
    tbValidator('param', Type.Object({ sellerLeadId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', ResendSellerLeadRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers',
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        keyword: Type.Optional(Type.String({ default: 'keyword' })),
        integration: Type.Optional(Type.String({ default: 'vtex-seller' })),
        'group ': Type.Optional(Type.String({ default: 'Group' })),
        isActive: Type.Optional(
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
        isBetterScope: Type.Optional(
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
        isVtex: Type.Optional(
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
        sc: Type.Optional(Type.String({ default: '1' })),
        sellerType: Type.Optional(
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
        sort: Type.Optional(Type.String({ default: 'id:asc' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/sellers',
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', UpsertSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        sc: Type.Optional(Type.String({ default: '1' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/seller-register/pvt/sellers/:sellerId',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          operation: Type.Optional(
            Type.String({
              description: 'The action being performed, which is always going to be `replace`.',
              default: 'replace',
            }),
          ),
          path: Type.Optional(
            Type.String({
              description:
                "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
              default: '/field',
            }),
          ),
          value: Type.Optional(
            Type.Boolean({
              description:
                'The value that is being updated. Notice that the type will depend on the path that is being updated.',
              default: false,
            }),
          ),
        }),
        { description: 'array of objects' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/categories',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(BulkUpsertSellerCommissionsRequestSchema, {
        description: '',
        examples: [
          [
            {
              categoryFullPath: null,
              categoryId: '6',
              freightCommissionPercentage: 2.43,
              productCommissionPercentage: 9.85,
            },
          ],
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        categoryId: Type.Optional(Type.String({ default: '6' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        categoryId: Type.Optional(Type.String({ default: '6' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', UpsertSellerCommissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        categoryId: Type.Optional(Type.String({ default: '6' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        an: Type.Optional(Type.String({ default: 'apiexamples' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        an: Type.Optional(Type.String({ default: 'apiexamples' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(UpsertMappingRequestSchema, {
        examples: [
          [
            { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
            { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
          ],
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
