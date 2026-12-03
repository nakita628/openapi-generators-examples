import { Elysia, t } from 'elysia'
import {
  AcceptSellerLeadRequestSchema,
  AvailableSalesChannelSchema,
  BulkUpsertSellerCommissionsRequestSchema,
  CreateSellerLeadRequestSchema,
  GroupsSchema,
  ResendSellerLeadRequestRequestSchema,
  SellerCommissionConfigurationSchema,
  UpsertMappingRequestSchema,
  UpsertSellerCommissionsRequestSchema,
  UpsertSellerRequestSchema,
  AccountableSchema,
  AddressSchema,
} from '../../components/schemas'
import { SellerRegisterModel } from './model'

export const sellerRegister = new Elysia()
  .model({
    AcceptSellerLeadRequest: AcceptSellerLeadRequestSchema,
    AvailableSalesChannel: AvailableSalesChannelSchema,
    BulkUpsertSellerCommissionsRequest: BulkUpsertSellerCommissionsRequestSchema,
    CreateSellerLeadRequest: CreateSellerLeadRequestSchema,
    Groups: GroupsSchema,
    ResendSellerLeadRequestRequest: ResendSellerLeadRequestRequestSchema,
    SellerCommissionConfiguration: SellerCommissionConfigurationSchema,
    UpsertMappingRequest: UpsertMappingRequestSchema,
    UpsertSellerCommissionsRequest: UpsertSellerCommissionsRequestSchema,
    UpsertSellerRequest: UpsertSellerRequestSchema,
    Accountable: AccountableSchema,
    Address: AddressSchema,
  })
  .get('/seller-register/pvt/seller-leads', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SellerRegisterModel.ListSellerLeadsQuery,
    headers: SellerRegisterModel.ListSellerLeadsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seller Invite'],
      summary: 'List Seller Leads',
      description:
        "This call's response includes a list of all sellers invited by the marketplace operator to join them. Retrieved results can be filtered by adding optional query fields to the request. Each seller listed includes the following information: \n\n- `id` \n\n- `createdAt` \n\n- `status` \n\n- `isConnected` \n\n- `sellerEmail` \n\n- `sellerName` \n\n- `salesChannel` \n\n- `email`",
      operationId: 'ListSellerLeads',
    },
  })
  .post('/seller-register/pvt/seller-leads', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SellerRegisterModel.CreateSellerLeadQuery,
    headers: SellerRegisterModel.CreateSellerLeadHeaders,
    body: 'CreateSellerLeadRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Seller Invite'],
      summary: 'Invite Seller Lead',
      description:
        "This API is used by marketplace operators to invite sellers to join their marketplace. The request sends an email to the seller, inviting sellers to activate their store. The invitation's link in the email is unique per user, and available for only seven days for the seller to click and begin activating their store. \n\nThe email template is completely customizable. All email templates that VTEX sends to seller leads can be found and edited in the marketplace's VTEX Admin, on the Message Center section.",
      operationId: 'CreateSellerLead',
    },
  })
  .get('/seller-register/pvt/seller-leads/:sellerLeadId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SellerRegisterModel.RetrieveSellerLeadParams,
    query: SellerRegisterModel.RetrieveSellerLeadQuery,
    headers: SellerRegisterModel.RetrieveSellerLeadHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seller Invite'],
      summary: "Get Seller Lead's Data by Id",
      description:
        "Marketplace operators may call this endpoint to retrieve information about a specific seller invited to the Seller Portal, by searching through their `Seller Lead Id`. To know the chosen seller's `sellerLeadId`, marketplace operators can count on the *List Sellers* endpoint's response as well. Each seller listed includes the following information: \n\n- `id` \n\n- `createdAt` \n\n- `status` \n\n- `isConnected` \n\n- `sellerEmail` \n\n- `sellerName` \n\n- `salesChannel` \n\n- `email`",
      operationId: 'RetrieveSellerLead',
    },
  })
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.AcceptSellerLeadParams,
      query: SellerRegisterModel.AcceptSellerLeadQuery,
      headers: SellerRegisterModel.AcceptSellerLeadHeaders,
      body: 'AcceptSellerLeadRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Seller Invite'],
        summary: 'Accept Seller Lead',
        description:
          "This endpoint is triggered by the seller onboarding wizard, once the seller confirms their invitation. It can be used by marketplace operators to manually accept seller leads, and carry on with their onboarding process. \n\nNote that there's no specific API call that allows status changes. The operations only allow the seller lead to move forward: \n\n From `invite` > to `Accept` > closing on `Create Seller`.  \n\nIf you want to change the status, you can start the process again, by deleting that lead through the *Delete Seller Lead* endpoint, and resending the invite through the *Resend Seller Lead's Invite* endpoint.",
        operationId: 'AcceptSellerLead',
      },
    },
  )
  .delete('/seller-register/pvt/seller-leads/:sellerLeadId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SellerRegisterModel.RemoveSellerLeadParams,
    query: SellerRegisterModel.RemoveSellerLeadQuery,
    headers: SellerRegisterModel.RemoveSellerLeadHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seller Invite'],
      summary: 'Delete Seller Lead',
      description:
        'This endpoint permanently deletes a seller previously invited to the marketplace, if the seller has not already accepted the invitation.',
      operationId: 'RemoveSellerLead',
    },
  })
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/seller',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.CreateSellerFromSellerLeadParams,
      query: SellerRegisterModel.CreateSellerFromSellerLeadQuery,
      headers: SellerRegisterModel.CreateSellerFromSellerLeadHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Seller Invite'],
        summary: 'Create Seller From Lead',
        description:
          "This endpoint is used by marketplace operators to create seller accounts. The request will only accept Seller Leads whose status is `accepted`. If they are already `connected` or `invited`, the call will not be fulfilled. \n\nThe creation of the account at VTEX is done by an internal Billing service. There is no seller account and marketplace affiliation if you do not go through this step. \n\nNote that there's no specific API call that allows status changes. The operations only allow the seller lead to move forward: \n\n From `invite` > to `Accept` > closing on `Create Seller`.  \n\nIf you want to change the status, you can start the process again, by deleting that lead through the *Delete Seller Lead* endpoint, and resending the invite through the *Resend Seller Lead's Invite* endpoint.",
        operationId: 'CreateSellerFromSellerLead',
      },
    },
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/status',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.ResendSellerLeadRequestParams,
      query: SellerRegisterModel.ResendSellerLeadRequestQuery,
      headers: SellerRegisterModel.ResendSellerLeadRequestHeaders,
      body: 'ResendSellerLeadRequestRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Seller Invite'],
        summary: 'Resend Seller Lead Invite',
        description:
          'This endpoint allows marketplace operators to resend an invitation to a seller lead, previously invited to join their marketplace. The request will only accept Seller Leads whose status is `invited`. If they are already `connected` or `accepted`, the call will not be fulfilled.',
        operationId: 'ResendSellerLeadRequest',
      },
    },
  )
  .get('/seller-register/pvt/sellers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SellerRegisterModel.GetListSellersQuery,
    headers: SellerRegisterModel.GetListSellersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sellers'],
      summary: 'List Sellers',
      description:
        "This endpoint lists all Sellers. This call's results can be filtered by [trade policies](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data) through the `sc` query param.",
      operationId: 'GetListSellers',
    },
  })
  .post('/seller-register/pvt/sellers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SellerRegisterModel.UpsertSellerRequestQuery,
    headers: SellerRegisterModel.UpsertSellerRequestHeaders,
    body: 'UpsertSellerRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Sellers'],
      summary: 'Configure Seller Account',
      description:
        'This endpoint is used by marketplace operators to configure the accounts of sellers that have already accepted the invitation to join their marketplaces. \n\nFor marketplaces to [add sellers](https://help.vtex.com/en/tutorial/adding-a-seller--tutorials_392) without the [Seller Invite](https://help.vtex.com/en/tutorial/marketplace-invited-sellers--6rb2FkcslmDueJ689Ulb9A) feature, call this endpoint directly. \n\nThis call includes all the information a seller needs to activate their account.',
      operationId: 'UpsertSellerRequest',
    },
  })
  .get('/seller-register/pvt/sellers/:sellerId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SellerRegisterModel.GetRetrieveSellerParams,
    query: SellerRegisterModel.GetRetrieveSellerQuery,
    headers: SellerRegisterModel.GetRetrieveSellerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sellers'],
      summary: 'Get Seller data by ID',
      description:
        'Marketplace operator may call this endpoint to retrieve information about a specific seller by filtering by ID. It is also possible to filter results by sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) through the `sc` query param.',
      operationId: 'GetRetrieveSeller',
    },
  })
  .patch('/seller-register/pvt/sellers/:sellerId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: SellerRegisterModel.UpdateSellerParams,
    query: SellerRegisterModel.UpdateSellerQuery,
    headers: SellerRegisterModel.UpdateSellerHeaders,
    body: SellerRegisterModel.UpdateSellerBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sellers'],
      summary: 'Update Seller by Seller ID',
      description:
        "This endpoint allows marketplace operators to update the information of sellers connected to their account. You can replace a path's value with another value in order to update that single information. There is no need to fill all the body params available, only the one you wish to update.",
      operationId: 'UpdateSeller',
    },
  })
  .get('/seller-register/pvt/sellers/:sellerId/commissions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SellerRegisterModel.ListSellerCommissionsParams,
    query: SellerRegisterModel.ListSellerCommissionsQuery,
    headers: SellerRegisterModel.ListSellerCommissionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seller Commissions'],
      summary: 'List Seller Commissions by seller ID',
      description: 'This endpoint retrieves all comissions configured for a specific seller.',
      operationId: 'ListSellerCommissions',
    },
  })
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/categories',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.BulkUpsertSellerCommissionsParams,
      query: SellerRegisterModel.BulkUpsertSellerCommissionsQuery,
      headers: SellerRegisterModel.BulkUpsertSellerCommissionsHeaders,
      body: SellerRegisterModel.BulkUpsertSellerCommissionsBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Seller Commissions'],
        summary: 'Upsert Seller Commissions in Bulk',
        description:
          'This endpoint is used by marketplace operators to define comissions for multiple categories.',
        operationId: 'BulkUpsertSellerCommissions',
      },
    },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.RetrieveSellerCommissionsParams,
      query: SellerRegisterModel.RetrieveSellerCommissionsQuery,
      headers: SellerRegisterModel.RetrieveSellerCommissionsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Seller Commissions'],
        summary: 'Get Seller Commissions by Category ID',
        description: 'This endpoint retrieves seller comissions applied to the selected category.',
        operationId: 'RetrieveSellerCommissions',
      },
    },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.UpsertSellerCommissionsParams,
      query: SellerRegisterModel.UpsertSellerCommissionsQuery,
      headers: SellerRegisterModel.UpsertSellerCommissionsHeaders,
      body: 'UpsertSellerCommissionsRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Seller Commissions'],
        summary: 'Upsert Seller Commissions by Category ID',
        description:
          'This endpoint is used by marketplace operators to define comissions for a single category, by ID.',
        operationId: 'UpsertSellerCommissions',
      },
    },
  )
  .delete(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.RemoveSellerCommissionsParams,
      query: SellerRegisterModel.RemoveSellerCommissionsQuery,
      headers: SellerRegisterModel.RemoveSellerCommissionsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Seller Commissions'],
        summary: 'Remove Seller Commissions by Category ID',
        description: 'This endpoint removes a seller comission on the selected category.',
        operationId: 'RemoveSellerCommissions',
      },
    },
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.RetrieveMappingParams,
      query: SellerRegisterModel.RetrieveMappingQuery,
      headers: SellerRegisterModel.RetrieveMappingHeaders,
      response: { 200: SellerRegisterModel.RetrieveMappingResponse200 },
      detail: {
        tags: ['Sales Channel Mapping'],
        summary: 'Get Sales Channel Mapping Data',
        description:
          "Retrieves information about the mapping between marketplace's sales channels and a specific seller.",
        operationId: 'RetrieveMapping',
      },
    },
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SellerRegisterModel.UpsertMappingParams,
      query: SellerRegisterModel.UpsertMappingQuery,
      headers: SellerRegisterModel.UpsertMappingHeaders,
      body: SellerRegisterModel.UpsertMappingBody,
      response: { 200: SellerRegisterModel.UpsertMappingResponse200 },
      detail: {
        tags: ['Sales Channel Mapping'],
        summary: 'Upsert Sales Channel Mapping',
        description:
          "This endpoint allows the marketplace to map its sales channels with a seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187). The seller can have multiple sales channels associated with the same marketplace, by creating different affiliates. The mapping enables the seller to segment catalog, prices, inventory, logistics, and payments in the marketplace.",
        operationId: 'UpsertMapping',
      },
    },
  )
