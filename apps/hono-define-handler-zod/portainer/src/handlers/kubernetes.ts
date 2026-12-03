import { Hono } from 'hono'
import {
  getKubernetesIdApplicationsHandler,
  getKubernetesIdApplicationsCountHandler,
  postKubernetesIdClusterRoleBindingsDeleteHandler,
  postKubernetesIdClusterRolesDeleteHandler,
  getKubernetesIdClusterrolebindingsHandler,
  getKubernetesIdClusterrolesHandler,
  getKubernetesIdConfigmapsHandler,
  getKubernetesIdConfigmapsCountHandler,
  getKubernetesIdCronJobsHandler,
  postKubernetesIdCronJobsDeleteHandler,
  getKubernetesIdDashboardHandler,
  getKubernetesIdDeploymentsHandler,
  getKubernetesIdDescribeHandler,
  getKubernetesIdEventsHandler,
  getKubernetesIdIngressclassesHandler,
  getKubernetesIdIngresscontrollersHandler,
  putKubernetesIdIngresscontrollersHandler,
  getKubernetesIdIngressesHandler,
  getKubernetesIdIngressesCountHandler,
  postKubernetesIdIngressesDeleteHandler,
  getKubernetesIdJobsHandler,
  postKubernetesIdJobsDeleteHandler,
  postKubernetesIdManifestsDryRunHandler,
  getKubernetesIdMaxResourceLimitsHandler,
  getKubernetesIdMetricsApplicationsResourcesHandler,
  getKubernetesIdMetricsNodesHandler,
  getKubernetesIdMetricsNodesNameHandler,
  getKubernetesIdMetricsPodsNamespaceNameHandler,
  getKubernetesIdMetricsPodsNamespaceNamespaceHandler,
  getKubernetesIdNamespacesHandler,
  putKubernetesIdNamespacesHandler,
  postKubernetesIdNamespacesHandler,
  deleteKubernetesIdNamespacesHandler,
  getKubernetesIdNamespacesNamespaceHandler,
  putKubernetesIdNamespacesNamespaceHandler,
  postKubernetesIdNamespacesNamespaceConfigmapsHandler,
  getKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler,
  putKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler,
  deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler,
  getKubernetesIdNamespacesNamespaceDeploymentsHandler,
  postKubernetesIdNamespacesNamespaceDeploymentsHandler,
  getKubernetesIdNamespacesNamespaceDeploymentsNameHandler,
  putKubernetesIdNamespacesNamespaceDeploymentsNameHandler,
  deleteKubernetesIdNamespacesNamespaceDeploymentsNameHandler,
  patchKubernetesIdNamespacesNamespaceDeploymentsNameHandler,
  postKubernetesIdNamespacesNamespaceDeploymentsNameRollbackHandler,
  putKubernetesIdNamespacesNamespaceDeploymentsNameScaleHandler,
  getKubernetesIdNamespacesNamespaceEventsHandler,
  getKubernetesIdNamespacesNamespaceIngresscontrollersHandler,
  putKubernetesIdNamespacesNamespaceIngresscontrollersHandler,
  getKubernetesIdNamespacesNamespaceIngressesHandler,
  putKubernetesIdNamespacesNamespaceIngressesHandler,
  postKubernetesIdNamespacesNamespaceIngressesHandler,
  getKubernetesIdNamespacesNamespaceIngressesIngressHandler,
  getKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler,
  postKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler,
  getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameHandler,
  getKubernetesIdNamespacesNamespacePodsHandler,
  deleteKubernetesIdNamespacesNamespacePodsNameHandler,
  getKubernetesIdNamespacesNamespacePodsNameLogHandler,
  postKubernetesIdNamespacesNamespacePodsNameRestartHandler,
  getKubernetesIdNamespacesNamespaceReplicasetsHandler,
  getKubernetesIdNamespacesNamespaceResourceQuotasHandler,
  postKubernetesIdNamespacesNamespaceSecretsHandler,
  getKubernetesIdNamespacesNamespaceSecretsSecretHandler,
  putKubernetesIdNamespacesNamespaceSecretsSecretHandler,
  deleteKubernetesIdNamespacesNamespaceSecretsSecretHandler,
  getKubernetesIdNamespacesNamespaceServiceAccountsNameHandler,
  putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsHandler,
  getKubernetesIdNamespacesNamespaceServicesHandler,
  putKubernetesIdNamespacesNamespaceServicesHandler,
  postKubernetesIdNamespacesNamespaceServicesHandler,
  putKubernetesIdNamespacesNamespaceSystemHandler,
  getKubernetesIdNamespacesNamespaceVolumesHandler,
  getKubernetesIdNamespacesCountHandler,
  getKubernetesIdNodesHandler,
  postKubernetesIdNodesNameDrainHandler,
  getKubernetesIdNodesLimitsHandler,
  getKubernetesIdPersistentVolumeClaimsHandler,
  postKubernetesIdPersistentVolumeClaimsDeleteHandler,
  putKubernetesIdPersistentVolumeClaimsResizeHandler,
  getKubernetesIdPersistentVolumesHandler,
  getKubernetesIdPersistentVolumesNameHandler,
  postKubernetesIdPersistentVolumesDeleteHandler,
  putKubernetesIdPersistentVolumesReclaimPolicyHandler,
  getKubernetesIdPodsHandler,
  getKubernetesIdRbacEnabledHandler,
  postKubernetesIdRoleBindingsDeleteHandler,
  getKubernetesIdRolebindingsHandler,
  getKubernetesIdRolesHandler,
  postKubernetesIdRolesDeleteHandler,
  getKubernetesIdSecretsHandler,
  getKubernetesIdSecretsCountHandler,
  postKubernetesIdServiceAccountsDeleteHandler,
  getKubernetesIdServiceaccountsHandler,
  getKubernetesIdServicesHandler,
  getKubernetesIdServicesCountHandler,
  postKubernetesIdServicesDeleteHandler,
  getKubernetesIdStorageClassesHandler,
  getKubernetesIdStorageClassesNameHandler,
  putKubernetesIdStorageClassesNameDefaultHandler,
  postKubernetesIdStorageClassesDeleteHandler,
  getKubernetesIdVersionHandler,
  getKubernetesIdVolumesHandler,
  getKubernetesIdVolumesNamespaceVolumeHandler,
  getKubernetesIdVolumesCountHandler,
  getKubernetesConfigHandler,
} from '../routes'

