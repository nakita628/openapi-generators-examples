import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptSellerLeadRequestSchema,
  BulkUpsertSellerCommissionsRequestSchema,
  CreateSellerLeadRequestSchema,
  ResendSellerLeadRequestRequestSchema,
  UpsertMappingRequestSchema,
  UpsertSellerCommissionsRequestSchema,
  UpsertSellerRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sellerRegisterHandler = new Hono()
  .get(
    '/seller-register/pvt/seller-leads',
    describeRoute({
      deprecated: false,
      description:
        "This call's response includes a list of all sellers invited by the marketplace operator to join them. Retrieved results can be filtered by adding optional query fields to the request. Each seller listed includes the following information: \n\n- `id` \n\n- `createdAt` \n\n- `status` \n\n- `isConnected` \n\n- `sellerEmail` \n\n- `sellerName` \n\n- `salesChannel` \n\n- `email`",
      operationId: 'ListSellerLeads',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List Seller Leads',
      tags: ['Seller Invite'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/seller-leads',
    describeRoute({
      deprecated: false,
      description:
        "This API is used by marketplace operators to invite sellers to join their marketplace. The request sends an email to the seller, inviting sellers to activate their store. The invitation's link in the email is unique per user, and available for only seven days for the seller to click and begin activating their store. \n\nThe email template is completely customizable. All email templates that VTEX sends to seller leads can be found and edited in the marketplace's VTEX Admin, on the Message Center section.",
      operationId: 'CreateSellerLead',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Invite Seller Lead',
      tags: ['Seller Invite'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexample' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateSellerLeadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    describeRoute({
      deprecated: false,
      description:
        "Marketplace operators may call this endpoint to retrieve information about a specific seller invited to the Seller Portal, by searching through their `Seller Lead Id`. To know the chosen seller's `sellerLeadId`, marketplace operators can count on the *List Sellers* endpoint's response as well. Each seller listed includes the following information: \n\n- `id` \n\n- `createdAt` \n\n- `status` \n\n- `isConnected` \n\n- `sellerEmail` \n\n- `sellerName` \n\n- `salesChannel` \n\n- `email`",
      operationId: 'RetrieveSellerLead',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Get Seller Lead's Data by Id",
      tags: ['Seller Invite'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sellerLeadId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint is triggered by the seller onboarding wizard, once the seller confirms their invitation. It can be used by marketplace operators to manually accept seller leads, and carry on with their onboarding process. \n\nNote that there's no specific API call that allows status changes. The operations only allow the seller lead to move forward: \n\n From `invite` > to `Accept` > closing on `Create Seller`.  \n\nIf you want to change the status, you can start the process again, by deleting that lead through the *Delete Seller Lead* endpoint, and resending the invite through the *Resend Seller Lead's Invite* endpoint.",
      operationId: 'AcceptSellerLead',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Accept Seller Lead',
      tags: ['Seller Invite'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sellerLeadId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AcceptSellerLeadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint permanently deletes a seller previously invited to the marketplace, if the seller has not already accepted the invitation.',
      operationId: 'RemoveSellerLead',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete Seller Lead',
      tags: ['Seller Invite'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sellerLeadId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/seller',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint is used by marketplace operators to create seller accounts. The request will only accept Seller Leads whose status is `accepted`. If they are already `connected` or `invited`, the call will not be fulfilled. \n\nThe creation of the account at VTEX is done by an internal Billing service. There is no seller account and marketplace affiliation if you do not go through this step. \n\nNote that there's no specific API call that allows status changes. The operations only allow the seller lead to move forward: \n\n From `invite` > to `Accept` > closing on `Create Seller`.  \n\nIf you want to change the status, you can start the process again, by deleting that lead through the *Delete Seller Lead* endpoint, and resending the invite through the *Resend Seller Lead's Invite* endpoint.",
      operationId: 'CreateSellerFromSellerLead',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Create Seller From Lead',
      tags: ['Seller Invite'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sellerLeadId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/status',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint allows marketplace operators to resend an invitation to a seller lead, previously invited to join their marketplace. The request will only accept Seller Leads whose status is `invited`. If they are already `connected` or `accepted`, the call will not be fulfilled.',
      operationId: 'ResendSellerLeadRequest',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Resend Seller Lead Invite',
      tags: ['Seller Invite'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sellerLeadId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ResendSellerLeadRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint lists all Sellers. This call's results can be filtered by [trade policies](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data) through the `sc` query param.",
      operationId: 'GetListSellers',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List Sellers',
      tags: ['Sellers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seller-register/pvt/sellers',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint is used by marketplace operators to configure the accounts of sellers that have already accepted the invitation to join their marketplaces. \n\nFor marketplaces to [add sellers](https://help.vtex.com/en/tutorial/adding-a-seller--tutorials_392) without the [Seller Invite](https://help.vtex.com/en/tutorial/marketplace-invited-sellers--6rb2FkcslmDueJ689Ulb9A) feature, call this endpoint directly. \n\nThis call includes all the information a seller needs to activate their account.',
      operationId: 'UpsertSellerRequest',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Configure Seller Account',
      tags: ['Sellers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpsertSellerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId',
    describeRoute({
      deprecated: false,
      description:
        'Marketplace operator may call this endpoint to retrieve information about a specific seller by filtering by ID. It is also possible to filter results by sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) through the `sc` query param.',
      operationId: 'GetRetrieveSeller',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Seller data by ID',
      tags: ['Sellers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
          sc: Type.Optional(Type.String({ default: '1' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/seller-register/pvt/sellers/:sellerId',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint allows marketplace operators to update the information of sellers connected to their account. You can replace a path's value with another value in order to update that single information. There is no need to fill all the body params available, only the one you wish to update.",
      operationId: 'UpdateSeller',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Update Seller by Seller ID',
      tags: ['Sellers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions',
    describeRoute({
      deprecated: false,
      description: 'This endpoint retrieves all comissions configured for a specific seller.',
      operationId: 'ListSellerCommissions',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List Seller Commissions by seller ID',
      tags: ['Seller Commissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/categories',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint is used by marketplace operators to define comissions for multiple categories.',
      operationId: 'BulkUpsertSellerCommissions',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Upsert Seller Commissions in Bulk',
      tags: ['Seller Commissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    describeRoute({
      deprecated: false,
      description: 'This endpoint retrieves seller comissions applied to the selected category.',
      operationId: 'RetrieveSellerCommissions',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Seller Commissions by Category ID',
      tags: ['Seller Commissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sellerId: Type.Optional(Type.String({ default: 'seller123' })),
          categoryId: Type.Optional(Type.String({ default: '6' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint is used by marketplace operators to define comissions for a single category, by ID.',
      operationId: 'UpsertSellerCommissions',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Upsert Seller Commissions by Category ID',
      tags: ['Seller Commissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sellerId: Type.Optional(Type.String({ default: 'seller123' })),
          categoryId: Type.Optional(Type.String({ default: '6' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpsertSellerCommissionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    describeRoute({
      deprecated: false,
      description: 'This endpoint removes a seller comission on the selected category.',
      operationId: 'RemoveSellerCommissions',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Remove Seller Commissions by Category ID',
      tags: ['Seller Commissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sellerId: Type.Optional(Type.String({ default: 'seller123' })),
          categoryId: Type.Optional(Type.String({ default: '6' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves information about the mapping between marketplace's sales channels and a specific seller.",
      operationId: 'RetrieveMapping',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      marketplaceSalesChannel: Type.Optional(
                        Type.Integer({
                          description:
                            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
                          default: 1,
                        }),
                      ),
                      sellerChannel: Type.Optional(
                        Type.String({
                          description:
                            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
                          default: 'GCB',
                        }),
                      ),
                    },
                    { examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Sales Channel Mapping Data',
      tags: ['Sales Channel Mapping'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
          an: Type.Optional(Type.String({ default: 'apiexamples' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint allows the marketplace to map its sales channels with a seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187). The seller can have multiple sales channels associated with the same marketplace, by creating different affiliates. The mapping enables the seller to segment catalog, prices, inventory, logistics, and payments in the marketplace.",
      operationId: 'UpsertMapping',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      marketplaceSalesChannel: Type.Optional(
                        Type.Integer({
                          description:
                            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
                          default: 1,
                        }),
                      ),
                      sellerChannel: Type.Optional(
                        Type.String({
                          description:
                            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
                          default: 'GCB',
                        }),
                      ),
                    },
                    { examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Upsert Sales Channel Mapping',
      tags: ['Sales Channel Mapping'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
          an: Type.Optional(Type.String({ default: 'apiexamples' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(UpsertMappingRequestSchema, {
          examples: [
            [
              { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
              { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
            ],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
