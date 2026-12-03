import { Elysia, t } from 'elysia'
import { BusinessGroupSchema } from '../../components/schemas'
import { BusinessGroupsModel } from './model'

export const businessGroups = new Elysia()
  .model({ BusinessGroup: BusinessGroupSchema })
  .get('/business-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: BusinessGroupsModel.getBusinessGroupsQuery,
    response: { 200: BusinessGroupsModel.getBusinessGroupsResponse200 },
    detail: {
      tags: [],
      description: 'Returns a list of groups custom ordered by name',
      operationId: 'getBusinessGroups',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .post('/business-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: BusinessGroupsModel.postBusinessGroupsBody,
    response: { 201: BusinessGroupsModel.postBusinessGroupsResponse201 },
    detail: {
      tags: [],
      description: 'Adds a group (only for managers and ADN collaborators)',
      operationId: 'postBusinessGroups',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .patch('/business-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: BusinessGroupsModel.patchBusinessGroupsBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies an object',
      operationId: 'patchBusinessGroups',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .get('/business-groups/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: BusinessGroupsModel.getBusinessGroupsAllQuery,
    response: { 200: BusinessGroupsModel.getBusinessGroupsAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of groups custom for managers',
      operationId: 'getBusinessGroupsAll',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .get('/business-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BusinessGroupsModel.getBusinessGroupsByIdParams,
    response: { 200: BusinessGroupsModel.getBusinessGroupsByIdResponse200 },
    detail: {
      tags: [],
      description: 'Returns a group',
      operationId: 'getBusinessGroupsById',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .get('/business-groups/:id/spaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BusinessGroupsModel.getBusinessGroupsByIdSpacesParams,
    query: BusinessGroupsModel.getBusinessGroupsByIdSpacesQuery,
    response: { 200: BusinessGroupsModel.getBusinessGroupsByIdSpacesResponse200 },
    detail: {
      tags: [],
      description: 'Returns spaces of the business group with id',
      operationId: 'getBusinessGroupsByIdSpaces',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .delete('/business-groups/:id/spaces/:spaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BusinessGroupsModel.deleteBusinessGroupsByIdSpacesBySpaceIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Remove a customer space from partner',
      operationId: 'deleteBusinessGroupsByIdSpacesBySpaceId',
      security: [{ gma_auth: ['collaborator'] }],
    },
  })
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        BusinessGroupsModel.postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdGuestInSpaceParams,
      body: BusinessGroupsModel.postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdGuestInSpaceBody,
      response: {
        201: BusinessGroupsModel.postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdGuestInSpaceResponse201,
      },
      detail: {
        tags: [],
        description: 'send an invitation to manager the private space of personId',
        operationId:
          'postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdGuestInSpace',
        security: [{ gma_auth: ['collaborator'] }],
      },
    },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/spaces',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        BusinessGroupsModel.postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdSpacesParams,
      body: BusinessGroupsModel.postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdSpacesBody,
      response: {
        201: BusinessGroupsModel.postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdSpacesResponse201,
      },
      detail: {
        tags: [],
        description: 'Add a Space in a group',
        operationId:
          'postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdSpaces',
        security: [{ gma_auth: ['collaborator'] }],
      },
    },
  )
