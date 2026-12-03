import { Elysia } from 'elysia'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  AsanaResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingCompactSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  PortfolioAddItemRequestSchema,
  PortfolioBaseSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  ProjectCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
  StatusUpdateCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { PortfoliosModel } from './model'

export const portfolios = new Elysia()
  .model({
    AddCustomFieldSettingRequest: AddCustomFieldSettingRequestSchema,
    AddMembersRequest: AddMembersRequestSchema,
    AsanaResource: AsanaResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomFieldSettingCompact: CustomFieldSettingCompactSchema,
    CustomFieldSettingResponse: CustomFieldSettingResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    PortfolioAddItemRequest: PortfolioAddItemRequestSchema,
    PortfolioBase: PortfolioBaseSchema,
    PortfolioCompact: PortfolioCompactSchema,
    PortfolioMembershipCompact: PortfolioMembershipCompactSchema,
    PortfolioRemoveItemRequest: PortfolioRemoveItemRequestSchema,
    PortfolioRequest: PortfolioRequestSchema,
    PortfolioResponse: PortfolioResponseSchema,
    ProjectCompact: ProjectCompactSchema,
    RemoveCustomFieldSettingRequest: RemoveCustomFieldSettingRequestSchema,
    RemoveMembersRequest: RemoveMembersRequestSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/portfolios', ({ query }) => { throw new Error('Not implemented') }, {
    query: PortfoliosModel.getPortfoliosQuery,
    response: {
      200: PortfoliosModel.getPortfoliosResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Get multiple portfolios',
      description:
        'Returns a list of the portfolios in compact representation that are owned by the current API user.',
      operationId: 'getPortfolios',
    },
  })
  .post('/portfolios', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PortfoliosModel.createPortfolioQuery,
    body: PortfoliosModel.createPortfolioBody,
    response: {
      201: PortfoliosModel.createPortfolioResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Create a portfolio',
      description:
        'Creates a new portfolio in the given workspace with the supplied name.\n\nNote that portfolios created in the Asana UI may have some state\n(like the “Priority” custom field) which is automatically added\nto the portfolio when it is created. Portfolios created via our\nAPI will *not* be created with the same initial state to allow\nintegrations to create their own starting state on a portfolio.',
      operationId: 'createPortfolio',
    },
  })
  .get('/portfolios/:portfolio_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.getPortfolioParams,
    query: PortfoliosModel.getPortfolioQuery,
    response: {
      200: PortfoliosModel.getPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Get a portfolio',
      description: 'Returns the complete portfolio record for a single portfolio.',
      operationId: 'getPortfolio',
    },
  })
  .put('/portfolios/:portfolio_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.updatePortfolioParams,
    query: PortfoliosModel.updatePortfolioQuery,
    body: PortfoliosModel.updatePortfolioBody,
    response: {
      200: PortfoliosModel.updatePortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Update a portfolio',
      description:
        'An existing portfolio can be updated by making a PUT request on the URL for\nthat portfolio. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated portfolio record.',
      operationId: 'updatePortfolio',
    },
  })
  .delete('/portfolios/:portfolio_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.deletePortfolioParams,
    query: PortfoliosModel.deletePortfolioQuery,
    response: {
      200: PortfoliosModel.deletePortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Delete a portfolio',
      description:
        'An existing portfolio can be deleted by making a DELETE request on\nthe URL for that portfolio.\n\nReturns an empty data record.',
      operationId: 'deletePortfolio',
    },
  })
  .post('/portfolios/:portfolio_gid/addCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.addCustomFieldSettingForPortfolioParams,
    query: PortfoliosModel.addCustomFieldSettingForPortfolioQuery,
    body: PortfoliosModel.addCustomFieldSettingForPortfolioBody,
    response: {
      200: PortfoliosModel.addCustomFieldSettingForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Add a custom field to a portfolio',
      description:
        'Custom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.',
      operationId: 'addCustomFieldSettingForPortfolio',
    },
  })
  .post('/portfolios/:portfolio_gid/addItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.addItemForPortfolioParams,
    query: PortfoliosModel.addItemForPortfolioQuery,
    body: PortfoliosModel.addItemForPortfolioBody,
    response: {
      200: PortfoliosModel.addItemForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Add a portfolio item',
      description: 'Add an item to a portfolio.\nReturns an empty data block.',
      operationId: 'addItemForPortfolio',
    },
  })
  .post('/portfolios/:portfolio_gid/addMembers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.addMembersForPortfolioParams,
    query: PortfoliosModel.addMembersForPortfolioQuery,
    body: PortfoliosModel.addMembersForPortfolioBody,
    response: {
      200: PortfoliosModel.addMembersForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Add users to a portfolio',
      description:
        'Adds the specified list of users as members of the portfolio.\nReturns the updated portfolio record.',
      operationId: 'addMembersForPortfolio',
    },
  })
  .get('/portfolios/:portfolio_gid/custom_field_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.getCustomFieldSettingsForPortfolioParams,
    query: PortfoliosModel.getCustomFieldSettingsForPortfolioQuery,
    response: {
      200: PortfoliosModel.getCustomFieldSettingsForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom field settings'],
      summary: "Get a portfolio's custom fields",
      description:
        'Returns a list of all of the custom fields settings on a portfolio, in compact form.',
      operationId: 'getCustomFieldSettingsForPortfolio',
    },
  })
  .get('/portfolios/:portfolio_gid/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.getItemsForPortfolioParams,
    query: PortfoliosModel.getItemsForPortfolioQuery,
    response: {
      200: PortfoliosModel.getItemsForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Get portfolio items',
      description: 'Get a list of the items in compact form in a portfolio.',
      operationId: 'getItemsForPortfolio',
    },
  })
  .get('/portfolios/:portfolio_gid/portfolio_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.getPortfolioMembershipsForPortfolioParams,
    query: PortfoliosModel.getPortfolioMembershipsForPortfolioQuery,
    response: {
      200: PortfoliosModel.getPortfolioMembershipsForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolio memberships'],
      summary: 'Get memberships from a portfolio',
      description: 'Returns the compact portfolio membership records for the portfolio.',
      operationId: 'getPortfolioMembershipsForPortfolio',
    },
  })
  .post('/portfolios/:portfolio_gid/removeCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.removeCustomFieldSettingForPortfolioParams,
    query: PortfoliosModel.removeCustomFieldSettingForPortfolioQuery,
    body: PortfoliosModel.removeCustomFieldSettingForPortfolioBody,
    response: {
      200: PortfoliosModel.removeCustomFieldSettingForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Remove a custom field from a portfolio',
      description: 'Removes a custom field setting from a portfolio.',
      operationId: 'removeCustomFieldSettingForPortfolio',
    },
  })
  .post('/portfolios/:portfolio_gid/removeItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.removeItemForPortfolioParams,
    query: PortfoliosModel.removeItemForPortfolioQuery,
    body: PortfoliosModel.removeItemForPortfolioBody,
    response: {
      200: PortfoliosModel.removeItemForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Remove a portfolio item',
      description: 'Remove an item from a portfolio.\nReturns an empty data block.',
      operationId: 'removeItemForPortfolio',
    },
  })
  .post('/portfolios/:portfolio_gid/removeMembers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.removeMembersForPortfolioParams,
    query: PortfoliosModel.removeMembersForPortfolioQuery,
    body: PortfoliosModel.removeMembersForPortfolioBody,
    response: {
      200: PortfoliosModel.removeMembersForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Remove users from a portfolio',
      description:
        'Removes the specified list of users from members of the portfolio.\nReturns the updated portfolio record.',
      operationId: 'removeMembersForPortfolio',
    },
  })
