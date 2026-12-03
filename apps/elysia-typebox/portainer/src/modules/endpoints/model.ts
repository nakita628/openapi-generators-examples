import { t, type UnwrapSchema } from 'elysia'
import {
  PortainerEndpointSchema,
  PortainerRegistrySchema,
  ReleaseReleaseSchema,
  ReleaseReleaseElementSchema,
} from '../../components/schemas'

export const EndpointsModel = {
  EndpointListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(
      t.UnionEnum(
        ['Name', 'Group', 'Status', 'LastCheckIn', 'EdgeID', 'PlatformType', 'Health', 'Id'],
        { default: undefined },
      ),
    ),
    order: t.Optional(t.String()),
    search: t.Optional(t.String()),
    groupIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    status: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    types: t.Optional(t.Array(t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], { default: undefined }))),
    platformTypes: t.Optional(t.Array(t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }))),
    outdated: t.Optional(t.Boolean()),
    excludeGroupIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    tagIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    tagsPartialMatch: t.Optional(t.Boolean()),
    endpointIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    excludeIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    agentVersions: t.Optional(t.Array(t.String())),
    edgeAsync: t.Optional(t.Boolean()),
    edgeDeviceUntrusted: t.Optional(t.Boolean()),
    edgeCheckInPassedSeconds: t.Optional(t.Number()),
    excludeSnapshots: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    edgeStackId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    edgeStackStatus: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    edgeGroupIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    excludeEdgeGroupIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  }),
  EndpointListResponse200: t.Array(PortainerEndpointSchema),
  EndpointCreateBody: t.Form({
    Name: t.String({
      description:
        'Name that will be used to identify this environment(endpoint) (example: my-environment)',
    }),
    EndpointCreationType: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('1'),
            t.Literal('2'),
            t.Literal('3'),
            t.Literal('4'),
            t.Literal('5'),
          ]),
          t.UnionEnum([0, 1, 2, 3, 4, 5], {
            description:
              'Environment(Endpoint) type. Value must be one of: 1 (Local Docker environment), 2 (Agent environment), 3 (Azure environment), 4 (Edge agent environment) or 5 (Local Kubernetes Environment)',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ContainerEngine: t.Optional(
      t.String({
        description:
          "Container engine used by the environment(endpoint). Value must be one of: 'docker' or 'podman'",
      }),
    ),
    URL: t.Optional(
      t.String({
        description:
          'URL or IP address of a Docker host (example: docker.mydomain.tld:2375). Defaults to local if not specified (Linux: /var/run/docker.sock, Windows: //./pipe/docker_engine). Cannot be empty if EndpointCreationType is set to 4 (Edge agent environment)',
      }),
    ),
    PublicURL: t.Optional(
      t.String({
        description:
          'URL or IP address where exposed containers will be reachable. Defaults to URL if not specified (example: docker.mydomain.tld:2375)',
      }),
    ),
    GroupID: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Environment(Endpoint) group identifier. If not specified will default to 1 (unassigned).',
      }),
    ),
    TLS: t.Optional(
      t.BooleanString({
        description:
          'Require TLS to connect against this environment(endpoint). Must be true if EndpointCreationType is set to 2 (Agent environment)',
      }),
    ),
    TLSSkipVerify: t.Optional(
      t.BooleanString({
        description:
          'Skip server verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
      }),
    ),
    TLSSkipClientVerify: t.Optional(
      t.BooleanString({
        description:
          'Skip client verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
      }),
    ),
    TLSCACertFile: t.Optional(t.File({ description: 'TLS CA certificate file' })),
    TLSCertFile: t.Optional(t.File({ description: 'TLS client certificate file' })),
    TLSKeyFile: t.Optional(t.File({ description: 'TLS client key file' })),
    AzureApplicationID: t.Optional(
      t.String({
        description: 'Azure application ID. Required if environment(endpoint) type is set to 3',
      }),
    ),
    AzureTenantID: t.Optional(
      t.String({
        description: 'Azure tenant ID. Required if environment(endpoint) type is set to 3',
      }),
    ),
    AzureAuthenticationKey: t.Optional(
      t.String({
        description: 'Azure authentication key. Required if environment(endpoint) type is set to 3',
      }),
    ),
    TagIds: t.Optional(
      t.String({
        description:
          'JSON-parsable array of tag identifiers to which this environment(endpoint) is associated',
      }),
    ),
    EdgeCheckinInterval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The check in interval for edge agent (in seconds)',
      }),
    ),
    EdgeTunnelServerAddress: t.Optional(
      t.String({
        description: 'URL or IP address that will be used to establish a reverse tunnel',
      }),
    ),
    Gpus: t.Optional(
      t.String({ description: 'List of GPUs - json stringified array of {name, value} structs' }),
    ),
  }),
  EndpointInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EndpointInspectQuery: t.Object({ excludeSnapshot: t.Optional(t.Boolean()) }),
  EndpointUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EndpointDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EndpointAssociationDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postEndpointsByIdDockerV2BrowsePutParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postEndpointsByIdDockerV2BrowsePutQuery: t.Object({ volumeID: t.Optional(t.String()) }),
  postEndpointsByIdDockerV2BrowsePutBody: t.Form({
    Path: t.String({ description: 'The destination path to upload the file to' }),
    file: t.File({ description: 'The file to upload' }),
  }),
  endpointDockerhubStatusParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    registryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postEndpointsByIdEdgeJobsByJobIDLogsParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    jobID: t.Integer({ maximum: 9007199254740991 }),
  }),
  getEndpointsByIdEdgeStacksByStackIdParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    stackId: t.Integer({ maximum: 9007199254740991 }),
  }),
  EndpointEdgeStatusInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  endpointForceUpdateServiceParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  HelmListParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  HelmListQuery: t.Object({
    namespace: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    selector: t.Optional(t.String()),
  }),
  HelmListResponse200: t.Array(ReleaseReleaseElementSchema),
  HelmInstallParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  HelmInstallQuery: t.Object({ dryRun: t.Optional(t.Boolean()) }),
  HelmGetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }), release: t.String() }),
  HelmGetQuery: t.Object({
    namespace: t.Optional(t.String()),
    showResources: t.Optional(t.Boolean()),
    revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  HelmDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }), release: t.String() }),
  HelmDeleteQuery: t.Object({ namespace: t.Optional(t.String()) }),
  HelmGetHistoryParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    release: t.String(),
  }),
  HelmGetHistoryQuery: t.Object({ namespace: t.Optional(t.String()) }),
  HelmGetHistoryResponse200: t.Array(ReleaseReleaseSchema),
  HelmRollbackParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    release: t.String(),
  }),
  HelmRollbackQuery: t.Object({
    namespace: t.Optional(t.String()),
    revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    wait: t.Optional(t.Boolean()),
    waitForJobs: t.Optional(t.Boolean()),
    recreate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  endpointRegistriesListParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  endpointRegistriesListQuery: t.Object({ namespace: t.Optional(t.String()) }),
  endpointRegistriesListResponse200: t.Array(PortainerRegistrySchema),
  endpointRegistryAccessParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    registryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  EndpointSettingsUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EndpointSnapshotParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type EndpointsModel = {
  [k in keyof typeof EndpointsModel]: UnwrapSchema<(typeof EndpointsModel)[k]>
}
