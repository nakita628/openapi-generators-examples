import { Elysia } from 'elysia'
import { HubModel } from './model'

export const hub = new Elysia()
  .get('/hub/business-groups/:Id/menus', ({ params }) => { throw new Error('Not implemented') }, {
    params: HubModel.getHubBusinessGroupsByIdMenusParams,
    response: { 200: HubModel.getHubBusinessGroupsByIdMenusResponse200 },
    detail: {
      tags: [],
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
      operationId: 'getHubBusinessGroupsByIdMenus',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .post('/hub/documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: HubModel.postHubDocumentsBody,
    response: { 201: HubModel.postHubDocumentsResponse201 },
    detail: {
      tags: [],
      description:
        'Add a document (this document is analyzed to be saved in the correct folder and correct space)',
      operationId: 'postHubDocuments',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/hub/menus', () => { throw new Error('Not implemented') }, {
    response: { 200: HubModel.getHubMenusResponse200 },
    detail: {
      tags: [],
      description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
      operationId: 'getHubMenus',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .get('/hub/menus/all', () => { throw new Error('Not implemented') }, {
    response: { 200: HubModel.getHubMenusAllResponse200 },
    detail: {
      tags: [],
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces and customer spaces',
      operationId: 'getHubMenusAll',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .post('/hub/payslips', ({ body }) => { throw new Error('Not implemented') }, {
    body: HubModel.postHubPayslipsBody,
    response: { 201: HubModel.postHubPayslipsResponse201 },
    detail: {
      tags: [],
      description:
        'Add a payslip (this document is analyzed to be saved in the correct folder and correct space)',
      operationId: 'postHubPayslips',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .post('/hub/spaces/:spaceId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HubModel.postHubSpacesBySpaceIdDocumentsParams,
    body: HubModel.postHubSpacesBySpaceIdDocumentsBody,
    response: { 201: HubModel.postHubSpacesBySpaceIdDocumentsResponse201 },
    detail: {
      tags: [],
      description:
        'Add a document in a space (this document is analyzed to be saved in the correct folder)',
      operationId: 'postHubSpacesBySpaceIdDocuments',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/hub/spaces/:spaceId/menus', ({ params }) => { throw new Error('Not implemented') }, {
    params: HubModel.getHubSpacesBySpaceIdMenusParams,
    response: { 200: HubModel.getHubSpacesBySpaceIdMenusResponse200 },
    detail: {
      tags: [],
      description: 'Returns predefined folders and workbooks of the Hub for the space',
      operationId: 'getHubSpacesBySpaceIdMenus',
    },
  })
  .post('/hub/spaces/:spaceId/payslips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HubModel.postHubSpacesBySpaceIdPayslipsParams,
    body: HubModel.postHubSpacesBySpaceIdPayslipsBody,
    response: { 201: HubModel.postHubSpacesBySpaceIdPayslipsResponse201 },
    detail: {
      tags: [],
      description:
        'Add a payslip in a space (this document is analyzed to be saved in the correct folder)',
      operationId: 'postHubSpacesBySpaceIdPayslips',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
