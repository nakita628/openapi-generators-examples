import { Elysia } from 'elysia'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  AsanaNamedResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingCompactSchema,
  CustomFieldSettingResponseSchema,
  CustomTypeCompactSchema,
  DeprecatedPortfolioMembershipCompactSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GraphExportCompactSchema,
  JobCompactSchema,
  NextPageSchema,
  PortfolioAddItemRequestSchema,
  PortfolioBaseSchema,
  PortfolioCompactSchema,
  PortfolioDuplicateRequestSchema,
  PortfolioItemCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  PortfolioUpdateRequestSchema,
  ProjectCompactSchema,
  ProjectPortfolioSettingCompactSchema,
  ProjectTemplateCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
  ResourceExportCompactSchema,
  StatusUpdateCompactSchema,
  TaskCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { PortfoliosModel } from './model'

export const portfolios = new Elysia()
  .model({
    AddCustomFieldSettingRequest: AddCustomFieldSettingRequestSchema,
    AddMembersRequest: AddMembersRequestSchema,
    AsanaNamedResource: AsanaNamedResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldCreateRequest: CustomFieldCreateRequestSchema,
    CustomFieldRequest: CustomFieldRequestSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomFieldSettingCompact: CustomFieldSettingCompactSchema,
    CustomFieldSettingResponse: CustomFieldSettingResponseSchema,
    CustomTypeCompact: CustomTypeCompactSchema,
    DeprecatedPortfolioMembershipCompact: DeprecatedPortfolioMembershipCompactSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GraphExportCompact: GraphExportCompactSchema,
    JobCompact: JobCompactSchema,
    NextPage: NextPageSchema,
    PortfolioAddItemRequest: PortfolioAddItemRequestSchema,
    PortfolioBase: PortfolioBaseSchema,
    PortfolioCompact: PortfolioCompactSchema,
    PortfolioDuplicateRequest: PortfolioDuplicateRequestSchema,
    PortfolioItemCompact: PortfolioItemCompactSchema,
    PortfolioRemoveItemRequest: PortfolioRemoveItemRequestSchema,
    PortfolioRequest: PortfolioRequestSchema,
    PortfolioResponse: PortfolioResponseSchema,
    PortfolioUpdateRequest: PortfolioUpdateRequestSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectPortfolioSettingCompact: ProjectPortfolioSettingCompactSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    RemoveCustomFieldSettingRequest: RemoveCustomFieldSettingRequestSchema,
    RemoveMembersRequest: RemoveMembersRequestSchema,
    ResourceExportCompact: ResourceExportCompactSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    TaskCompact: TaskCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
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
        '<b>Required scope: </b><code>portfolios:read</code>\n\nReturns a list of all of the custom fields settings on a portfolio, in compact form.',
      operationId: 'getCustomFieldSettingsForPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:read'] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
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
        '<b>Required scope: </b><code>portfolios:read</code>\n\nReturns a list of the portfolios in compact representation.\nThe portfolios are filtered based on the following criteria:\n- If the request is made from a regular API user (PAT or OAuth), only portfolios owned by the current API user are returned. If the `owner` parameter is omitted, it defaults to the current API user. If specified, it must identify that user; use `owner=me` to refer to the current API user.\n- If the request is made from a Service Account without the `owner` parameter, then all portfolios across the workspace are returned.\n- If the request is made from a Service Account with the `owner` parameter, then only portfolios owned by the specified user are returned.',
      operationId: 'getPortfolios',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:read'] }],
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
        '<b>Required scope: </b><code>portfolios:write</code>\n\nCreates a new portfolio in the given workspace with the supplied name.\n\nNote that portfolios created in the Asana UI may have some state\n(like the “Priority” custom field) which is automatically added\nto the portfolio when it is created. Portfolios created via our\nAPI will *not* be created with the same initial state to allow\nintegrations to create their own starting state on a portfolio.',
      operationId: 'createPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:write'] }],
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
      description:
        '<b>Required scope: </b><code>portfolios:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nReturns the complete portfolio record for a single portfolio.',
      operationId: 'getPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:read'] }],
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
        '<b>Required scope: </b><code>portfolios:write</code>\n\nAn existing portfolio can be updated by making a PUT request on the URL for\nthat portfolio. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated portfolio record.',
      operationId: 'updatePortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:write'] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
      description:
        '<b>Required scope: </b><code>portfolios:read</code>\n\nGet a list of the items in compact form in a portfolio.',
      operationId: 'getItemsForPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:read'] }],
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
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nAdd an item to a portfolio.\nReturns an empty data block.',
      operationId: 'addItemForPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:write'] }],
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
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nRemove an item from a portfolio.\nReturns an empty data block.',
      operationId: 'removeItemForPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:write'] }],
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
        '<b>Required scope: </b><code>portfolios:write</code>\n\nCustom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.',
      operationId: 'addCustomFieldSettingForPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:write'] }],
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
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nRemoves a custom field setting from a portfolio.',
      operationId: 'removeCustomFieldSettingForPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:write'] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/portfolios/:portfolio_gid/duplicate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.duplicatePortfolioParams,
    query: PortfoliosModel.duplicatePortfolioQuery,
    body: PortfoliosModel.duplicatePortfolioBody,
    response: {
      201: PortfoliosModel.duplicatePortfolioResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolios'],
      summary: 'Duplicate a portfolio',
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
      operationId: 'duplicatePortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['portfolios:write'] }],
    },
  })
  .get('/portfolios/:portfolio_gid/project_portfolio_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortfoliosModel.getProjectPortfolioSettingsForPortfolioParams,
    query: PortfoliosModel.getProjectPortfolioSettingsForPortfolioQuery,
    response: {
      200: PortfoliosModel.getProjectPortfolioSettingsForPortfolioResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project portfolio settings'],
      summary: 'Get project portfolio settings for a portfolio',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns a compact representation of all of the project portfolio settings for the given portfolio.',
      operationId: 'getProjectPortfolioSettingsForPortfolio',
      security: [{ personalAccessToken: [] }, { oauth2: ['project_portfolio_settings:read'] }],
    },
  })
