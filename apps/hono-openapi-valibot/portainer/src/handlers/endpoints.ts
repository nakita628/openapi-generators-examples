import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EdgeStackPayloadSchema,
  EndpointedgeEndpointEdgeStatusInspectResponseSchema,
  EndpointsEnvironmentSummaryCountsResponseSchema,
  EndpointsDockerhubStatusResponseSchema,
  EndpointsEndpointCreateGlobalKeyResponseSchema,
  EndpointsEndpointDeleteBatchPartialResponseSchema,
  EndpointsEndpointDeleteBatchPayloadSchema,
  EndpointsEndpointSettingsUpdatePayloadSchema,
  EndpointsEndpointUpdatePayloadSchema,
  EndpointsEndpointUpdateRelationsPayloadSchema,
  EndpointsForceUpdateServicePayloadSchema,
  EndpointsRegistryAccessPayloadSchema,
  HelmInstallChartPayloadSchema,
  PortainerEndpointSchema,
  PortainerRegistrySchema,
  ReleaseReleaseSchema,
  ReleaseReleaseElementSchema,
  SwarmServiceUpdateResponseSchema,
} from '../components'

export const endpointsHandler = new Hono()
  .get(
    '/endpoints',
    describeRoute({
      description:
        'List all environments(endpoints) based on the current user authorizations. Will\nreturn all environments(endpoints) if using an administrator or team leader account otherwise it will\nonly return authorized environments(endpoints).\n**Access policy**: restricted',
      operationId: 'EndpointList',
      responses: {
        '200': {
          description: 'Endpoints',
          content: { 'application/json': { schema: resolver(v.array(PortainerEndpointSchema)) } },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List environments(endpoints)',
      tags: ['endpoints'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.picklist([
            'Name',
            'Group',
            'Status',
            'LastCheckIn',
            'EdgeID',
            'PlatformType',
            'Health',
            'Id',
          ]),
          order: v.string(),
          search: v.string(),
          groupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
              ),
            ),
          ),
          platformTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
          outdated: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          excludeGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          tagIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          tagsPartialMatch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          endpointIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          excludeIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          agentVersions: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          edgeAsync: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          edgeDeviceUntrusted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          edgeCheckInPassedSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          excludeSnapshots: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          name: v.string(),
          edgeStackId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          edgeStackStatus: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(9),
              v.literal(10),
              v.literal(11),
              v.literal(12),
              v.literal(13),
            ]),
          ),
          edgeGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          excludeEdgeGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints',
    describeRoute({
      description:
        'Create a new environment(endpoint) that will be used to manage an environment(endpoint).\n**Access policy**: administrator',
      operationId: 'EndpointCreate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerEndpointSchema) } },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'Name is not unique' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new environment(endpoint)',
      tags: ['endpoints'],
    }),
    validator(
      'form',
      v.object({
        Name: v.pipe(
          v.string(),
          v.description(
            'Name that will be used to identify this environment(endpoint) (example: my-environment)',
          ),
        ),
        EndpointCreationType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
            ]),
          ),
          v.description(
            'Environment(Endpoint) type. Value must be one of: 1 (Local Docker environment), 2 (Agent environment), 3 (Azure environment), 4 (Edge agent environment) or 5 (Local Kubernetes Environment)',
          ),
        ),
        ContainerEngine: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Container engine used by the environment(endpoint). Value must be one of: 'docker' or 'podman'",
            ),
          ),
        ),
        URL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL or IP address of a Docker host (example: docker.mydomain.tld:2375). Defaults to local if not specified (Linux: /var/run/docker.sock, Windows: //./pipe/docker_engine). Cannot be empty if EndpointCreationType is set to 4 (Edge agent environment)',
            ),
          ),
        ),
        PublicURL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL or IP address where exposed containers will be reachable. Defaults to URL if not specified (example: docker.mydomain.tld:2375)',
            ),
          ),
        ),
        GroupID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Environment(Endpoint) group identifier. If not specified will default to 1 (unassigned).',
            ),
          ),
        ),
        TLS: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Require TLS to connect against this environment(endpoint). Must be true if EndpointCreationType is set to 2 (Agent environment)',
            ),
          ),
        ),
        TLSSkipVerify: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Skip server verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
            ),
          ),
        ),
        TLSSkipClientVerify: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Skip client verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
            ),
          ),
        ),
        TLSCACertFile: v.optional(v.pipe(v.file(), v.description('TLS CA certificate file'))),
        TLSCertFile: v.optional(v.pipe(v.file(), v.description('TLS client certificate file'))),
        TLSKeyFile: v.optional(v.pipe(v.file(), v.description('TLS client key file'))),
        AzureApplicationID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Azure application ID. Required if environment(endpoint) type is set to 3',
            ),
          ),
        ),
        AzureTenantID: v.optional(
          v.pipe(
            v.string(),
            v.description('Azure tenant ID. Required if environment(endpoint) type is set to 3'),
          ),
        ),
        AzureAuthenticationKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Azure authentication key. Required if environment(endpoint) type is set to 3',
            ),
          ),
        ),
        TagIds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'JSON-parsable array of tag identifiers to which this environment(endpoint) is associated',
            ),
          ),
        ),
        EdgeCheckinInterval: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The check in interval for edge agent (in seconds)'),
          ),
        ),
        EdgeTunnelServerAddress: v.optional(
          v.pipe(
            v.string(),
            v.description('URL or IP address that will be used to establish a reverse tunnel'),
          ),
        ),
        Gpus: v.optional(
          v.pipe(
            v.string(),
            v.description('List of GPUs - json stringified array of {name, value} structs'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated: use the `POST` endpoint instead.\nRemove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      operationId: 'EndpointDeleteBatchDeprecated',
      responses: {
        '204': { description: 'Environment(s) successfully deleted.' },
        '207': {
          description:
            'Partial success. Some environments were deleted successfully, while others failed.',
          content: {
            'application/json': {
              schema: resolver(EndpointsEndpointDeleteBatchPartialResponseSchema),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description:
            'Server error occurred while attempting to delete the specified environments.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Remove multiple environments',
      tags: ['endpoints'],
    }),
    validator('json', EndpointsEndpointDeleteBatchPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id',
    describeRoute({
      description:
        'Retrieve details about an environment(endpoint).\n**Access policy**: restricted',
      operationId: 'EndpointInspect',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerEndpointSchema) } },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Environment(Endpoint) not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect an environment(endpoint)',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          excludeSnapshot: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id',
    describeRoute({
      description: 'Update an environment(endpoint).\n**Access policy**: authenticated',
      operationId: 'EndpointUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerEndpointSchema) } },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Environment(Endpoint) not found' },
        '409': { description: 'Name is not unique' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update an environment(endpoint)',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', EndpointsEndpointUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/:id',
    describeRoute({
      description:
        'Remove the environment associated to the specified identifier and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      operationId: 'EndpointDelete',
      responses: {
        '204': { description: 'Environment successfully deleted.' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '404': {
          description:
            'Unable to find the environment with the specified identifier inside the database.',
        },
        '500': { description: 'Server error occurred while attempting to delete the environment.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Remove an environment',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/association',
    describeRoute({
      description:
        'De-association an edge environment(endpoint).\n**Access policy**: administrator',
      operationId: 'EndpointAssociationDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'Environment(Endpoint) not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'De-association an edge environment(endpoint)',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/docker/v2/browse/put',
    describeRoute({
      description:
        'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary:
        'Upload a file under a specific path on the file system of an environment (endpoint)',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ volumeID: v.string() }))),
    validator(
      'form',
      v.object({
        Path: v.pipe(v.string(), v.description('The destination path to upload the file to')),
        file: v.pipe(v.file(), v.description('The file to upload')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/dockerhub/:registryId',
    describeRoute({
      description:
        'get docker pull limits for a docker hub registry in the environment\n**Access policy**:',
      operationId: 'endpointDockerhubStatus',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(EndpointsDockerhubStatusResponseSchema) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'registry or endpoint not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'fetch docker pull limits',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        registryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/edge/jobs/:jobID/logs',
    describeRoute({
      description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update the logs collected from an Edge Job',
      tags: ['edge_agent'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        jobID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/edge/stacks/:stackId',
    describeRoute({
      description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EdgeStackPayloadSchema) } },
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Inspect an Edge Stack for an Environment',
      tags: ['edge_agent', 'edge_stacks'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stackId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/edge/status',
    describeRoute({
      description:
        'Endpoint for edge agent to check status of environment\n**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
      operationId: 'EndpointEdgeStatusInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            '*/*': { schema: resolver(EndpointedgeEndpointEdgeStatusInspectResponseSchema) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to access environment' },
        '404': { description: 'Environment not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Get environment status',
      tags: ['edge_agent'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/forceupdateservice',
    describeRoute({
      description: 'force update a docker service\n**Access policy**: authenticated',
      operationId: 'endpointForceUpdateService',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SwarmServiceUpdateResponseSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'endpoint not found, or service not found or not accessible' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'force update a docker service',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', EndpointsForceUpdateServicePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/kubernetes/helm',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'HelmList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(v.array(ReleaseReleaseElementSchema)) },
          },
        },
        '400': { description: 'Invalid environment(endpoint) identifier' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Environment(Endpoint) or ServiceAccount not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List Helm Releases',
      tags: ['helm'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ namespace: v.string(), filter: v.string(), selector: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/kubernetes/helm',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'HelmInstall',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(ReleaseReleaseSchema) } },
        },
        '400': { description: 'Invalid request payload' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Environment(Endpoint) or ServiceAccount not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Install Helm Chart',
      tags: ['helm'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          dryRun: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', HelmInstallChartPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/kubernetes/helm/:release',
    describeRoute({
      description:
        'Get details of a helm release by release name\n**Access policy**: authenticated',
      operationId: 'HelmGet',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ReleaseReleaseSchema) } },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to retrieve the release.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a helm release',
      tags: ['helm'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        release: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          namespace: v.string(),
          showResources: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          revision: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/:id/kubernetes/helm/:release',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'HelmDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid environment(endpoint) id or bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Environment(Endpoint) or ServiceAccount not found' },
        '500': { description: 'Server error or helm error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Delete Helm Release',
      tags: ['helm'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        release: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/kubernetes/helm/:release/history',
    describeRoute({
      description:
        'Get a historical list of releases by release name\n**Access policy**: authenticated',
      operationId: 'HelmGetHistory',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(ReleaseReleaseSchema)) } },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the historical list of releases.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a historical list of releases',
      tags: ['helm'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        release: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/kubernetes/helm/:release/rollback',
    describeRoute({
      description:
        'Rollback a helm release to a previous revision\n**Access policy**: authenticated',
      operationId: 'HelmRollback',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ReleaseReleaseSchema) } },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or release name.',
        },
        '500': { description: 'Server error occurred while attempting to rollback the release.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Rollback a helm release',
      tags: ['helm'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        release: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          namespace: v.string(),
          revision: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          waitForJobs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          recreate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/registries',
    describeRoute({
      description:
        'List all registries based on the current user authorizations in current environment.\n**Access policy**: authenticated',
      operationId: 'endpointRegistriesList',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(PortainerRegistrySchema)) } },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List Registries on environment',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/registries/:registryId',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'endpointRegistryAccess',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Endpoint not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'update registry access for environment',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        registryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', EndpointsRegistryAccessPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/settings',
    describeRoute({
      description:
        'Update settings for an environment(endpoint).\n**Access policy**: authenticated',
      operationId: 'EndpointSettingsUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerEndpointSchema) } },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Environment(Endpoint) not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update settings for an environment(endpoint)',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', EndpointsEndpointSettingsUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/snapshot',
    describeRoute({
      description: 'Snapshots an environment(endpoint)\n**Access policy**: administrator',
      operationId: 'EndpointSnapshot',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'Environment(Endpoint) not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Snapshots an environment(endpoint)',
      tags: ['endpoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/delete',
    describeRoute({
      description:
        'Remove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      operationId: 'EndpointDeleteBatch',
      responses: {
        '204': { description: 'Environment(s) successfully deleted.' },
        '207': {
          description:
            'Partial success. Some environments were deleted successfully, while others failed.',
          content: {
            'application/json': {
              schema: resolver(EndpointsEndpointDeleteBatchPartialResponseSchema),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description:
            'Server error occurred while attempting to delete the specified environments.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Remove multiple environments',
      tags: ['endpoints'],
    }),
    validator('json', EndpointsEndpointDeleteBatchPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/global-key',
    describeRoute({
      operationId: 'EndpointCreateGlobalKey',
      responses: {
        '200': {
          description: 'Success',
          content: { '*/*': { schema: resolver(EndpointsEndpointCreateGlobalKeyResponseSchema) } },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      summary: 'Create or retrieve the endpoint for an EdgeID',
      tags: ['endpoints'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/relations',
    describeRoute({
      description:
        'Update relations for a list of environments\nEdge groups, tags and environment group can be updated.\n\n**Access policy**: administrator',
      operationId: 'EndpointUpdateRelations',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Update relations for a list of environments',
      tags: ['endpoints'],
    }),
    validator('json', EndpointsEndpointUpdateRelationsPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/snapshot',
    describeRoute({
      description: 'Snapshot all environments(endpoints)\n**Access policy**: administrator',
      operationId: 'EndpointSnapshots',
      responses: { '204': { description: 'Success' }, '500': { description: 'Server Error' } },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Snapshot all environments(endpoints)',
      tags: ['endpoints'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/summary',
    describeRoute({
      description:
        'Returns counts of environments by status (up, down) and ungrouped environments (unassigned), plus breakdowns by group, type, and health.\n**Access policy**: restricted',
      operationId: 'EndpointSummaryCounts',
      responses: {
        '200': {
          description: 'Environment summary counts',
          content: {
            'application/json': {
              schema: resolver(EndpointsEnvironmentSummaryCountsResponseSchema),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Get environment summary counts',
      tags: ['endpoints'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
