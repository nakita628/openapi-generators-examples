import { Elysia, t } from 'elysia'
import {
  AuthorizationSchema,
  AuthorizationPostRequestSchema,
  AuthorizationUpdateRequestSchema,
  AuthorizationsSchema,
  ErrorSchema,
  LinkSchema,
  LinksSchema,
  PermissionSchema,
  ResourceSchema,
} from '../../components/schemas'
import { AuthorizationsModel } from './model'

export const authorizations = new Elysia()
  .model({
    Authorization: AuthorizationSchema,
    AuthorizationPostRequest: AuthorizationPostRequestSchema,
    AuthorizationUpdateRequest: AuthorizationUpdateRequestSchema,
    Authorizations: AuthorizationsSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    Permission: PermissionSchema,
    Resource: ResourceSchema,
  })
  .get('/authorizations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuthorizationsModel.GetAuthorizationsQuery,
    headers: AuthorizationsModel.GetAuthorizationsHeaders,
    response: { 200: 'Authorizations', default: 'Error' },
    detail: {
      tags: ['Authorizations'],
      summary: 'List all authorizations',
      operationId: 'GetAuthorizations',
    },
  })
  .post('/authorizations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthorizationsModel.PostAuthorizationsHeaders,
    body: 'AuthorizationPostRequest',
    response: { 201: 'Authorization', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Authorizations'],
      summary: 'Create an authorization',
      operationId: 'PostAuthorizations',
    },
  })
  .get('/authorizations/:authID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthorizationsModel.GetAuthorizationsIDParams,
    headers: AuthorizationsModel.GetAuthorizationsIDHeaders,
    response: { 200: 'Authorization', default: 'Error' },
    detail: {
      tags: ['Authorizations'],
      summary: 'Retrieve an authorization',
      operationId: 'GetAuthorizationsID',
    },
  })
  .delete('/authorizations/:authID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthorizationsModel.DeleteAuthorizationsIDParams,
    headers: AuthorizationsModel.DeleteAuthorizationsIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Authorizations'],
      summary: 'Delete an authorization',
      operationId: 'DeleteAuthorizationsID',
    },
  })
  .patch('/authorizations/:authID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuthorizationsModel.PatchAuthorizationsIDParams,
    headers: AuthorizationsModel.PatchAuthorizationsIDHeaders,
    body: 'AuthorizationUpdateRequest',
    response: { 200: 'Authorization', default: 'Error' },
    detail: {
      tags: ['Authorizations'],
      summary: 'Update an authorization to be active or inactive',
      operationId: 'PatchAuthorizationsID',
    },
  })
