import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  KubernetesDescribeResourceResponseSchema,
  KubernetesK8sApplicationResourceSchema,
  KubernetesK8sApplicationSchema,
  KubernetesK8sClusterRoleBindingSchema,
  KubernetesK8sClusterRoleSchema,
  KubernetesK8sConfigMapSchema,
  KubernetesK8sCronJobDeleteRequestsSchema,
  KubernetesK8sCronJobSchema,
  KubernetesK8sDashboardSchema,
  KubernetesK8sEventSchema,
  KubernetesK8sIngressClassSchema,
  KubernetesK8sIngressControllerSchema,
  KubernetesK8sIngressDeleteRequestsSchema,
  KubernetesK8sIngressInfoSchema,
  KubernetesK8sIngressPathSchema,
  KubernetesK8sIngressTLSSchema,
  KubernetesK8sJobDeleteRequestsSchema,
  KubernetesK8sJobSchema,
  KubernetesK8sPersistentVolumeClaimSchema,
  KubernetesK8sPersistentVolumeSchema,
  KubernetesK8sPodTemplateSchema,
  KubernetesK8sResourceQuotaSchema,
  KubernetesK8sRoleBindingDeleteRequestsSchema,
  KubernetesK8sRoleBindingSchema,
  KubernetesK8sRoleDeleteRequestsSchema,
  KubernetesK8sRoleSchema,
  KubernetesK8sSecretSchema,
  KubernetesK8sServiceAccountDeleteRequestsSchema,
  KubernetesK8sServiceAccountSchema,
  KubernetesK8sServiceDeleteRequestsSchema,
  KubernetesK8sServiceInfoSchema,
  KubernetesK8sServiceIngressSchema,
  KubernetesK8sServicePortSchema,
  KubernetesK8sStorageClassSchema,
  KubernetesK8sVolumeDeleteRequestSchema,
  KubernetesK8sVolumeInfoSchema,
  KubernetesKubernetesCreateNamespaceResponseSchema,
  KubernetesKubernetesDeploymentListResponseSchema,
  KubernetesKubernetesDeploymentResponseSchema,
  KubernetesKubernetesNodeResponseSchema,
  KubernetesKubernetesPodListResponseSchema,
  KubernetesKubernetesReplicaSetListResponseSchema,
  KubernetesKubernetesResourceQuotaListResponseSchema,
  KubernetesKubernetesVersionResponseSchema,
  KubernetesManifestDryRunResponseSchema,
  PortainerK8sNamespaceInfoSchema,
  PortainerK8sNodesLimitsSchema,
  V1PersistentVolumeAccessModeSchema,
  V1PersistentVolumeModeSchema,
  V1PersistentVolumeReclaimPolicySchema,
  V1beta1NodeMetricsListSchema,
  V1beta1NodeMetricsSchema,
  V1beta1PodMetricsListSchema,
  V1beta1PodMetricsSchema,
} from '../components'

const t = initTRPC.create()

