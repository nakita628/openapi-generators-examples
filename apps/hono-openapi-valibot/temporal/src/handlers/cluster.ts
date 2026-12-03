import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DescribeNamespaceResponseSchema,
  GetClusterInfoResponseSchema,
  GetNexusEndpointResponseSchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListSearchAttributesResponseSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  StatusSchema,
  UpdateNamespaceRequestSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointRequestSchema,
  UpdateNexusEndpointResponseSchema,
} from '../components'

export const clusterHandler = new Hono()
  .get(
    '/cluster',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'GetClusterInfo returns information about temporal cluster',
      operationId: 'GetClusterInfo',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetClusterInfoResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/namespaces',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'ListNamespaces returns the information and configuration for all namespaces.',
      operationId: 'ListNamespaces',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListNamespacesResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          'namespaceFilter.includeDeleted': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/namespaces',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RegisterNamespace creates a new namespace which can be used as a container for all resources.\n\n A Namespace is a top level entity within Temporal, and is used as a container for resources\n like workflow executions, task queues, etc. A Namespace acts as a sandbox and provides\n isolation for all resources within the namespace. All resources belongs to exactly one\n namespace.',
      operationId: 'RegisterNamespace',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RegisterNamespaceResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', RegisterNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/namespaces/:namespace',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'DescribeNamespace returns the information and configuration for a registered namespace.',
      operationId: 'DescribeNamespace',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DescribeNamespaceResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          weakConsistency: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/namespaces/:namespace/search-attributes',
    describeRoute({
      tags: ['OperatorService'],
      description:
        'ListSearchAttributes returns comprehensive information about search attributes.',
      operationId: 'ListSearchAttributes',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListSearchAttributesResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/namespaces/:namespace/update',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'UpdateNamespace is used to update the information and configuration of a registered\n namespace.',
      operationId: 'UpdateNamespace',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateNamespaceResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ namespace: v.string() })),
    validator('json', UpdateNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/nexus/endpoints',
    describeRoute({
      tags: ['OperatorService'],
      description:
        "List all Nexus endpoints for the cluster, sorted by ID in ascending order. Set page_token in the request to the\n next_page_token field of the previous response to get the next page of results. An empty next_page_token\n indicates that there are no more results. During pagination, a newly added service with an ID lexicographically\n earlier than the previous page's last endpoint's ID may be missed.",
      operationId: 'ListNexusEndpoints',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListNexusEndpointsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/nexus/endpoints',
    describeRoute({
      tags: ['OperatorService'],
      description:
        'Create a Nexus endpoint. This will fail if an endpoint with the same name is already registered with a status of\n ALREADY_EXISTS.\n Returns the created endpoint with its initial version. You may use this version for subsequent updates.',
      operationId: 'CreateNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateNexusEndpointResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', CreateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/nexus/endpoints/:id',
    describeRoute({
      tags: ['OperatorService'],
      description:
        'Get a registered Nexus endpoint by ID. The returned version can be used for optimistic updates.',
      operationId: 'GetNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetNexusEndpointResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cluster/nexus/endpoints/:id',
    describeRoute({
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
      operationId: 'DeleteNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeleteNexusEndpointResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ version: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/nexus/endpoints/:id/update',
    describeRoute({
      tags: ['OperatorService'],
      description:
        "Optimistically update a Nexus endpoint based on provided version as obtained via the `GetNexusEndpoint` or\n `ListNexusEndpointResponse` APIs. This will fail with a status of FAILED_PRECONDITION if the version does not\n match.\n Returns the updated endpoint with its updated version. You may use this version for subsequent updates. You don't\n need to increment the version yourself. The server will increment the version for you after each update.",
      operationId: 'UpdateNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateNexusEndpointResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
