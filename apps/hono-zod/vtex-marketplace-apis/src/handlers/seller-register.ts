import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15),
        isConnected: z.string().default(''),
        search: z.string().default('user email'),
        status: z.string().default('invited'),
        orderBy: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/seller-leads',
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexample'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', CreateSellerLeadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    sValidator('param', z.object({ sellerLeadId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    sValidator('param', z.object({ sellerLeadId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', AcceptSellerLeadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    sValidator('param', z.object({ sellerLeadId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/seller',
    sValidator('param', z.object({ sellerLeadId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        isActive: z.stringbool().default(false),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/status',
    sValidator('param', z.object({ sellerLeadId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', ResendSellerLeadRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers',
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        keyword: z.string().default('keyword').exactOptional(),
        integration: z.string().default('vtex-seller').exactOptional(),
        'group ': z.string().default('Group').exactOptional(),
        isActive: z.stringbool().default(false).exactOptional(),
        isBetterScope: z.stringbool().default(false).exactOptional(),
        isVtex: z.stringbool().default(false).exactOptional(),
        sc: z.string().default('1').exactOptional(),
        sellerType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        sort: z.string().default('id:asc').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/sellers',
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', UpsertSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sc: z.string().default('1').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/seller-register/pvt/sellers/:sellerId',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .array(
          z.object({
            operation: z
              .string()
              .default('replace')
              .meta({
                description: 'The action being performed, which is always going to be `replace`.',
              }),
            path: z
              .string()
              .default('/field')
              .meta({
                description:
                  "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
              }),
            value: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'The value that is being updated. Notice that the type will depend on the path that is being updated.',
              }),
          }),
        )
        .meta({ description: 'array of objects' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/categories',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .array(BulkUpsertSellerCommissionsRequestSchema)
        .meta({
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
    sValidator(
      'param',
      z.object({ sellerId: z.string().default('seller123'), categoryId: z.string().default('6') }),
    ),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    sValidator(
      'param',
      z.object({ sellerId: z.string().default('seller123'), categoryId: z.string().default('6') }),
    ),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', UpsertSellerCommissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    sValidator(
      'param',
      z.object({ sellerId: z.string().default('seller123'), categoryId: z.string().default('6') }),
    ),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        an: z.string().default('apiexamples'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        an: z.string().default('apiexamples'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.array(UpsertMappingRequestSchema).meta({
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
