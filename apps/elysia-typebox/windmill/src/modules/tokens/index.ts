import { Elysia } from 'elysia'
import {
  ScopeDefinitionSchema,
  ScopeDomainSchema,
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
  TokenRouteCheckSchema,
  TokenWorkspaceAccessSchema,
} from '../../components/schemas'
import { TokensModel } from './model'

export const tokens = new Elysia()
  .model({
    ScopeDefinition: ScopeDefinitionSchema,
    ScopeDomain: ScopeDomainSchema,
    TokenAdminReliance: TokenAdminRelianceSchema,
    TokenIntrospection: TokenIntrospectionSchema,
    TokenRouteCheck: TokenRouteCheckSchema,
    TokenWorkspaceAccess: TokenWorkspaceAccessSchema,
  })
  .get('/tokens/list/scopes', () => { throw new Error('Not implemented') }, {
    response: { 200: TokensModel.ListAvailableScopesResponse200 },
    detail: {
      tags: ['token'],
      summary: 'list of available scopes',
      operationId: 'ListAvailableScopes',
    },
  })
  .get('/tokens/introspect', ({ query }) => { throw new Error('Not implemented') }, {
    query: TokensModel.introspectTokenQuery,
    response: { 200: 'TokenIntrospection' },
    detail: {
      tags: ['token'],
      summary: 'describe the token presenting the request',
      description:
        'Reports what the bearer credential of this request is: its row (label, expiry, bound\nworkspace, scopes, carried admin rights), the identity it acts as in `workspace`, and\nwhether the route layer would admit it on `method` `path`. Only the presented token is\never described. Every token may call it, whatever its scopes.\n',
      operationId: 'introspectToken',
    },
  })
  .post('/tokens/admin_reliance', ({ body }) => { throw new Error('Not implemented') }, {
    body: TokensModel.getTokenAdminRelianceBody,
    response: { 200: TokensModel.getTokenAdminRelianceResponse200 },
    detail: {
      tags: ['token'],
      summary: "what a token would lose without its owner's workspace admin rights",
      description:
        "For each workspace the caller administers among `workspace_ids` (every one when\nomitted), what a token with these scopes reaches only through the caller's admin\nrole: folders they are not a member of, other users' items not shared with them,\nresources the runnables the scopes name reference, and admin-only\nactions the scopes allow. Workspaces with nothing to report are left out. Refused to\na credential that is scoped or withholds admin rights.\n",
      operationId: 'getTokenAdminReliance',
    },
  })
