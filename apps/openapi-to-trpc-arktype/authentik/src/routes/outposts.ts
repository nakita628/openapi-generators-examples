import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DockerServiceConnectionRequestSchema,
  DockerServiceConnectionSchema,
  KubernetesServiceConnectionRequestSchema,
  KubernetesServiceConnectionSchema,
  LDAPCheckAccessSchema,
  OutpostDefaultConfigSchema,
  OutpostHealthSchema,
  OutpostRequestSchema,
  OutpostSchema,
  OutpostTypeEnumSchema,
  PaginatedDockerServiceConnectionListSchema,
  PaginatedKubernetesServiceConnectionListSchema,
  PaginatedLDAPOutpostConfigListSchema,
  PaginatedOutpostListSchema,
  PaginatedProxyOutpostConfigListSchema,
  PaginatedRadiusOutpostConfigListSchema,
  PaginatedServiceConnectionListSchema,
  RadiusCheckAccessSchema,
  ServiceConnectionSchema,
  ServiceConnectionStateSchema,
  TypeCreateSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const outpostsRouter = t.router({
  getOutpostsInstances: t.procedure
    .input(
      type({
        'managed__icontains?': 'string',
        'managed__iexact?': 'string',
        'name__icontains?': 'string',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'providers__isnull?': 'boolean',
        'providers_by_pk?': 'number.integer[]',
        'search?': 'string',
        'service_connection__name__icontains?': 'string',
        'service_connection__name__iexact?': 'string',
      }),
    )
    .output(PaginatedOutpostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsInstances: t.procedure
    .input(OutpostRequestSchema)
    .output(OutpostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(OutpostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsInstancesUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: OutpostTypeEnumSchema,
        providers: 'number.integer[]',
        'service_connection?': type('string.uuid | null').describe(
          'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        ),
        config: type({ '[string]': 'unknown' }),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
      }),
    )
    .output(OutpostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsInstancesUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOutpostsInstancesUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': OutpostTypeEnumSchema,
        'providers?': 'number.integer[]',
        'service_connection?': type('string.uuid | null').describe(
          'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        ),
        'config?': type({ '[string]': 'unknown' }),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
      }),
    )
    .output(OutpostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuidHealth: t.procedure
    .input(
      type({
        'managed__icontains?': 'string',
        'managed__iexact?': 'string',
        'name__icontains?': 'string',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'providers__isnull?': 'boolean',
        'providers_by_pk?': 'number.integer[]',
        'search?': 'string',
        'service_connection__name__icontains?': 'string',
        'service_connection__name__iexact?': 'string',
        uuid: 'string.uuid',
      }),
    )
    .output(type(OutpostHealthSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsInstancesUuidRebuildPermissions: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesDefaultSettings: t.procedure.output(OutpostDefaultConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOutpostsLdap: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedLDAPOutpostConfigListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsLdapIdCheckAccess: t.procedure
    .input(type({ 'app_slug?': 'string', id: 'number.integer' }))
    .output(LDAPCheckAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsProxy: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedProxyOutpostConfigListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsRadius: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedRadiusOutpostConfigListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsRadiusIdCheckAccess: t.procedure
    .input(type({ 'app_slug?': 'string', id: 'number.integer' }))
    .output(RadiusCheckAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAll: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedServiceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(ServiceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsAllUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuidState: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(ServiceConnectionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllTypes: t.procedure
    .output(type(TypeCreateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDocker: t.procedure
    .input(
      type({
        'local?': 'boolean',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'tls_authentication?': 'string.uuid',
        'tls_verification?': 'string.uuid',
        'url?': 'string',
      }),
    )
    .output(PaginatedDockerServiceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsServiceConnectionsDocker: t.procedure
    .input(DockerServiceConnectionRequestSchema)
    .output(DockerServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(DockerServiceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          ),
        'tls_verification?': type('string.uuid | null').describe(
          "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        ),
        'tls_authentication?': type('string.uuid | null').describe(
          'Certificate/Key used for authentication. Can be left empty for no authentication.',
        ),
      }),
    )
    .output(DockerServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        'url?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          ),
        'tls_verification?': type('string.uuid | null').describe(
          "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        ),
        'tls_authentication?': type('string.uuid | null').describe(
          'Certificate/Key used for authentication. Can be left empty for no authentication.',
        ),
      }),
    )
    .output(DockerServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDockerUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetes: t.procedure
    .input(
      type({
        'local?': 'boolean',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedKubernetesServiceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsServiceConnectionsKubernetes: t.procedure
    .input(KubernetesServiceConnectionRequestSchema)
    .output(KubernetesServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(KubernetesServiceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        'kubeconfig?': type({ '[string]': 'unknown' }).describe(
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
        ),
        'verify_ssl?': type('boolean').describe(
          'Verify SSL Certificates of the Kubernetes API endpoint',
        ),
      }),
    )
    .output(KubernetesServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        'kubeconfig?': type({ '[string]': 'unknown' }).describe(
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
        ),
        'verify_ssl?': type('boolean').describe(
          'Verify SSL Certificates of the Kubernetes API endpoint',
        ),
      }),
    )
    .output(KubernetesServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetesUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