export const kubernetesRouter = t.router({
  getKubernetesIdApplications: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', nodeName: 'string' }))
    .output(type(KubernetesK8sApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdApplicationsCount: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRoleBindingsDelete: t.procedure
    .input(type({ id: 'number.integer', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRolesDelete: t.procedure
    .input(type({ id: 'number.integer', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterrolebindings: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sClusterRoleBindingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterroles: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sClusterRoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmaps: t.procedure
    .input(type({ id: 'number.integer', isUsed: 'boolean' }))
    .output(type(KubernetesK8sConfigMapSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmapsCount: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdCronJobs: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sCronJobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdCronJobsDelete: t.procedure
    .input(type({ id: 'number.integer', body: KubernetesK8sCronJobDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDashboard: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sDashboardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDeployments: t.procedure
    .input(type({ id: 'number.integer', 'labelSelector?': 'string', 'fieldSelector?': 'string' }))
    .output(KubernetesKubernetesDeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDescribe: t.procedure
    .input(type({ id: 'number.integer', name: 'string', kind: 'string', 'namespace?': 'string' }))
    .output(KubernetesDescribeResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdEvents: t.procedure
    .input(type({ id: 'number.integer', 'resourceId?': 'string' }))
    .output(type(KubernetesK8sEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressclasses: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sIngressClassSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresscontrollers: t.procedure
    .input(type({ id: 'number.integer', 'allowedOnly?': 'boolean' }))
    .output(type(KubernetesK8sIngressControllerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdIngresscontrollers: t.procedure
    .input(type({ id: 'number.integer', body: type(KubernetesK8sIngressControllerSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresses: t.procedure
    .input(type({ id: 'number.integer', 'withServices?': 'boolean' }))
    .output(type(KubernetesK8sIngressInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressesCount: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdIngressesDelete: t.procedure
    .input(type({ id: 'number.integer', body: KubernetesK8sIngressDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdJobs: t.procedure
    .input(type({ id: 'number.integer', 'includeCronJobChildren?': 'boolean' }))
    .output(type(KubernetesK8sJobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdJobsDelete: t.procedure
    .input(type({ id: 'number.integer', body: KubernetesK8sJobDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdManifestsDryRun: t.procedure
    .input(
      type({
        id: 'number.integer',
        'manifests?': type('string[]').describe(
          'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
        ),
        'namespace?': type('string').describe(
          'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
        ),
      }),
    )
    .output(KubernetesManifestDryRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMaxResourceLimits: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerK8sNodesLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsApplicationsResources: t.procedure
    .input(type({ id: 'number.integer', node: 'string' }))
    .output(KubernetesK8sApplicationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodes: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(V1beta1NodeMetricsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodesName: t.procedure
    .input(type({ id: 'number.integer', name: 'string' }))
    .output(V1beta1NodeMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceName: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', name: 'string' }))
    .output(V1beta1PodMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceNamespace: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string' }))
    .output(V1beta1PodMetricsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespaces: t.procedure
    .input(
      type({
        id: 'number.integer',
        'withResourceQuota?': 'boolean',
        'withUnhealthyEvents?': 'boolean',
      }),
    )
    .output(type(PortainerK8sNamespaceInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespaces: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'Owner?': 'string',
        'ResourceQuota?': KubernetesK8sResourceQuotaSchema,
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespaces: t.procedure
    .input(
      type({
        id: 'number.integer',
        'Annotations?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'Owner?': 'string',
        'ResourceQuota?': KubernetesK8sResourceQuotaSchema,
      }),
    )
    .output(KubernetesKubernetesCreateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespaces: t.procedure
    .input(type({ id: 'number.integer', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespace: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', 'withResourceQuota?': 'boolean' }))
    .output(PortainerK8sNamespaceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespace: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'Owner?': 'string',
        'ResourceQuota?': KubernetesK8sResourceQuotaSchema,
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceConfigmaps: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
      }),
    )
    .output(KubernetesK8sConfigMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', configmap: 'string' }))
    .output(KubernetesK8sConfigMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        configmap: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
      }),
    )
    .output(KubernetesK8sConfigMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', configmap: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'labelSelector?': 'string',
        'fieldSelector?': 'string',
      }),
    )
    .output(KubernetesKubernetesDeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'annotations?': type({ '[string]': 'string' }),
        'labels?': type({ '[string]': 'string' }),
        'name?': 'string',
        'pod?': KubernetesK8sPodTemplateSchema,
        'replicas?': 'number.integer',
        'selector?': type({ '[string]': 'string' }).describe(
          'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
        ),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', name: 'string' }))
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        name: 'string',
        'annotations?': type({ '[string]': 'string' }),
        'labels?': type({ '[string]': 'string' }),
        'pod?': KubernetesK8sPodTemplateSchema,
        'replicas?': 'number.integer',
        'selector?': type({ '[string]': 'string' }).describe(
          'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
        ),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        name: 'string',
        'annotations?': type({ '[string]': 'string' }),
        'podAnnotations?': type({ '[string]': 'string' }),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeploymentsNameRollback: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        name: 'string',
        'revision?': 'number.integer',
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsNameScale: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        name: 'string',
        'replicas?': 'number.integer',
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceEvents: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', 'resourceId?': 'string' }))
    .output(type(KubernetesK8sEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string' }))
    .output(type(KubernetesK8sIngressControllerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        body: type(KubernetesK8sIngressControllerSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string' }))
    .output(type(KubernetesK8sIngressInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'ClassName?': 'string',
        'CreationDate?': 'string',
        'Hosts?': 'string[]',
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'Namespace?': 'string',
        'Paths?': type(KubernetesK8sIngressPathSchema).array(),
        'TLS?': type(KubernetesK8sIngressTLSSchema).array(),
        'Type?': 'string',
        'UID?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'ClassName?': 'string',
        'CreationDate?': 'string',
        'Hosts?': 'string[]',
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'Namespace?': 'string',
        'Paths?': type(KubernetesK8sIngressPathSchema).array(),
        'TLS?': type(KubernetesK8sIngressTLSSchema).array(),
        'Type?': 'string',
        'UID?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngressesIngress: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', ingress: 'string' }))
    .output(KubernetesK8sIngressInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string' }))
    .output(type(KubernetesK8sPersistentVolumeClaimSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'accessModes?': type(V1PersistentVolumeAccessModeSchema).array(),
        'annotations?': type({ '[string]': 'string' }),
        'labels?': type({ '[string]': 'string' }),
        'name?': 'string',
        'storage?': 'string',
        'storageClass?': 'string',
        'volumeMode?': V1PersistentVolumeModeSchema,
      }),
    )
    .output(KubernetesK8sPersistentVolumeClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', name: 'string' }))
    .output(KubernetesK8sPersistentVolumeClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePods: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'labelSelector?': 'string',
        'fieldSelector?': 'string',
      }),
    )
    .output(KubernetesKubernetesPodListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespacePodsName: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePodsNameLog: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        name: 'string',
        'container?': 'string',
        'tailLines?': 'number.integer',
        'sinceSeconds?': 'number.integer',
        'timestamps?': 'boolean',
        'previous?': 'boolean',
        'follow?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePodsNameRestart: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceReplicasets: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'deployment?': 'string',
        'labelSelector?': 'string',
        'fieldSelector?': 'string',
      }),
    )
    .output(KubernetesKubernetesReplicaSetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceResourceQuotas: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string' }))
    .output(KubernetesKubernetesResourceQuotaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceSecrets: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'SecretType?': 'string',
      }),
    )
    .output(KubernetesK8sSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', secret: 'string' }))
    .output(KubernetesK8sSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        secret: 'string',
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'SecretType?': 'string',
      }),
    )
    .output(KubernetesK8sSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', secret: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServiceAccountsName: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', name: 'string' }))
    .output(KubernetesK8sServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        name: 'string',
        'secretNames?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string' }))
    .output(type(KubernetesK8sServiceInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'AllocateLoadBalancerNodePorts?': 'boolean',
        'Annotations?': type({ '[string]': 'string' }),
        'Applications?': type(KubernetesK8sApplicationSchema)
          .array()
          .describe('serviceList screen'),
        'ClusterIPs?': 'string[]',
        'CreationDate?': 'string',
        'ExternalIPs?': 'string[]',
        'ExternalName?': 'string',
        'IngressStatus?': type(KubernetesK8sServiceIngressSchema).array(),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'Namespace?': 'string',
        'Ports?': type(KubernetesK8sServicePortSchema).array(),
        'Selector?': type({ '[string]': 'string' }),
        'Type?': 'string',
        'UID?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'AllocateLoadBalancerNodePorts?': 'boolean',
        'Annotations?': type({ '[string]': 'string' }),
        'Applications?': type(KubernetesK8sApplicationSchema)
          .array()
          .describe('serviceList screen'),
        'ClusterIPs?': 'string[]',
        'CreationDate?': 'string',
        'ExternalIPs?': 'string[]',
        'ExternalName?': 'string',
        'IngressStatus?': type(KubernetesK8sServiceIngressSchema).array(),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': 'string',
        'Namespace?': 'string',
        'Ports?': type(KubernetesK8sServicePortSchema).array(),
        'Selector?': type({ '[string]': 'string' }),
        'Type?': 'string',
        'UID?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSystem: t.procedure
    .input(
      type({
        id: 'number.integer',
        namespace: 'string',
        'System?': type('boolean').describe(
          'Toggle the system state of this namespace to true or false',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceVolumes: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', 'withApplications?': 'boolean' }))
    .output(type({ '[string]': KubernetesK8sVolumeInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesCount: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodes: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesKubernetesNodeResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNodesNameDrain: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: 'string',
        'DeleteEmptyDirData?': type('boolean').describe(
          'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
        ),
        'DisableEviction?': type('boolean').describe(
          'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
        ),
        'Force?': type('boolean').describe(
          'Force allows deletion of standalone pods not managed by a controller.',
        ),
        'GracePeriodSeconds?': type('number.integer').describe(
          "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
        ),
        'IgnoreDaemonSets?': type('boolean').describe(
          'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
        ),
        'TimeoutSeconds?': type('number.integer').describe(
          'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodesLimits: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerK8sNodesLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumeClaims: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sPersistentVolumeClaimSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumeClaimsDelete: t.procedure
    .input(
      type({ id: 'number.integer', body: type(KubernetesK8sVolumeDeleteRequestSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumeClaimsResize: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': 'string',
        'namespace?': 'string',
        'newSize?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumes: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sPersistentVolumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumesName: t.procedure
    .input(type({ id: 'number.integer', name: 'string' }))
    .output(KubernetesK8sPersistentVolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumesDelete: t.procedure
    .input(type({ id: 'number.integer', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumesReclaimPolicy: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': 'string',
        'reclaimPolicy?': V1PersistentVolumeReclaimPolicySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPods: t.procedure
    .input(type({ id: 'number.integer', 'labelSelector?': 'string', 'fieldSelector?': 'string' }))
    .output(KubernetesKubernetesPodListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRbacEnabled: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRoleBindingsDelete: t.procedure
    .input(type({ id: 'number.integer', body: KubernetesK8sRoleBindingDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRolebindings: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sRoleBindingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRoles: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sRoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRolesDelete: t.procedure
    .input(type({ id: 'number.integer', body: KubernetesK8sRoleDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecrets: t.procedure
    .input(type({ id: 'number.integer', isUsed: 'boolean' }))
    .output(type(KubernetesK8sSecretSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecretsCount: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServiceAccountsDelete: t.procedure
    .input(type({ id: 'number.integer', body: KubernetesK8sServiceAccountDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServiceaccounts: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sServiceAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServices: t.procedure
    .input(type({ id: 'number.integer', 'withApplications?': 'boolean' }))
    .output(type(KubernetesK8sServiceInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServicesCount: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServicesDelete: t.procedure
    .input(type({ id: 'number.integer', body: KubernetesK8sServiceDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClasses: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(KubernetesK8sStorageClassSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClassesName: t.procedure
    .input(type({ id: 'number.integer', name: 'string' }))
    .output(KubernetesK8sStorageClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdStorageClassesNameDefault: t.procedure
    .input(type({ id: 'number.integer', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdStorageClassesDelete: t.procedure
    .input(type({ id: 'number.integer', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVersion: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(KubernetesKubernetesVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumes: t.procedure
    .input(type({ id: 'number.integer', 'withApplications?': 'boolean' }))
    .output(type({ '[string]': KubernetesK8sVolumeInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesNamespaceVolume: t.procedure
    .input(type({ id: 'number.integer', namespace: 'string', volume: 'string' }))
    .output(KubernetesK8sVolumeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesCount: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesConfig: t.procedure
    .input(type({ 'ids?': 'number.integer[]', 'excludeIds?': 'number.integer[]' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
