import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EndpointsEndpointDeleteBatchPayloadSchema,
  EndpointsEndpointSettingsUpdatePayloadSchema,
  EndpointsEndpointUpdatePayloadSchema,
  EndpointsEndpointUpdateRelationsPayloadSchema,
  EndpointsForceUpdateServicePayloadSchema,
  EndpointsRegistryAccessPayloadSchema,
  HelmInstallChartPayloadSchema,
} from '../components'

export const endpointsHandler = new Hono()
  .get(
    '/endpoints',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .enum([
            'Name',
            'Group',
            'Status',
            'LastCheckIn',
            'EdgeID',
            'PlatformType',
            'Health',
            'Id',
          ])
          .exactOptional(),
        order: z.string().exactOptional(),
        search: z.string().exactOptional(),
        groupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                ]),
              ),
            ),
          )
          .exactOptional(),
        platformTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        outdated: z.stringbool().exactOptional(),
        excludeGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        tagsPartialMatch: z.stringbool().exactOptional(),
        endpointIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        excludeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        agentVersions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        edgeAsync: z.stringbool().exactOptional(),
        edgeDeviceUntrusted: z.stringbool().exactOptional(),
        edgeCheckInPassedSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        excludeSnapshots: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        edgeStackId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        edgeStackStatus: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
            ]),
          )
          .exactOptional(),
        edgeGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        excludeEdgeGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints',
    sValidator(
      'form',
      z.object({
        Name: z
          .string()
          .meta({
            description:
              'Name that will be used to identify this environment(endpoint) (example: my-environment)',
          }),
        EndpointCreationType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
            ]),
          )
          .meta({
            description:
              'Environment(Endpoint) type. Value must be one of: 1 (Local Docker environment), 2 (Agent environment), 3 (Azure environment), 4 (Edge agent environment) or 5 (Local Kubernetes Environment)',
          }),
        ContainerEngine: z
          .string()
          .meta({
            description:
              "Container engine used by the environment(endpoint). Value must be one of: 'docker' or 'podman'",
          })
          .exactOptional(),
        URL: z
          .string()
          .meta({
            description:
              'URL or IP address of a Docker host (example: docker.mydomain.tld:2375). Defaults to local if not specified (Linux: /var/run/docker.sock, Windows: //./pipe/docker_engine). Cannot be empty if EndpointCreationType is set to 4 (Edge agent environment)',
          })
          .exactOptional(),
        PublicURL: z
          .string()
          .meta({
            description:
              'URL or IP address where exposed containers will be reachable. Defaults to URL if not specified (example: docker.mydomain.tld:2375)',
          })
          .exactOptional(),
        GroupID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Environment(Endpoint) group identifier. If not specified will default to 1 (unassigned).',
          })
          .exactOptional(),
        TLS: z
          .stringbool()
          .meta({
            description:
              'Require TLS to connect against this environment(endpoint). Must be true if EndpointCreationType is set to 2 (Agent environment)',
          })
          .exactOptional(),
        TLSSkipVerify: z
          .stringbool()
          .meta({
            description:
              'Skip server verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
          })
          .exactOptional(),
        TLSSkipClientVerify: z
          .stringbool()
          .meta({
            description:
              'Skip client verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
          })
          .exactOptional(),
        TLSCACertFile: z.file().meta({ description: 'TLS CA certificate file' }).exactOptional(),
        TLSCertFile: z.file().meta({ description: 'TLS client certificate file' }).exactOptional(),
        TLSKeyFile: z.file().meta({ description: 'TLS client key file' }).exactOptional(),
        AzureApplicationID: z
          .string()
          .meta({
            description: 'Azure application ID. Required if environment(endpoint) type is set to 3',
          })
          .exactOptional(),
        AzureTenantID: z
          .string()
          .meta({
            description: 'Azure tenant ID. Required if environment(endpoint) type is set to 3',
          })
          .exactOptional(),
        AzureAuthenticationKey: z
          .string()
          .meta({
            description:
              'Azure authentication key. Required if environment(endpoint) type is set to 3',
          })
          .exactOptional(),
        TagIds: z
          .string()
          .meta({
            description:
              'JSON-parsable array of tag identifiers to which this environment(endpoint) is associated',
          })
          .exactOptional(),
        EdgeCheckinInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The check in interval for edge agent (in seconds)' })
          .exactOptional(),
        EdgeTunnelServerAddress: z
          .string()
          .meta({
            description: 'URL or IP address that will be used to establish a reverse tunnel',
          })
          .exactOptional(),
        Gpus: z
          .string()
          .meta({ description: 'List of GPUs - json stringified array of {name, value} structs' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/endpoints', sValidator('json', EndpointsEndpointDeleteBatchPayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ excludeSnapshot: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EndpointsEndpointUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/association',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/docker/v2/browse/put',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ volumeID: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        Path: z.string().meta({ description: 'The destination path to upload the file to' }),
        file: z.file().meta({ description: 'The file to upload' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/dockerhub/:registryId',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        registryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/edge/jobs/:jobID/logs',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        jobID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/edge/stacks/:stackId',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stackId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/edge/status',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/forceupdateservice',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EndpointsForceUpdateServicePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/kubernetes/helm',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespace: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        selector: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/kubernetes/helm',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ dryRun: z.stringbool().exactOptional() })),
    sValidator('json', HelmInstallChartPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/kubernetes/helm/:release',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        release: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespace: z.string().exactOptional(),
        showResources: z.stringbool().exactOptional(),
        revision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/:id/kubernetes/helm/:release',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        release: z.string(),
      }),
    ),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/kubernetes/helm/:release/history',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        release: z.string(),
      }),
    ),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/kubernetes/helm/:release/rollback',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        release: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespace: z.string().exactOptional(),
        revision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        wait: z.stringbool().exactOptional(),
        waitForJobs: z.stringbool().exactOptional(),
        recreate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/:id/registries',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/registries/:registryId',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        registryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EndpointsRegistryAccessPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/:id/settings',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EndpointsEndpointSettingsUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:id/snapshot',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/delete',
    sValidator('json', EndpointsEndpointDeleteBatchPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/global-key', (c) => { throw new Error('Not implemented') })
  .put(
    '/endpoints/relations',
    sValidator('json', EndpointsEndpointUpdateRelationsPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/snapshot', (c) => { throw new Error('Not implemented') })
  .get('/endpoints/summary', (c) => { throw new Error('Not implemented') })
