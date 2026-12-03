import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
        isConnected: v.optional(v.string(), ''),
        search: v.optional(v.string(), 'user email'),
        status: v.optional(v.string(), 'invited'),
        orderBy: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        accountName: v.optional(v.string(), 'apiexample'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', CreateSellerLeadRequestSchema),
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
    validator('param', v.object({ sellerLeadId: v.string() })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ sellerLeadId: v.string() })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', AcceptSellerLeadRequestSchema),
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
    validator('param', v.object({ sellerLeadId: v.string() })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ sellerLeadId: v.string() })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ sellerLeadId: v.string() })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', ResendSellerLeadRequestRequestSchema),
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        to: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        keyword: v.optional(v.string(), 'keyword'),
        integration: v.optional(v.string(), 'vtex-seller'),
        'group ': v.optional(v.string(), 'Group'),
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        isBetterScope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        isVtex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        sc: v.optional(v.string(), '1'),
        sellerType: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        sort: v.optional(v.string(), 'id:asc'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', UpsertSellerRequestSchema),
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
    validator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sc: v.optional(v.string(), '1'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.array(
          v.object({
            operation: v.pipe(
              v.optional(v.string(), 'replace'),
              v.description('The action being performed, which is always going to be `replace`.'),
            ),
            path: v.pipe(
              v.optional(v.string(), '/field'),
              v.description(
                "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
              ),
            ),
            value: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'The value that is being updated. Notice that the type will depend on the path that is being updated.',
              ),
            ),
          }),
        ),
        v.description('array of objects'),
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
    validator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.array(BulkUpsertSellerCommissionsRequestSchema),
        v.description(''),
        v.metadata({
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
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        categoryId: v.optional(v.string(), '6'),
      }),
    ),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        categoryId: v.optional(v.string(), '6'),
      }),
    ),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', UpsertSellerCommissionsRequestSchema),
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
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        categoryId: v.optional(v.string(), '6'),
      }),
    ),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
                v.pipe(
                  v.object({
                    marketplaceSalesChannel: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 1),
                      v.description(
                        "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
                      ),
                    ),
                    sellerChannel: v.pipe(
                      v.optional(v.string(), 'GCB'),
                      v.description(
                        "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
                      ),
                    ),
                  }),
                  v.metadata({
                    examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]],
                  }),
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
    validator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        an: v.optional(v.string(), 'apiexamples'),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.pipe(
                  v.object({
                    marketplaceSalesChannel: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 1),
                      v.description(
                        "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
                      ),
                    ),
                    sellerChannel: v.pipe(
                      v.optional(v.string(), 'GCB'),
                      v.description(
                        "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
                      ),
                    ),
                  }),
                  v.metadata({
                    examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]],
                  }),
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
    validator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        an: v.optional(v.string(), 'apiexamples'),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.array(UpsertMappingRequestSchema),
        v.metadata({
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
