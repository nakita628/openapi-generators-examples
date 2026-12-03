import { Elysia } from 'elysia'
import {
  UserOrganizationCreateRequestBodySchema,
  UserOrganizationCreateResponseSchema,
  UserOrganizationsListResponseSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    UserOrganizationCreateRequestBody: UserOrganizationCreateRequestBodySchema,
    UserOrganizationCreateResponse: UserOrganizationCreateResponseSchema,
    UserOrganizationsListResponse: UserOrganizationsListResponseSchema,
  })
  .get('/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserOrganizationsListResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'List organizations the user belongs to',
      operationId: 'UserOrganizationsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserOrganizationCreateRequestBody',
    response: { 200: 'UserOrganizationCreateResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Create an organization',
      operationId: 'UserOrganizationCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