export const kubernetesHandler = new Hono()
  .get(
    '/kubernetes/:id/applications',
    getKubernetesIdApplicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/applications/count',
    getKubernetesIdApplicationsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/cluster_role_bindings/delete',
    postKubernetesIdClusterRoleBindingsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/cluster_roles/delete',
    postKubernetesIdClusterRolesDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/clusterrolebindings',
    getKubernetesIdClusterrolebindingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/clusterroles',
    getKubernetesIdClusterrolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/configmaps',
    getKubernetesIdConfigmapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/configmaps/count',
    getKubernetesIdConfigmapsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/cron_jobs',
    getKubernetesIdCronJobsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/cron_jobs/delete',
    postKubernetesIdCronJobsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/dashboard',
    getKubernetesIdDashboardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/deployments',
    getKubernetesIdDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/describe',
    getKubernetesIdDescribeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/events',
    getKubernetesIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/ingressclasses',
    getKubernetesIdIngressclassesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/ingresscontrollers',
    getKubernetesIdIngresscontrollersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/ingresscontrollers',
    putKubernetesIdIngresscontrollersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/ingresses',
    getKubernetesIdIngressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/ingresses/count',
    getKubernetesIdIngressesCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/ingresses/delete',
    postKubernetesIdIngressesDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/jobs',
    getKubernetesIdJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/jobs/delete',
    postKubernetesIdJobsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/manifests/dry_run',
    postKubernetesIdManifestsDryRunHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/max_resource_limits',
    getKubernetesIdMaxResourceLimitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/metrics/applications_resources',
    getKubernetesIdMetricsApplicationsResourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/metrics/nodes',
    getKubernetesIdMetricsNodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/metrics/nodes/:name',
    getKubernetesIdMetricsNodesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/metrics/pods/:namespace/:name',
    getKubernetesIdMetricsPodsNamespaceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/metrics/pods/namespace/:namespace',
    getKubernetesIdMetricsPodsNamespaceNamespaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces',
    getKubernetesIdNamespacesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces',
    putKubernetesIdNamespacesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces',
    postKubernetesIdNamespacesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kubernetes/:id/namespaces',
    deleteKubernetesIdNamespacesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace',
    getKubernetesIdNamespacesNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace',
    putKubernetesIdNamespacesNamespaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/configmaps',
    postKubernetesIdNamespacesNamespaceConfigmapsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/configmaps/:configmap',
    getKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/configmaps/:configmap',
    putKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/configmaps/:configmap',
    deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/deployments',
    getKubernetesIdNamespacesNamespaceDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/deployments',
    postKubernetesIdNamespacesNamespaceDeploymentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    getKubernetesIdNamespacesNamespaceDeploymentsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    putKubernetesIdNamespacesNamespaceDeploymentsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    deleteKubernetesIdNamespacesNamespaceDeploymentsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    patchKubernetesIdNamespacesNamespaceDeploymentsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name/rollback',
    postKubernetesIdNamespacesNamespaceDeploymentsNameRollbackHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name/scale',
    putKubernetesIdNamespacesNamespaceDeploymentsNameScaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/events',
    getKubernetesIdNamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/ingresscontrollers',
    getKubernetesIdNamespacesNamespaceIngresscontrollersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/ingresscontrollers',
    putKubernetesIdNamespacesNamespaceIngresscontrollersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/ingresses',
    getKubernetesIdNamespacesNamespaceIngressesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/ingresses',
    putKubernetesIdNamespacesNamespaceIngressesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/ingresses',
    postKubernetesIdNamespacesNamespaceIngressesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/ingresses/:ingress',
    getKubernetesIdNamespacesNamespaceIngressesIngressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/persistent_volume_claims',
    getKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/persistent_volume_claims',
    postKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/persistent_volume_claims/:name',
    getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/pods',
    getKubernetesIdNamespacesNamespacePodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/pods/:name',
    deleteKubernetesIdNamespacesNamespacePodsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/pods/:name/log',
    getKubernetesIdNamespacesNamespacePodsNameLogHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/pods/:name/restart',
    postKubernetesIdNamespacesNamespacePodsNameRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/replicasets',
    getKubernetesIdNamespacesNamespaceReplicasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/resource_quotas',
    getKubernetesIdNamespacesNamespaceResourceQuotasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/secrets',
    postKubernetesIdNamespacesNamespaceSecretsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/secrets/:secret',
    getKubernetesIdNamespacesNamespaceSecretsSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/secrets/:secret',
    putKubernetesIdNamespacesNamespaceSecretsSecretHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/secrets/:secret',
    deleteKubernetesIdNamespacesNamespaceSecretsSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/service_accounts/:name',
    getKubernetesIdNamespacesNamespaceServiceAccountsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/service_accounts/:name/image_pull_secrets',
    putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/services',
    getKubernetesIdNamespacesNamespaceServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/services',
    putKubernetesIdNamespacesNamespaceServicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/services',
    postKubernetesIdNamespacesNamespaceServicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/system',
    putKubernetesIdNamespacesNamespaceSystemHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/volumes',
    getKubernetesIdNamespacesNamespaceVolumesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/namespaces/count',
    getKubernetesIdNamespacesCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/nodes',
    getKubernetesIdNodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/nodes/:name/drain',
    postKubernetesIdNodesNameDrainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/nodes_limits',
    getKubernetesIdNodesLimitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/persistent_volume_claims',
    getKubernetesIdPersistentVolumeClaimsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/persistent_volume_claims/delete',
    postKubernetesIdPersistentVolumeClaimsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/persistent_volume_claims/resize',
    putKubernetesIdPersistentVolumeClaimsResizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/persistent_volumes',
    getKubernetesIdPersistentVolumesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/persistent_volumes/:name',
    getKubernetesIdPersistentVolumesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/persistent_volumes/delete',
    postKubernetesIdPersistentVolumesDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/persistent_volumes/reclaim_policy',
    putKubernetesIdPersistentVolumesReclaimPolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/pods',
    getKubernetesIdPodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/rbac_enabled',
    getKubernetesIdRbacEnabledHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/role_bindings/delete',
    postKubernetesIdRoleBindingsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/rolebindings',
    getKubernetesIdRolebindingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/roles',
    getKubernetesIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/roles/delete',
    postKubernetesIdRolesDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/secrets',
    getKubernetesIdSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/secrets/count',
    getKubernetesIdSecretsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/service_accounts/delete',
    postKubernetesIdServiceAccountsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/serviceaccounts',
    getKubernetesIdServiceaccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/services',
    getKubernetesIdServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/services/count',
    getKubernetesIdServicesCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/services/delete',
    postKubernetesIdServicesDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/storage_classes',
    getKubernetesIdStorageClassesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/storage_classes/:name',
    getKubernetesIdStorageClassesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kubernetes/:id/storage_classes/:name/default',
    putKubernetesIdStorageClassesNameDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kubernetes/:id/storage_classes/delete',
    postKubernetesIdStorageClassesDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/version',
    getKubernetesIdVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/volumes',
    getKubernetesIdVolumesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/volumes/:namespace/:volume',
    getKubernetesIdVolumesNamespaceVolumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/:id/volumes/count',
    getKubernetesIdVolumesCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kubernetes/config',
    getKubernetesConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
