import { Elysia } from 'elysia'
import {
  EmptySchema,
  ErrorSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PatchOrganizationIdSchema,
  PostOrganizationsSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    Organization: OrganizationSchema,
    Organizations: OrganizationsSchema,
    PatchOrganizationId: PatchOrganizationIdSchema,
    PostOrganizations: PostOrganizationsSchema,
  })
  .get('/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.getOrganizationsQuery,
    response: {
      200: 'Organizations',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getOrganizations',
      security: [{ OAuth2: ['api.lucidtech.ai/organizations:read'] }],
    },
  })
  .post('/organizations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrganizationsModel.postOrganizationsHeaders,
    body: 'PostOrganizations',
    response: {
      200: 'Organization',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postOrganizations',
      security: [{ OAuth2: ['api.lucidtech.ai/organizations:write'] }],
    },
  })
  .options('/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsOrganizations' },
  })
  .get('/organizations/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsByOrganizationIdParams,
    response: {
      200: 'Organization',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getOrganizationsByOrganizationId',
      security: [{ OAuth2: ['api.lucidtech.ai/organizations:read'] }],
    },
  })
  .options('/organizations/:organizationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.optionsOrganizationsByOrganizationIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsOrganizationsByOrganizationId' },
  })
  .patch('/organizations/:organizationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.patchOrganizationsByOrganizationIdParams,
    headers: OrganizationsModel.patchOrganizationsByOrganizationIdHeaders,
    body: 'PatchOrganizationId',
    response: {
      200: 'Organization',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchOrganizationsByOrganizationId',
      security: [{ OAuth2: ['api.lucidtech.ai/organizations:write'] }],
    },
  })
