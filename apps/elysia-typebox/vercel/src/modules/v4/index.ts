import { Elysia, t } from 'elysia'
import {
  NamedSandboxSchema,
  PaginationSchema,
  SandboxForwardRuleSchema,
  SandboxInjectionRuleSchema,
  SandboxNetworkPolicySchema,
  SandboxPublicRouteSchema,
  SandboxResponseRuleSchema,
  SessionSchema,
} from '../../components/schemas'
import { V4Model } from './model'

export const v4 = new Elysia()
  .model({
    NamedSandbox: NamedSandboxSchema,
    Pagination: PaginationSchema,
    SandboxForwardRule: SandboxForwardRuleSchema,
    SandboxInjectionRule: SandboxInjectionRuleSchema,
    SandboxNetworkPolicy: SandboxNetworkPolicySchema,
    SandboxPublicRoute: SandboxPublicRouteSchema,
    SandboxResponseRule: SandboxResponseRuleSchema,
    Session: SessionSchema,
  })
  .post('/v4/sandboxes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.createSandboxesV4Query,
    body: V4Model.createSandboxesV4Body,
    response: {
      200: V4Model.createSandboxesV4Response200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Create a named sandbox',
      description:
        'Creates a named sandbox environment. Named sandboxes have a unique name within a project and support automatic snapshotting on shutdown. When no `image` is provided (and the sandbox is not restored from a snapshot), the sandbox is created from the default universal image. Unlike v3, snapshots expire after 7 days by default and persistent sandboxes keep only their most recent snapshot unless `keepLastSnapshots` is configured otherwise (or set to `null` to disable the limit).',
      operationId: 'createSandboxesV4',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v4/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.listAliasesQuery,
    response: {
      200: V4Model.listAliasesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'List aliases',
      description:
        'Retrieves a list of aliases for the authenticated User or Team. When `domain` is provided, only aliases for that domain will be returned. When `projectId` is provided, it will only return the given project aliases.',
      operationId: 'listAliases',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v4/aliases/:idOrAlias', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.getAliasParams,
    query: V4Model.getAliasQuery,
    response: {
      200: V4Model.getAliasResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'Get an Alias',
      description: 'Retrieves an Alias for the given host name or alias ID.',
      operationId: 'getAlias',
      security: [{ bearerToken: [] }],
    },
  })
