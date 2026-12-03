import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAiKey() {
  return ['ai'] as const
}

export function getAntiAffinityGroupKey() {
  return ['anti-affinity-group'] as const
}

export function getApiKeyKey() {
  return ['api-key'] as const
}

export function getBlockStorageKey() {
  return ['block-storage'] as const
}

export function getBlockStorageSnapshotKey() {
  return ['block-storage-snapshot'] as const
}

export function getConsoleKey() {
  return ['console'] as const
}

export function getDbaasCaCertificateKey() {
  return ['dbaas-ca-certificate'] as const
}

export function getDbaasClickhouseKey() {
  return ['dbaas-clickhouse'] as const
}

export function getDbaasExternalEndpointKey() {
  return ['dbaas-external-endpoint'] as const
}

export function getDbaasExternalEndpointDatadogKey() {
  return ['dbaas-external-endpoint-datadog'] as const
}

export function getDbaasExternalEndpointElasticsearchKey() {
  return ['dbaas-external-endpoint-elasticsearch'] as const
}

export function getDbaasExternalEndpointOpensearchKey() {
  return ['dbaas-external-endpoint-opensearch'] as const
}

export function getDbaasExternalEndpointPrometheusKey() {
  return ['dbaas-external-endpoint-prometheus'] as const
}

export function getDbaasExternalEndpointRsyslogKey() {
  return ['dbaas-external-endpoint-rsyslog'] as const
}

export function getDbaasExternalEndpointTypesKey() {
  return ['dbaas-external-endpoint-types'] as const
}

export function getDbaasExternalEndpointsKey() {
  return ['dbaas-external-endpoints'] as const
}

export function getDbaasExternalIntegrationKey() {
  return ['dbaas-external-integration'] as const
}

export function getDbaasExternalIntegrationSettingsDatadogKey() {
  return ['dbaas-external-integration-settings-datadog'] as const
}

export function getDbaasExternalIntegrationsKey() {
  return ['dbaas-external-integrations'] as const
}

export function getDbaasGrafanaKey() {
  return ['dbaas-grafana'] as const
}

export function getDbaasIntegrationKey() {
  return ['dbaas-integration'] as const
}

export function getDbaasIntegrationSettingsKey() {
  return ['dbaas-integration-settings'] as const
}

export function getDbaasIntegrationTypesKey() {
  return ['dbaas-integration-types'] as const
}

export function getDbaasKafkaKey() {
  return ['dbaas-kafka'] as const
}

export function getDbaasMigrationStatusKey() {
  return ['dbaas-migration-status'] as const
}

export function getDbaasMysqlKey() {
  return ['dbaas-mysql'] as const
}

export function getDbaasOpensearchKey() {
  return ['dbaas-opensearch'] as const
}

export function getDbaasPostgresKey() {
  return ['dbaas-postgres'] as const
}

export function getDbaasServiceKey() {
  return ['dbaas-service'] as const
}

export function getDbaasServiceLogsKey() {
  return ['dbaas-service-logs'] as const
}

export function getDbaasServiceMetricsKey() {
  return ['dbaas-service-metrics'] as const
}

export function getDbaasServiceTypeKey() {
  return ['dbaas-service-type'] as const
}

export function getDbaasSettingsClickhouseKey() {
  return ['dbaas-settings-clickhouse'] as const
}

export function getDbaasSettingsGrafanaKey() {
  return ['dbaas-settings-grafana'] as const
}

export function getDbaasSettingsKafkaKey() {
  return ['dbaas-settings-kafka'] as const
}

export function getDbaasSettingsMysqlKey() {
  return ['dbaas-settings-mysql'] as const
}

export function getDbaasSettingsOpensearchKey() {
  return ['dbaas-settings-opensearch'] as const
}

export function getDbaasSettingsPgKey() {
  return ['dbaas-settings-pg'] as const
}

export function getDbaasSettingsThanosKey() {
  return ['dbaas-settings-thanos'] as const
}

export function getDbaasSettingsValkeyKey() {
  return ['dbaas-settings-valkey'] as const
}

export function getDbaasTaskKey() {
  return ['dbaas-task'] as const
}

export function getDbaasTaskMigrationCheckKey() {
  return ['dbaas-task-migration-check'] as const
}

export function getDbaasThanosKey() {
  return ['dbaas-thanos'] as const
}

export function getDbaasValkeyKey() {
  return ['dbaas-valkey'] as const
}

export function getDeployTargetKey() {
  return ['deploy-target'] as const
}

export function getDnsDomainKey() {
  return ['dns-domain'] as const
}

export function getElasticIpKey() {
  return ['elastic-ip'] as const
}

export function getEnvImpactKey() {
  return ['env-impact'] as const
}

export function getEnvironmentalImpactKey() {
  return ['environmental-impact'] as const
}

export function getEventKey() {
  return ['event'] as const
}

export function getIamOrganizationPolicyKey() {
  return ['iam-organization-policy'] as const
}

export function getIamOrganizationPolicyResetKey() {
  return ['iam-organization-policy:reset'] as const
}

export function getIamRoleKey() {
  return ['iam-role'] as const
}

export function getInstanceKey() {
  return ['instance'] as const
}

export function getInstancePoolKey() {
  return ['instance-pool'] as const
}

export function getInstanceTypeKey() {
  return ['instance-type'] as const
}

export function getKmsKeyKey() {
  return ['kms-key'] as const
}

export function getLiveBalanceKey() {
  return ['live-balance'] as const
}

export function getLoadBalancerKey() {
  return ['load-balancer'] as const
}

export function getOperationKey() {
  return ['operation'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getPrivateNetworkKey() {
  return ['private-network'] as const
}

export function getQuotaKey() {
  return ['quota'] as const
}

export function getReverseDnsKey() {
  return ['reverse-dns'] as const
}

export function getSecurityGroupKey() {
  return ['security-group'] as const
}

export function getSksClusterKey() {
  return ['sks-cluster'] as const
}

export function getSksClusterDeprecatedResourcesKey() {
  return ['sks-cluster-deprecated-resources'] as const
}

export function getSksClusterKubeconfigKey() {
  return ['sks-cluster-kubeconfig'] as const
}

export function getSksClusterVersionKey() {
  return ['sks-cluster-version'] as const
}

export function getSksTemplateKey() {
  return ['sks-template'] as const
}

export function getSnapshotKey() {
  return ['snapshot'] as const
}

export function getSosKey() {
  return ['sos'] as const
}

export function getSosBucketsUsageKey() {
  return ['sos-buckets-usage'] as const
}

export function getSshKeyKey() {
  return ['ssh-key'] as const
}

export function getTemplateKey() {
  return ['template'] as const
}

export function getUsageReportKey() {
  return ['usage-report'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVpcKey() {
  return ['vpc'] as const
}

export function getZoneKey() {
  return ['zone'] as const
}

export function getLoadBalancerIdServiceServiceIdQueryKey(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
) {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}', params, params2] as const
}

export function getLoadBalancerIdServiceServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoadBalancerIdServiceServiceIdQueryKey>
  >({
    queryKey: getLoadBalancerIdServiceServiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['load-balancer'](params)
        .service(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLoadBalancerIdServiceServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLoadBalancerIdServiceServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLoadBalancerIdServiceServiceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutLoadBalancerIdServiceServiceIdMutationKey() {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}', 'PUT'] as const
}

export function getPutLoadBalancerIdServiceServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoadBalancerIdServiceServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'](params)
        .service(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLoadBalancerIdServiceServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLoadBalancerIdServiceServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLoadBalancerIdServiceServiceIdMutationKey() {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}', 'DELETE'] as const
}

export function getDeleteLoadBalancerIdServiceServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoadBalancerIdServiceServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'](params)
        .service(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLoadBalancerIdServiceServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLoadBalancerIdServiceServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalEndpointOpensearchEndpointIdQueryKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
) {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    params,
  ] as const
}

export function getDbaasExternalEndpointOpensearchEndpointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalEndpointOpensearchEndpointIdQueryKey>
  >({
    queryKey: getDbaasExternalEndpointOpensearchEndpointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-endpoint-opensearch'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalEndpointOpensearchEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalEndpointOpensearchEndpointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalEndpointOpensearchEndpointIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasExternalEndpointOpensearchEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    'PUT',
  ] as const
}

export function getPutDbaasExternalEndpointOpensearchEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasExternalEndpointOpensearchEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-opensearch'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasExternalEndpointOpensearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasExternalEndpointOpensearchEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasExternalEndpointOpensearchEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasExternalEndpointOpensearchEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasExternalEndpointOpensearchEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-opensearch'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasExternalEndpointOpensearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasExternalEndpointOpensearchEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasOpensearchNameAclConfigQueryKey(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
) {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}/acl-config', params] as const
}

export function getDbaasOpensearchNameAclConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasOpensearchNameAclConfigQueryKey>
  >({
    queryKey: getDbaasOpensearchNameAclConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-opensearch'](params)['acl-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasOpensearchNameAclConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasOpensearchNameAclConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasOpensearchNameAclConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasOpensearchNameAclConfigMutationKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}/acl-config', 'PUT'] as const
}

export function getPutDbaasOpensearchNameAclConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasOpensearchNameAclConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params)['acl-config'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasOpensearchNameAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasOpensearchNameAclConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasValkeyNameMigrationStopMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}/migration/stop', 'POST'] as const
}

export function getPostDbaasValkeyNameMigrationStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasValkeyNameMigrationStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params).migration.stop.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasValkeyNameMigrationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasValkeyNameMigrationStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReverseDnsElasticIpIdQueryKey(
  params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
) {
  return ['reverse-dns', '/reverse-dns/elastic-ip/{id}', params] as const
}

export function getReverseDnsElasticIpIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReverseDnsElasticIpIdQueryKey>
  >({
    queryKey: getReverseDnsElasticIpIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reverse-dns']
        ['elastic-ip'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReverseDnsElasticIpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReverseDnsElasticIpIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReverseDnsElasticIpIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostReverseDnsElasticIpIdMutationKey() {
  return ['reverse-dns', '/reverse-dns/elastic-ip/{id}', 'POST'] as const
}

export function getPostReverseDnsElasticIpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReverseDnsElasticIpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reverse-dns']['elastic-ip'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReverseDnsElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReverseDnsElasticIpIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteReverseDnsElasticIpIdMutationKey() {
  return ['reverse-dns', '/reverse-dns/elastic-ip/{id}', 'DELETE'] as const
}

export function getDeleteReverseDnsElasticIpIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReverseDnsElasticIpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reverse-dns']
        ['elastic-ip'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteReverseDnsElasticIpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteReverseDnsElasticIpIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAntiAffinityGroupQueryKey() {
  return ['anti-affinity-group', '/anti-affinity-group'] as const
}

export function getAntiAffinityGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['anti-affinity-group']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAntiAffinityGroupQueryKey>
  >({
    queryKey: getAntiAffinityGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['anti-affinity-group'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAntiAffinityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAntiAffinityGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['anti-affinity-group']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAntiAffinityGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAntiAffinityGroupMutationKey() {
  return ['anti-affinity-group', '/anti-affinity-group', 'POST'] as const
}

export function getPostAntiAffinityGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['anti-affinity-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['anti-affinity-group']['post']>[0]
      options?: Parameters<(typeof client)['anti-affinity-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAntiAffinityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['anti-affinity-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAntiAffinityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['anti-affinity-group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['anti-affinity-group']['post']>[0]
            options?: Parameters<(typeof client)['anti-affinity-group']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAntiAffinityGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsageReportQueryKey(
  options?: Parameters<(typeof client)['usage-report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usage-report', '/usage-report', keyArgs] as const
}

export function getUsageReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usage-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['usage-report']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['usage-report']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['usage-report']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsageReportQueryKey>
  >({
    queryKey: getUsageReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['usage-report'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsageReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usage-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['usage-report']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['usage-report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsageReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['usage-report']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsageReportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventQueryKey(options?: Parameters<typeof client.event.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event', '/event', keyArgs] as const
}

export function getEventQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(options?: Parameters<typeof client.event.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventQueryKey>
  >({
    queryKey: getEventQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEvent<
  TData = Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.event.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSecurityGroupIdRulesRuleIdMutationKey() {
  return ['security-group', '/security-group/{id}/rules/{rule-id}', 'DELETE'] as const
}

export function getDeleteSecurityGroupIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-group']>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecurityGroupIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-group'](params)
        .rules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSecurityGroupIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['security-group']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['security-group']>['rules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSecurityGroupIdRulesRuleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasGrafanaNameMaintenanceStartMutationKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasGrafanaNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-grafana']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasGrafanaNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-grafana'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasGrafanaNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasGrafanaNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdDisableKeyRotationMutationKey() {
  return ['kms-key', '/kms-key/{id}/disable-key-rotation', 'POST'] as const
}

export function getPostKmsKeyIdDisableKeyRotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdDisableKeyRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params)['disable-key-rotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdDisableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdDisableKeyRotationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasPostgresServiceUpgradeCheckMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service}/upgrade-check', 'POST'] as const
}

export function getPostDbaasPostgresServiceUpgradeCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasPostgresServiceUpgradeCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)['upgrade-check'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasPostgresServiceUpgradeCheck<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasPostgresServiceUpgradeCheckMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasMysqlServiceNameUserUsernamePasswordResetMutationKey() {
  return [
    'dbaas-mysql',
    '/dbaas-mysql/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function getPutDbaasMysqlServiceNameUserUsernamePasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasMysqlServiceNameUserUsernamePasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params)
        .user(params2)
        .password.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasMysqlServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-mysql']>['user']
                >['password']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-mysql']>['user']
              >['password']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-mysql']>['user']
              >['password']['reset']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasMysqlServiceNameUserUsernamePasswordResetMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiHelpInferenceEngineParametersQueryKey(
  options?: Parameters<(typeof client.ai.help)['inference-engine-parameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/help/inference-engine-parameters', keyArgs] as const
}

export function getAiHelpInferenceEngineParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.ai.help)['inference-engine-parameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiHelpInferenceEngineParametersQueryKey>
  >({
    queryKey: getAiHelpInferenceEngineParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai.help['inference-engine-parameters'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiHelpInferenceEngineParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiHelpInferenceEngineParametersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ai.help)['inference-engine-parameters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAiHelpInferenceEngineParametersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLoadBalancerQueryKey() {
  return ['load-balancer', '/load-balancer'] as const
}

export function getLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['load-balancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['load-balancer']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['load-balancer']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['load-balancer']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoadBalancerQueryKey>
  >({
    queryKey: getLoadBalancerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['load-balancer'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['load-balancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['load-balancer']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['load-balancer']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLoadBalancerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['load-balancer']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLoadBalancerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLoadBalancerMutationKey() {
  return ['load-balancer', '/load-balancer', 'POST'] as const
}

export function getPostLoadBalancerMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['load-balancer']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['load-balancer']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['load-balancer']['post']>[0]
      options?: Parameters<(typeof client)['load-balancer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLoadBalancer<
  TError = Exclude<Awaited<ReturnType<(typeof client)['load-balancer']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['load-balancer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['load-balancer']['post']>[0]
            options?: Parameters<(typeof client)['load-balancer']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLoadBalancerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSecurityGroupQueryKey(
  options?: Parameters<(typeof client)['security-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['security-group', '/security-group', keyArgs] as const
}

export function getSecurityGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['security-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-group']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['security-group']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['security-group']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityGroupQueryKey>
  >({
    queryKey: getSecurityGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-group'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['security-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-group']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['security-group']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSecurityGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['security-group']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecurityGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSecurityGroupMutationKey() {
  return ['security-group', '/security-group', 'POST'] as const
}

export function getPostSecurityGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['security-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['security-group']['post']>[0]
      options?: Parameters<(typeof client)['security-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSecurityGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['security-group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['security-group']['post']>[0]
            options?: Parameters<(typeof client)['security-group']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSecurityGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasPostgresServiceNameConnectionPoolMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/connection-pool', 'POST'] as const
}

export function getPostDbaasPostgresServiceNameConnectionPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasPostgresServiceNameConnectionPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)['connection-pool'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasPostgresServiceNameConnectionPool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasPostgresServiceNameConnectionPoolMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasMysqlNameQueryKey(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', params] as const
}

export function getDbaasMysqlNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasMysqlNameQueryKey>
  >({
    queryKey: getDbaasMysqlNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-mysql'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasMysqlName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasMysqlNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasMysqlNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasMysqlNameMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', 'PUT'] as const
}

export function getPutDbaasMysqlNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasMysqlNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasMysqlNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasMysqlNameMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', 'POST'] as const
}

export function getPostDbaasMysqlNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasMysqlNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasMysqlNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasMysqlNameMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', 'DELETE'] as const
}

export function getDeleteDbaasMysqlNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasMysqlNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasMysqlNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIamRoleIdAssumeMutationKey() {
  return ['iam-role', '/iam-role/{id}/assume', 'POST'] as const
}

export function getPostIamRoleIdAssumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['assume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['iam-role']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['assume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIamRoleIdAssumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['iam-role'](params).assume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIamRoleIdAssume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['assume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['iam-role']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['assume']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIamRoleIdAssumeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutVpcVpcIdSubnetSubnetIdAttachMutationKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/attach', 'PUT'] as const
}

export function getPutVpcVpcIdSubnetSubnetIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVpcVpcIdSubnetSubnetIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).subnet(params2).attach.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVpcVpcIdSubnetSubnetIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutVpcVpcIdSubnetSubnetIdAttachMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKmsKeyIdQueryKey(params: Parameters<(typeof client)['kms-key']>[0]) {
  return ['kms-key', '/kms-key/{id}', params] as const
}

export function getKmsKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: Parameters<ReturnType<(typeof client)['kms-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKmsKeyIdQueryKey>
  >({
    queryKey: getKmsKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['kms-key'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKmsKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKmsKeyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['kms-key']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKmsKeyIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasThanosNameMaintenanceStartMutationKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasThanosNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-thanos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasThanosNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-thanos'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasThanosNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasThanosNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalEndpointElasticsearchEndpointIdQueryKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
) {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    params,
  ] as const
}

export function getDbaasExternalEndpointElasticsearchEndpointIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalEndpointElasticsearchEndpointIdQueryKey>
  >({
    queryKey: getDbaasExternalEndpointElasticsearchEndpointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-endpoint-elasticsearch'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalEndpointElasticsearchEndpointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalEndpointElasticsearchEndpointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalEndpointElasticsearchEndpointIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasExternalEndpointElasticsearchEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    'PUT',
  ] as const
}

export function getPutDbaasExternalEndpointElasticsearchEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasExternalEndpointElasticsearchEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-elasticsearch'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasExternalEndpointElasticsearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasExternalEndpointElasticsearchEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasExternalEndpointElasticsearchEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasExternalEndpointElasticsearchEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasExternalEndpointElasticsearchEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-elasticsearch'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasExternalEndpointElasticsearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasExternalEndpointElasticsearchEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiModelQueryKey() {
  return ['ai', '/ai/model'] as const
}

export function getAiModelQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.model.get>>['error'], null>,
>(options?: Parameters<typeof client.ai.model.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiModelQueryKey>
  >({
    queryKey: getAiModelQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai.model.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiModel<
  TData = Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.model.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAiModelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.model.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiModelQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAiModelMutationKey() {
  return ['ai', '/ai/model', 'POST'] as const
}

export function getPostAiModelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.model.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai.model.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai.model.post>[0]
      options?: Parameters<typeof client.ai.model.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.model.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiModel<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.model.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ai.model.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ai.model.post>[0]
            options?: Parameters<typeof client.ai.model.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiModelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasMysqlServiceNameUserMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/user', 'POST'] as const
}

export function getPostDbaasMysqlServiceNameUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasMysqlServiceNameUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasMysqlServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasMysqlServiceNameUserMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasServiceTypeQueryKey() {
  return ['dbaas-service-type', '/dbaas-service-type'] as const
}

export function getDbaasServiceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-service-type']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasServiceTypeQueryKey>
  >({
    queryKey: getDbaasServiceTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-service-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasServiceType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasServiceTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-service-type']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasServiceTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAiDeploymentIdScaleMutationKey() {
  return ['ai', '/ai/deployment/{id}/scale', 'POST'] as const
}

export function getPostAiDeploymentIdScaleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['scale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.deployment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['scale']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiDeploymentIdScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.deployment(params).scale.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiDeploymentIdScale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['scale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.deployment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['scale']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiDeploymentIdScaleMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstanceTypeIdQueryKey(params: Parameters<(typeof client)['instance-type']>[0]) {
  return ['instance-type', '/instance-type/{id}', params] as const
}

export function getInstanceTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-type']>[0],
  options?: Parameters<ReturnType<(typeof client)['instance-type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceTypeIdQueryKey>
  >({
    queryKey: getInstanceTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['instance-type'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstanceTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['instance-type']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstanceTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['instance-type']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstanceTypeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDbaasClickhouseNameQueryKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', params] as const
}

export function getDbaasClickhouseNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasClickhouseNameQueryKey>
  >({
    queryKey: getDbaasClickhouseNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasClickhouseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasClickhouseNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasClickhouseNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasClickhouseNameMutationKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', 'PUT'] as const
}

export function getPutDbaasClickhouseNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-clickhouse']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasClickhouseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasClickhouseNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasClickhouseNameMutationKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', 'POST'] as const
}

export function getPostDbaasClickhouseNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-clickhouse']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasClickhouseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasClickhouseNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasClickhouseNameMutationKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', 'DELETE'] as const
}

export function getDeleteDbaasClickhouseNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-clickhouse']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasClickhouseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasClickhouseNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSksTemplateKubeVersionVariantQueryKey(
  params: Parameters<(typeof client)['sks-template']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-template']>>[0],
) {
  return ['sks-template', '/sks-template/{kube-version}/{variant}', params, params2] as const
}

export function getSksTemplateKubeVersionVariantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-template']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-template']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSksTemplateKubeVersionVariantQueryKey>
  >({
    queryKey: getSksTemplateKubeVersionVariantQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-template'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSksTemplateKubeVersionVariant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sks-template']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sks-template']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksTemplateKubeVersionVariantQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSksTemplateKubeVersionVariantQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDbaasServiceQueryKey() {
  return ['dbaas-service', '/dbaas-service'] as const
}

export function getDbaasServiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['dbaas-service']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasServiceQueryKey>
  >({
    queryKey: getDbaasServiceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-service'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasService<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasServiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-service']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasServiceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getElasticIpQueryKey() {
  return ['elastic-ip', '/elastic-ip'] as const
}

export function getElasticIpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['elastic-ip']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getElasticIpQueryKey>
  >({
    queryKey: getElasticIpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['elastic-ip'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createElasticIp<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getElasticIpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['elastic-ip']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getElasticIpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostElasticIpMutationKey() {
  return ['elastic-ip', '/elastic-ip', 'POST'] as const
}

export function getPostElasticIpMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['elastic-ip']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['elastic-ip']['post']>[0]
      options?: Parameters<(typeof client)['elastic-ip']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostElasticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['elastic-ip'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostElasticIp<
  TError = Exclude<Awaited<ReturnType<(typeof client)['elastic-ip']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['elastic-ip']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['elastic-ip']['post']>[0]
            options?: Parameters<(typeof client)['elastic-ip']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostElasticIpMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getZoneQueryKey() {
  return ['zone', '/zone'] as const
}

export function getZoneQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zone.get>>['error'], null>,
>(options?: Parameters<typeof client.zone.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getZoneQueryKey>
  >({
    queryKey: getZoneQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.zone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createZone<
  TData = Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zone.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getZoneQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.zone.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getZoneQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInstancePoolQueryKey() {
  return ['instance-pool', '/instance-pool'] as const
}

export function getInstancePoolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['instance-pool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-pool']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['instance-pool']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['instance-pool']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstancePoolQueryKey>
  >({
    queryKey: getInstancePoolQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['instance-pool'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstancePool<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['instance-pool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-pool']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['instance-pool']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancePoolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['instance-pool']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancePoolQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostInstancePoolMutationKey() {
  return ['instance-pool', '/instance-pool', 'POST'] as const
}

export function getPostInstancePoolMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['instance-pool']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['instance-pool']['post']>[0]
      options?: Parameters<(typeof client)['instance-pool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['instance-pool'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancePool<
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['instance-pool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['instance-pool']['post']>[0]
            options?: Parameters<(typeof client)['instance-pool']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancePoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasExternalEndpointRsyslogNameMutationKey() {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{name}',
    'POST',
  ] as const
}

export function getPostDbaasExternalEndpointRsyslogNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasExternalEndpointRsyslogNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-rsyslog'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasExternalEndpointRsyslogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasExternalEndpointRsyslogNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSksClusterKubeconfigIdMutationKey() {
  return ['sks-cluster-kubeconfig', '/sks-cluster-kubeconfig/{id}', 'POST'] as const
}

export function getPostSksClusterKubeconfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster-kubeconfig']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSksClusterKubeconfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster-kubeconfig'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSksClusterKubeconfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster-kubeconfig']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSksClusterKubeconfigIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDnsDomainDomainIdRecordQueryKey(
  params: Parameters<(typeof client)['dns-domain']>[0],
) {
  return ['dns-domain', '/dns-domain/{domain-id}/record', params] as const
}

export function getDnsDomainDomainIdRecordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsDomainDomainIdRecordQueryKey>
  >({
    queryKey: getDnsDomainDomainIdRecordQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dns-domain'](params).record.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDnsDomainDomainIdRecord<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDnsDomainDomainIdRecordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDnsDomainDomainIdRecordQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDnsDomainDomainIdRecordMutationKey() {
  return ['dns-domain', '/dns-domain/{domain-id}/record', 'POST'] as const
}

export function getPostDnsDomainDomainIdRecordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dns-domain']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsDomainDomainIdRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dns-domain'](params).record.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDnsDomainDomainIdRecord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDnsDomainDomainIdRecordMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasCaCertificateQueryKey() {
  return ['dbaas-ca-certificate', '/dbaas-ca-certificate'] as const
}

export function getDbaasCaCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-ca-certificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasCaCertificateQueryKey>
  >({
    queryKey: getDbaasCaCertificateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-ca-certificate'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasCaCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasCaCertificateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-ca-certificate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasCaCertificateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDbaasSettingsGrafanaQueryKey() {
  return ['dbaas-settings-grafana', '/dbaas-settings-grafana'] as const
}

export function getDbaasSettingsGrafanaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-settings-grafana']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsGrafanaQueryKey>
  >({
    queryKey: getDbaasSettingsGrafanaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-grafana'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsGrafana<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsGrafanaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-grafana']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsGrafanaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEnvironmentalImpactEstimateMutationKey() {
  return ['environmental-impact', '/environmental-impact/estimate', 'POST'] as const
}

export function getPostEnvironmentalImpactEstimateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environmental-impact']['estimate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['environmental-impact']['estimate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[0]
      options?: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentalImpactEstimateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['environmental-impact'].estimate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEnvironmentalImpactEstimate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environmental-impact']['estimate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['environmental-impact']['estimate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[0]
            options?: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvironmentalImpactEstimateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeployTargetQueryKey() {
  return ['deploy-target', '/deploy-target'] as const
}

export function getDeployTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['deploy-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['deploy-target']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['deploy-target']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['deploy-target']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeployTargetQueryKey>
  >({
    queryKey: getDeployTargetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['deploy-target'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeployTarget<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['deploy-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['deploy-target']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['deploy-target']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeployTargetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['deploy-target']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeployTargetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInstanceTypeQueryKey() {
  return ['instance-type', '/instance-type'] as const
}

export function getInstanceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['instance-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-type']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['instance-type']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['instance-type']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceTypeQueryKey>
  >({
    queryKey: getInstanceTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['instance-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstanceType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['instance-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-type']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['instance-type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstanceTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['instance-type']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstanceTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAiDeploymentQueryKey(options?: Parameters<typeof client.ai.deployment.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/deployment', keyArgs] as const
}

export function getAiDeploymentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.deployment.get>>['error'], null>,
>(options?: Parameters<typeof client.ai.deployment.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiDeploymentQueryKey>
  >({
    queryKey: getAiDeploymentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai.deployment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiDeployment<
  TData = Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.deployment.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAiDeploymentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.deployment.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiDeploymentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAiDeploymentMutationKey() {
  return ['ai', '/ai/deployment', 'POST'] as const
}

export function getPostAiDeploymentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.deployment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai.deployment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai.deployment.post>[0]
      options?: Parameters<typeof client.ai.deployment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.deployment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiDeployment<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.deployment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ai.deployment.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ai.deployment.post>[0]
            options?: Parameters<typeof client.ai.deployment.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiDeploymentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveBalanceQueryKey() {
  return ['live-balance', '/live-balance'] as const
}

export function getLiveBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['live-balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-balance']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['live-balance']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['live-balance']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveBalanceQueryKey>
  >({
    queryKey: getLiveBalanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['live-balance'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveBalance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['live-balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-balance']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['live-balance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveBalanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['live-balance']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveBalanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDbaasPostgresServiceNameDatabaseDatabaseNameMutationKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/database/{database-name}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasPostgresServiceNameDatabaseDatabaseNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasPostgresServiceNameDatabaseDatabaseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)
        .database(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasPostgresServiceNameDatabaseDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasPostgresServiceNameDatabaseDatabaseNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasClickhouseServiceNameRoleQueryKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/role', params] as const
}

export function getDbaasClickhouseServiceNameRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasClickhouseServiceNameRoleQueryKey>
  >({
    queryKey: getDbaasClickhouseServiceNameRoleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).role.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasClickhouseServiceNameRole<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasClickhouseServiceNameRoleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasClickhouseServiceNameRoleQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKmsKeyIdEnableMutationKey() {
  return ['kms-key', '/kms-key/{id}/enable', 'POST'] as const
}

export function getPostKmsKeyIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdEnableMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasPostgresNameMigrationStopMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}/migration/stop', 'POST'] as const
}

export function getPostDbaasPostgresNameMigrationStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasPostgresNameMigrationStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params).migration.stop.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasPostgresNameMigrationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasPostgresNameMigrationStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasKafkaNameQueryKey(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', params] as const
}

export function getDbaasKafkaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasKafkaNameQueryKey>
  >({
    queryKey: getDbaasKafkaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-kafka'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasKafkaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasKafkaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasKafkaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasKafkaNameMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', 'PUT'] as const
}

export function getPutDbaasKafkaNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasKafkaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasKafkaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasKafkaNameMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', 'POST'] as const
}

export function getPostDbaasKafkaNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasKafkaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasKafkaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasKafkaNameMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', 'DELETE'] as const
}

export function getDeleteDbaasKafkaNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasKafkaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasKafkaNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasKafkaNameSchemaRegistryAclConfigMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/schema-registry/acl-config', 'POST'] as const
}

export function getPostDbaasKafkaNameSchemaRegistryAclConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasKafkaNameSchemaRegistryAclConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params)['schema-registry'][
        'acl-config'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasKafkaNameSchemaRegistryAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasKafkaNameSchemaRegistryAclConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVpcVpcIdRouteQueryKey(params: Parameters<typeof client.vpc>[0]) {
  return ['vpc', '/vpc/{vpc-id}/route', params] as const
}

export function getVpcVpcIdRouteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: Parameters<ReturnType<typeof client.vpc>['route']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVpcVpcIdRouteQueryKey>
  >({
    queryKey: getVpcVpcIdRouteQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vpc(params)
        .route.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVpcVpcIdRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vpc>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVpcVpcIdRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vpc>['route']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVpcVpcIdRouteQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSksClusterIdNodepoolSksNodepoolIdQueryKey(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
) {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool/{sks-nodepool-id}', params, params2] as const
}

export function getSksClusterIdNodepoolSksNodepoolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSksClusterIdNodepoolSksNodepoolIdQueryKey>
  >({
    queryKey: getSksClusterIdNodepoolSksNodepoolIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-cluster'](params)
        .nodepool(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSksClusterIdNodepoolSksNodepoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksClusterIdNodepoolSksNodepoolIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSksClusterIdNodepoolSksNodepoolIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSksClusterIdNodepoolSksNodepoolIdMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool/{sks-nodepool-id}', 'PUT'] as const
}

export function getPutSksClusterIdNodepoolSksNodepoolIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdNodepoolSksNodepoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)
        .nodepool(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdNodepoolSksNodepoolId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdNodepoolSksNodepoolIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSksClusterIdNodepoolSksNodepoolIdMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool/{sks-nodepool-id}', 'DELETE'] as const
}

export function getDeleteSksClusterIdNodepoolSksNodepoolIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSksClusterIdNodepoolSksNodepoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)
        .nodepool(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSksClusterIdNodepoolSksNodepoolId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSksClusterIdNodepoolSksNodepoolIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockStorageSnapshotIdQueryKey(
  params: Parameters<(typeof client)['block-storage-snapshot']>[0],
) {
  return ['block-storage-snapshot', '/block-storage-snapshot/{id}', params] as const
}

export function getBlockStorageSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlockStorageSnapshotIdQueryKey>
  >({
    queryKey: getBlockStorageSnapshotIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['block-storage-snapshot'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBlockStorageSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockStorageSnapshotIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlockStorageSnapshotIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutBlockStorageSnapshotIdMutationKey() {
  return ['block-storage-snapshot', '/block-storage-snapshot/{id}', 'PUT'] as const
}

export function getPutBlockStorageSnapshotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['block-storage-snapshot']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBlockStorageSnapshotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['block-storage-snapshot'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBlockStorageSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBlockStorageSnapshotIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBlockStorageSnapshotIdMutationKey() {
  return ['block-storage-snapshot', '/block-storage-snapshot/{id}', 'DELETE'] as const
}

export function getDeleteBlockStorageSnapshotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['block-storage-snapshot']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBlockStorageSnapshotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['block-storage-snapshot'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBlockStorageSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBlockStorageSnapshotIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKmsKeyIdListKeyRotationsQueryKey(
  params: Parameters<(typeof client)['kms-key']>[0],
) {
  return ['kms-key', '/kms-key/{id}/list-key-rotations', params] as const
}

export function getKmsKeyIdListKeyRotationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: Parameters<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKmsKeyIdListKeyRotationsQueryKey>
  >({
    queryKey: getKmsKeyIdListKeyRotationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['kms-key'](params)['list-key-rotations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKmsKeyIdListKeyRotations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKmsKeyIdListKeyRotationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKmsKeyIdListKeyRotationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDbaasPostgresServiceNameUserMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/user', 'POST'] as const
}

export function getPostDbaasPostgresServiceNameUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasPostgresServiceNameUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params).user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasPostgresServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasPostgresServiceNameUserMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalIntegrationsServiceNameQueryKey(
  params: Parameters<(typeof client)['dbaas-external-integrations']>[0],
) {
  return [
    'dbaas-external-integrations',
    '/dbaas-external-integrations/{service-name}',
    params,
  ] as const
}

export function getDbaasExternalIntegrationsServiceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integrations']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalIntegrationsServiceNameQueryKey>
  >({
    queryKey: getDbaasExternalIntegrationsServiceNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-integrations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalIntegrationsServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-integrations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalIntegrationsServiceNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalIntegrationsServiceNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDbaasExternalIntegrationIntegrationIdQueryKey(
  params: Parameters<(typeof client)['dbaas-external-integration']>[0],
) {
  return [
    'dbaas-external-integration',
    '/dbaas-external-integration/{integration-id}',
    params,
  ] as const
}

export function getDbaasExternalIntegrationIntegrationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integration']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-external-integration']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalIntegrationIntegrationIdQueryKey>
  >({
    queryKey: getDbaasExternalIntegrationIntegrationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-integration'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalIntegrationIntegrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-integration']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalIntegrationIntegrationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-integration']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalIntegrationIntegrationIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancePoolIdQueryKey(params: Parameters<(typeof client)['instance-pool']>[0]) {
  return ['instance-pool', '/instance-pool/{id}', params] as const
}

export function getInstancePoolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-pool']>[0],
  options?: Parameters<ReturnType<(typeof client)['instance-pool']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancePoolIdQueryKey>
  >({
    queryKey: getInstancePoolIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['instance-pool'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstancePoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['instance-pool']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancePoolIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['instance-pool']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancePoolIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutInstancePoolIdMutationKey() {
  return ['instance-pool', '/instance-pool/{id}', 'PUT'] as const
}

export function getPutInstancePoolIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['instance-pool']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstancePoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['instance-pool'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInstancePoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['instance-pool']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInstancePoolIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteInstancePoolIdMutationKey() {
  return ['instance-pool', '/instance-pool/{id}', 'DELETE'] as const
}

export function getDeleteInstancePoolIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['instance-pool']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancePoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['instance-pool'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancePoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['instance-pool']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstancePoolIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalEndpointTypesQueryKey() {
  return ['dbaas-external-endpoint-types', '/dbaas-external-endpoint-types'] as const
}

export function getDbaasExternalEndpointTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-external-endpoint-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalEndpointTypesQueryKey>
  >({
    queryKey: getDbaasExternalEndpointTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-endpoint-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalEndpointTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalEndpointTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-external-endpoint-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasExternalEndpointTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAiApiKeyIdQueryKey(params: Parameters<(typeof client.ai)['api-key']>[0]) {
  return ['ai', '/ai/api-key/{id}', params] as const
}

export function getAiApiKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiApiKeyIdQueryKey>
  >({
    queryKey: getAiApiKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai['api-key'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiApiKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ai)['api-key']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiApiKeyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiApiKeyIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAiApiKeyIdMutationKey() {
  return ['ai', '/ai/api-key/{id}', 'DELETE'] as const
}

export function getDeleteAiApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ai)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai['api-key'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAiApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ai)['api-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAiApiKeyIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAiApiKeyIdMutationKey() {
  return ['ai', '/ai/api-key/{id}', 'PATCH'] as const
}

export function getPatchAiApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ai)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAiApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai['api-key'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAiApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ai)['api-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAiApiKeyIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPrivateNetworkQueryKey() {
  return ['private-network', '/private-network'] as const
}

export function getPrivateNetworkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['private-network']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['private-network']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['private-network']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['private-network']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrivateNetworkQueryKey>
  >({
    queryKey: getPrivateNetworkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['private-network'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPrivateNetwork<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['private-network']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['private-network']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['private-network']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPrivateNetworkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['private-network']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPrivateNetworkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPrivateNetworkMutationKey() {
  return ['private-network', '/private-network', 'POST'] as const
}

export function getPostPrivateNetworkMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['private-network']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['private-network']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['private-network']['post']>[0]
      options?: Parameters<(typeof client)['private-network']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrivateNetworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['private-network'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPrivateNetwork<
  TError = Exclude<Awaited<ReturnType<(typeof client)['private-network']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['private-network']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['private-network']['post']>[0]
            options?: Parameters<(typeof client)['private-network']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPrivateNetworkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVpcQueryKey() {
  return ['vpc', '/vpc'] as const
}

export function getVpcQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vpc.get>>['error'], null>,
>(options?: Parameters<typeof client.vpc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVpcQueryKey>
  >({
    queryKey: getVpcQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vpc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVpc<
  TData = Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vpc.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVpcQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vpc.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVpcQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVpcMutationKey() {
  return ['vpc', '/vpc', 'POST'] as const
}

export function getPostVpcMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vpc.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vpc.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vpc.post>[0]
      options?: Parameters<typeof client.vpc.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVpcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVpc<
  TError = Exclude<Awaited<ReturnType<typeof client.vpc.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vpc.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vpc.post>[0]
            options?: Parameters<typeof client.vpc.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVpcMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAiApiKeyIdRotateMutationKey() {
  return ['ai', '/ai/api-key/{id}/rotate', 'POST'] as const
}

export function getPostAiApiKeyIdRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ai)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiApiKeyIdRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai['api-key'](params).rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiApiKeyIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ai)['api-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiApiKeyIdRotateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationQueryKey() {
  return ['organization', '/organization'] as const
}

export function getOrganizationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(options?: Parameters<typeof client.organization.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationQueryKey>
  >({
    queryKey: getOrganizationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOrganization<
  TData = Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSecurityGroupIdQueryKey(
  params: Parameters<(typeof client)['security-group']>[0],
) {
  return ['security-group', '/security-group/{id}', params] as const
}

export function getSecurityGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-group']>[0],
  options?: Parameters<ReturnType<(typeof client)['security-group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityGroupIdQueryKey>
  >({
    queryKey: getSecurityGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-group'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSecurityGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['security-group']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSecurityGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['security-group']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecurityGroupIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSecurityGroupIdMutationKey() {
  return ['security-group', '/security-group/{id}', 'DELETE'] as const
}

export function getDeleteSecurityGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecurityGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-group'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['security-group']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSecurityGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasClickhouseServiceNameRoleRoleUuidMutationKey() {
  return [
    'dbaas-clickhouse',
    '/dbaas-clickhouse/{service-name}/role/{role-uuid}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasClickhouseServiceNameRoleRoleUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasClickhouseServiceNameRoleRoleUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params)
        .role(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasClickhouseServiceNameRoleRoleUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasClickhouseServiceNameRoleRoleUuidMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSksClusterIdAuthorityAuthorityCertQueryKey(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['authority']>[0],
) {
  return ['sks-cluster', '/sks-cluster/{id}/authority/{authority}/cert', params, params2] as const
}

export function getSksClusterIdAuthorityAuthorityCertQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['authority']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSksClusterIdAuthorityAuthorityCertQueryKey>
  >({
    queryKey: getSksClusterIdAuthorityAuthorityCertQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-cluster'](params)
        .authority(params2)
        .cert.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSksClusterIdAuthorityAuthorityCert<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sks-cluster']>['authority']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksClusterIdAuthorityAuthorityCertQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSksClusterIdAuthorityAuthorityCertQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAiDeploymentIdQueryKey(params: Parameters<typeof client.ai.deployment>[0]) {
  return ['ai', '/ai/deployment/{id}', params] as const
}

export function getAiDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: Parameters<ReturnType<typeof client.ai.deployment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiDeploymentIdQueryKey>
  >({
    queryKey: getAiDeploymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai
        .deployment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAiDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ai.deployment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiDeploymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.deployment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiDeploymentIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAiDeploymentIdMutationKey() {
  return ['ai', '/ai/deployment/{id}', 'DELETE'] as const
}

export function getDeleteAiDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.deployment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.deployment(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAiDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.deployment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAiDeploymentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAiDeploymentIdMutationKey() {
  return ['ai', '/ai/deployment/{id}', 'PATCH'] as const
}

export function getPatchAiDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.deployment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAiDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.deployment(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAiDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.deployment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAiDeploymentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasKafkaServiceNameConnectPasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
) {
  return ['dbaas-kafka', '/dbaas-kafka/{service-name}/connect/password/reveal', params] as const
}

export function getDbaasKafkaServiceNameConnectPasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasKafkaServiceNameConnectPasswordRevealQueryKey>
  >({
    queryKey: getDbaasKafkaServiceNameConnectPasswordRevealQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-kafka'](params).connect.password.reveal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasKafkaServiceNameConnectPasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasKafkaServiceNameConnectPasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasKafkaServiceNameConnectPasswordRevealQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostKmsKeyIdEnableKeyRotationMutationKey() {
  return ['kms-key', '/kms-key/{id}/enable-key-rotation', 'POST'] as const
}

export function getPostKmsKeyIdEnableKeyRotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdEnableKeyRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params)['enable-key-rotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdEnableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdEnableKeyRotationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVpcVpcIdSubnetSubnetIdRouteQueryKey(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/route', params, params2] as const
}

export function getVpcVpcIdSubnetSubnetIdRouteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVpcVpcIdSubnetSubnetIdRouteQueryKey>
  >({
    queryKey: getVpcVpcIdSubnetSubnetIdRouteQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vpc(params)
        .subnet(params2)
        .route.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVpcVpcIdSubnetSubnetIdRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVpcVpcIdSubnetSubnetIdRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVpcVpcIdSubnetSubnetIdRouteQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVpcVpcIdSubnetSubnetIdRouteMutationKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/route', 'POST'] as const
}

export function getPostVpcVpcIdSubnetSubnetIdRouteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVpcVpcIdSubnetSubnetIdRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).subnet(params2).route.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVpcVpcIdSubnetSubnetIdRoute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVpcVpcIdSubnetSubnetIdRouteMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteElasticIpIdFieldMutationKey() {
  return ['elastic-ip', '/elastic-ip/{id}/{field}', 'DELETE'] as const
}

export function getDeleteElasticIpIdFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['elastic-ip']>[0],
  params2: Parameters<ReturnType<(typeof client)['elastic-ip']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteElasticIpIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['elastic-ip'](params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteElasticIpIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['elastic-ip']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['elastic-ip']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteElasticIpIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQuotaEntityQueryKey(params: Parameters<typeof client.quota>[0]) {
  return ['quota', '/quota/{entity}', params] as const
}

export function getQuotaEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quota>[0],
  options?: Parameters<ReturnType<typeof client.quota>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotaEntityQueryKey>
  >({
    queryKey: getQuotaEntityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quota(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQuotaEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.quota>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuotaEntityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quota>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuotaEntityQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getVpcVpcIdSubnetQueryKey(params: Parameters<typeof client.vpc>[0]) {
  return ['vpc', '/vpc/{vpc-id}/subnet', params] as const
}

export function getVpcVpcIdSubnetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: Parameters<ReturnType<typeof client.vpc>['subnet']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVpcVpcIdSubnetQueryKey>
  >({
    queryKey: getVpcVpcIdSubnetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vpc(params)
        .subnet.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVpcVpcIdSubnet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vpc>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVpcVpcIdSubnetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vpc>['subnet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVpcVpcIdSubnetQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostVpcVpcIdSubnetMutationKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet', 'POST'] as const
}

export function getPostVpcVpcIdSubnetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vpc>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVpcVpcIdSubnetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).subnet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVpcVpcIdSubnet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[0]
            options?: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVpcVpcIdSubnetMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSksClusterDeprecatedResourcesIdQueryKey(
  params: Parameters<(typeof client)['sks-cluster-deprecated-resources']>[0],
) {
  return [
    'sks-cluster-deprecated-resources',
    '/sks-cluster-deprecated-resources/{id}',
    params,
  ] as const
}

export function getSksClusterDeprecatedResourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster-deprecated-resources']>[0],
  options?: Parameters<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSksClusterDeprecatedResourcesIdQueryKey>
  >({
    queryKey: getSksClusterDeprecatedResourcesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-cluster-deprecated-resources'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSksClusterDeprecatedResourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sks-cluster-deprecated-resources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksClusterDeprecatedResourcesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSksClusterDeprecatedResourcesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBlockStorageIdQueryKey(params: Parameters<(typeof client)['block-storage']>[0]) {
  return ['block-storage', '/block-storage/{id}', params] as const
}

export function getBlockStorageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage']>[0],
  options?: Parameters<ReturnType<(typeof client)['block-storage']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlockStorageIdQueryKey>
  >({
    queryKey: getBlockStorageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['block-storage'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBlockStorageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['block-storage']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockStorageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['block-storage']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlockStorageIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutBlockStorageIdMutationKey() {
  return ['block-storage', '/block-storage/{id}', 'PUT'] as const
}

export function getPutBlockStorageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['block-storage']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBlockStorageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['block-storage'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBlockStorageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['block-storage']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBlockStorageIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBlockStorageIdMutationKey() {
  return ['block-storage', '/block-storage/{id}', 'DELETE'] as const
}

export function getDeleteBlockStorageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['block-storage']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBlockStorageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['block-storage'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBlockStorageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['block-storage']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBlockStorageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasOpensearchServiceNameUserUsernameMutationKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{service-name}/user/{username}', 'DELETE'] as const
}

export function getDeleteDbaasOpensearchServiceNameUserUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasOpensearchServiceNameUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params)
        .user(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasOpensearchServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasOpensearchServiceNameUserUsernameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalEndpointPrometheusEndpointIdQueryKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
) {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    params,
  ] as const
}

export function getDbaasExternalEndpointPrometheusEndpointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalEndpointPrometheusEndpointIdQueryKey>
  >({
    queryKey: getDbaasExternalEndpointPrometheusEndpointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-endpoint-prometheus'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalEndpointPrometheusEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalEndpointPrometheusEndpointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalEndpointPrometheusEndpointIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasExternalEndpointPrometheusEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    'PUT',
  ] as const
}

export function getPutDbaasExternalEndpointPrometheusEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasExternalEndpointPrometheusEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-prometheus'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasExternalEndpointPrometheusEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasExternalEndpointPrometheusEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasExternalEndpointPrometheusEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasExternalEndpointPrometheusEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasExternalEndpointPrometheusEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-prometheus'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasExternalEndpointPrometheusEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasExternalEndpointPrometheusEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPrivateNetworkIdQueryKey(
  params: Parameters<(typeof client)['private-network']>[0],
) {
  return ['private-network', '/private-network/{id}', params] as const
}

export function getPrivateNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['private-network']>[0],
  options?: Parameters<ReturnType<(typeof client)['private-network']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrivateNetworkIdQueryKey>
  >({
    queryKey: getPrivateNetworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['private-network'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPrivateNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['private-network']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPrivateNetworkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['private-network']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPrivateNetworkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPrivateNetworkIdMutationKey() {
  return ['private-network', '/private-network/{id}', 'PUT'] as const
}

export function getPutPrivateNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['private-network']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['private-network']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['private-network']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrivateNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['private-network'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPrivateNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['private-network']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['private-network']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['private-network']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPrivateNetworkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePrivateNetworkIdMutationKey() {
  return ['private-network', '/private-network/{id}', 'DELETE'] as const
}

export function getDeletePrivateNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['private-network']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrivateNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['private-network'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePrivateNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['private-network']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePrivateNetworkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiInstanceTypeQueryKey() {
  return ['ai', '/ai/instance-type'] as const
}

export function getAiInstanceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.ai)['instance-type']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiInstanceTypeQueryKey>
  >({
    queryKey: getAiInstanceTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai['instance-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiInstanceType<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiInstanceTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ai)['instance-type']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiInstanceTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteLoadBalancerIdFieldMutationKey() {
  return ['load-balancer', '/load-balancer/{id}/{field}', 'DELETE'] as const
}

export function getDeleteLoadBalancerIdFieldMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoadBalancerIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'](params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLoadBalancerIdField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['load-balancer']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLoadBalancerIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiKeyQueryKey() {
  return ['api-key', '/api-key'] as const
}

export function getApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-key']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api-key']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyQueryKey>
  >({
    queryKey: getApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKey<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-key']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-key']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiKeyMutationKey() {
  return ['api-key', '/api-key', 'POST'] as const
}

export function getPostApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-key']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['api-key']['post']>[0]
      options?: Parameters<(typeof client)['api-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-key']['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<(typeof client)['api-key']['post']>[0]
            options?: Parameters<(typeof client)['api-key']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockStorageSnapshotQueryKey() {
  return ['block-storage-snapshot', '/block-storage-snapshot'] as const
}

export function getBlockStorageSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['block-storage-snapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlockStorageSnapshotQueryKey>
  >({
    queryKey: getBlockStorageSnapshotQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['block-storage-snapshot'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBlockStorageSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockStorageSnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['block-storage-snapshot']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlockStorageSnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDnsDomainQueryKey() {
  return ['dns-domain', '/dns-domain'] as const
}

export function getDnsDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dns-domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['dns-domain']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDnsDomainQueryKey>
  >({
    queryKey: getDnsDomainQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dns-domain'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDnsDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dns-domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dns-domain']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDnsDomainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dns-domain']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDnsDomainQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDnsDomainMutationKey() {
  return ['dns-domain', '/dns-domain', 'POST'] as const
}

export function getPostDnsDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dns-domain']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['dns-domain']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['dns-domain']['post']>[0]
      options?: Parameters<(typeof client)['dns-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dns-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDnsDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dns-domain']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dns-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['dns-domain']['post']>[0]
            options?: Parameters<(typeof client)['dns-domain']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDnsDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDnsDomainDomainIdRecordRecordIdQueryKey(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
) {
  return ['dns-domain', '/dns-domain/{domain-id}/record/{record-id}', params, params2] as const
}

export function getDnsDomainDomainIdRecordRecordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsDomainDomainIdRecordRecordIdQueryKey>
  >({
    queryKey: getDnsDomainDomainIdRecordRecordIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dns-domain'](params)
        .record(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDnsDomainDomainIdRecordRecordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDnsDomainDomainIdRecordRecordIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDnsDomainDomainIdRecordRecordIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDnsDomainDomainIdRecordRecordIdMutationKey() {
  return ['dns-domain', '/dns-domain/{domain-id}/record/{record-id}', 'PUT'] as const
}

export function getPutDnsDomainDomainIdRecordRecordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDnsDomainDomainIdRecordRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dns-domain'](params).record(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDnsDomainDomainIdRecordRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDnsDomainDomainIdRecordRecordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDnsDomainDomainIdRecordRecordIdMutationKey() {
  return ['dns-domain', '/dns-domain/{domain-id}/record/{record-id}', 'DELETE'] as const
}

export function getDeleteDnsDomainDomainIdRecordRecordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDnsDomainDomainIdRecordRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dns-domain'](params)
        .record(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDnsDomainDomainIdRecordRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDnsDomainDomainIdRecordRecordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasKafkaServiceNameUserMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{service-name}/user', 'POST'] as const
}

export function getPostDbaasKafkaServiceNameUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasKafkaServiceNameUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params).user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasKafkaServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasKafkaServiceNameUserMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasValkeyServiceNameUserUsernamePasswordResetMutationKey() {
  return [
    'dbaas-valkey',
    '/dbaas-valkey/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function getPutDbaasValkeyServiceNameUserUsernamePasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-valkey']>['user']
          >['password']['reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasValkeyServiceNameUserUsernamePasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params)
        .user(params2)
        .password.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasValkeyServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-valkey']>['user']
                >['password']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-valkey']>['user']
              >['password']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-valkey']>['user']
              >['password']['reset']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasValkeyServiceNameUserUsernamePasswordResetMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalIntegrationSettingsDatadogIntegrationIdQueryKey(
  params: Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
) {
  return [
    'dbaas-external-integration-settings-datadog',
    '/dbaas-external-integration-settings-datadog/{integration-id}',
    params,
  ] as const
}

export function getDbaasExternalIntegrationSettingsDatadogIntegrationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalIntegrationSettingsDatadogIntegrationIdQueryKey>
  >({
    queryKey: getDbaasExternalIntegrationSettingsDatadogIntegrationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-integration-settings-datadog'](
        params,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalIntegrationSettingsDatadogIntegrationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalIntegrationSettingsDatadogIntegrationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalIntegrationSettingsDatadogIntegrationIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostDbaasExternalIntegrationSettingsDatadogIntegrationIdMutationKey() {
  return [
    'dbaas-external-integration-settings-datadog',
    '/dbaas-external-integration-settings-datadog/{integration-id}',
    'POST',
  ] as const
}

export function getPostDbaasExternalIntegrationSettingsDatadogIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasExternalIntegrationSettingsDatadogIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-integration-settings-datadog'](
        params,
      ).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasExternalIntegrationSettingsDatadogIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostDbaasExternalIntegrationSettingsDatadogIntegrationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSnapshotIdQueryKey(params: Parameters<typeof client.snapshot>[0]) {
  return ['snapshot', '/snapshot/{id}', params] as const
}

export function getSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshot>[0],
  options?: Parameters<ReturnType<typeof client.snapshot>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotIdQueryKey>
  >({
    queryKey: getSnapshotIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snapshot(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.snapshot>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSnapshotIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshot>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSnapshotIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSnapshotIdMutationKey() {
  return ['snapshot', '/snapshot/{id}', 'DELETE'] as const
}

export function getDeleteSnapshotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshot>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.snapshot>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshot>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.snapshot>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.snapshot>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnapshotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshot(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshot>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snapshot>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshot>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.snapshot>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.snapshot>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSnapshotIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasSettingsMysqlQueryKey() {
  return ['dbaas-settings-mysql', '/dbaas-settings-mysql'] as const
}

export function getDbaasSettingsMysqlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-settings-mysql']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsMysqlQueryKey>
  >({
    queryKey: getDbaasSettingsMysqlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-mysql'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsMysql<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsMysqlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-mysql']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsMysqlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSksClusterIdUpgradeServiceLevelMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/upgrade-service-level', 'PUT'] as const
}

export function getPutSksClusterIdUpgradeServiceLevelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdUpgradeServiceLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)['upgrade-service-level'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdUpgradeServiceLevel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdUpgradeServiceLevelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasSettingsValkeyQueryKey() {
  return ['dbaas-settings-valkey', '/dbaas-settings-valkey'] as const
}

export function getDbaasSettingsValkeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-settings-valkey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsValkeyQueryKey>
  >({
    queryKey: getDbaasSettingsValkeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-valkey'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsValkey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsValkeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-valkey']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsValkeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiKeyIdQueryKey(params: Parameters<(typeof client)['api-key']>[0]) {
  return ['api-key', '/api-key/{id}', params] as const
}

export function getApiKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-key']>[0],
  options?: Parameters<ReturnType<(typeof client)['api-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyIdQueryKey>
  >({
    queryKey: getApiKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-key'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['api-key']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-key']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeyIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiKeyIdMutationKey() {
  return ['api-key', '/api-key/{id}', 'DELETE'] as const
}

export function getDeleteApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-key'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiKeyIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLoadBalancerIdServiceServiceIdFieldMutationKey() {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}/{field}', 'DELETE'] as const
}

export function getDeleteLoadBalancerIdServiceServiceIdFieldMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoadBalancerIdServiceServiceIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'](params)
        .service(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLoadBalancerIdServiceServiceIdField<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  params3: () => Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLoadBalancerIdServiceServiceIdFieldMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasPostgresServiceNameDatabaseMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/database', 'POST'] as const
}

export function getPostDbaasPostgresServiceNameDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasPostgresServiceNameDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params).database.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasPostgresServiceNameDatabase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['database']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasPostgresServiceNameDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdRotateMutationKey() {
  return ['kms-key', '/kms-key/{id}/rotate', 'POST'] as const
}

export function getPostKmsKeyIdRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params).rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['rotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdRotateMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasSettingsThanosQueryKey() {
  return ['dbaas-settings-thanos', '/dbaas-settings-thanos'] as const
}

export function getDbaasSettingsThanosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-settings-thanos']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsThanosQueryKey>
  >({
    queryKey: getDbaasSettingsThanosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-thanos'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsThanos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsThanosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-thanos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsThanosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSecurityGroupIdRulesMutationKey() {
  return ['security-group', '/security-group/{id}/rules', 'POST'] as const
}

export function getPostSecurityGroupIdRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityGroupIdRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-group'](params).rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSecurityGroupIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['security-group']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['rules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSecurityGroupIdRulesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasSettingsClickhouseQueryKey() {
  return ['dbaas-settings-clickhouse', '/dbaas-settings-clickhouse'] as const
}

export function getDbaasSettingsClickhouseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-settings-clickhouse']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsClickhouseQueryKey>
  >({
    queryKey: getDbaasSettingsClickhouseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-clickhouse'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsClickhouse<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsClickhouseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-clickhouse']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsClickhouseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDbaasOpensearchServiceNameUserMutationKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{service-name}/user', 'POST'] as const
}

export function getPostDbaasOpensearchServiceNameUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasOpensearchServiceNameUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params).user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasOpensearchServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasOpensearchServiceNameUserMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasIntegrationTypesQueryKey() {
  return ['dbaas-integration-types', '/dbaas-integration-types'] as const
}

export function getDbaasIntegrationTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-integration-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasIntegrationTypesQueryKey>
  >({
    queryKey: getDbaasIntegrationTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-integration-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasIntegrationTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasIntegrationTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-integration-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasIntegrationTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEnvImpactPeriodQueryKey(params: Parameters<(typeof client)['env-impact']>[0]) {
  return ['env-impact', '/env-impact/{period}', params] as const
}

export function getEnvImpactPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-impact']>[0],
  options?: Parameters<ReturnType<(typeof client)['env-impact']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvImpactPeriodQueryKey>
  >({
    queryKey: getEnvImpactPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['env-impact'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvImpactPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['env-impact']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvImpactPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['env-impact']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvImpactPeriodQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDbaasPostgresServiceNameUserUsernameMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/user/{username}', 'DELETE'] as const
}

export function getDeleteDbaasPostgresServiceNameUserUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasPostgresServiceNameUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)
        .user(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasPostgresServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasPostgresServiceNameUserUsernameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasPostgresServiceNameUserUsernameAllowReplicationMutationKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/user/{username}/allow-replication',
    'PUT',
  ] as const
}

export function getPutDbaasPostgresServiceNameUserUsernameAllowReplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['allow-replication']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-postgres']>['user']
          >['allow-replication']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['allow-replication']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['allow-replication']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasPostgresServiceNameUserUsernameAllowReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)
        .user(params2)
        ['allow-replication'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasPostgresServiceNameUserUsernameAllowReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['allow-replication']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-postgres']>['user']
                >['allow-replication']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-postgres']>['user']
              >['allow-replication']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-postgres']>['user']
              >['allow-replication']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutDbaasPostgresServiceNameUserUsernameAllowReplicationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIamRoleIdQueryKey(params: Parameters<(typeof client)['iam-role']>[0]) {
  return ['iam-role', '/iam-role/{id}', params] as const
}

export function getIamRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['iam-role']>[0],
  options?: Parameters<ReturnType<(typeof client)['iam-role']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIamRoleIdQueryKey>
  >({
    queryKey: getIamRoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['iam-role'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIamRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['iam-role']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIamRoleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['iam-role']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIamRoleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutIamRoleIdMutationKey() {
  return ['iam-role', '/iam-role/{id}', 'PUT'] as const
}

export function getPutIamRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['iam-role']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIamRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['iam-role'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutIamRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['iam-role']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIamRoleIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteIamRoleIdMutationKey() {
  return ['iam-role', '/iam-role/{id}', 'DELETE'] as const
}

export function getDeleteIamRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['iam-role']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIamRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['iam-role'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIamRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['iam-role']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIamRoleIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteInstanceIdFieldMutationKey() {
  return ['instance', '/instance/{id}/{field}', 'DELETE'] as const
}

export function getDeleteInstanceIdFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstanceIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instance>[0],
  params2: () => Parameters<ReturnType<typeof client.instance>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstanceIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteInstancePoolIdFieldMutationKey() {
  return ['instance-pool', '/instance-pool/{id}/{field}', 'DELETE'] as const
}

export function getDeleteInstancePoolIdFieldMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['instance-pool']>[0],
  params2: Parameters<ReturnType<(typeof client)['instance-pool']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancePoolIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['instance-pool'](params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancePoolIdField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['instance-pool']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['instance-pool']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstancePoolIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasKafkaNameTopicAclConfigMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/topic/acl-config', 'POST'] as const
}

export function getPostDbaasKafkaNameTopicAclConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasKafkaNameTopicAclConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params).topic['acl-config'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasKafkaNameTopicAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasKafkaNameTopicAclConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSnapshotQueryKey() {
  return ['snapshot', '/snapshot'] as const
}

export function getSnapshotQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotQueryKey>
  >({
    queryKey: getSnapshotQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshot.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snapshot.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOperationIdQueryKey(params: Parameters<typeof client.operation>[0]) {
  return ['operation', '/operation/{id}', params] as const
}

export function getOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.operation>[0],
  options?: Parameters<ReturnType<typeof client.operation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationIdQueryKey>
  >({
    queryKey: getOperationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .operation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.operation>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOperationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.operation>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOperationIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDnsDomainIdZoneQueryKey(params: Parameters<(typeof client)['dns-domain']>[0]) {
  return ['dns-domain', '/dns-domain/{id}/zone', params] as const
}

export function getDnsDomainIdZoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: Parameters<ReturnType<(typeof client)['dns-domain']>['zone']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsDomainIdZoneQueryKey>
  >({
    queryKey: getDnsDomainIdZoneQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dns-domain'](params).zone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDnsDomainIdZone<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDnsDomainIdZoneQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['zone']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDnsDomainIdZoneQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostDbaasExternalEndpointOpensearchNameMutationKey() {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{name}',
    'POST',
  ] as const
}

export function getPostDbaasExternalEndpointOpensearchNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasExternalEndpointOpensearchNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-opensearch'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasExternalEndpointOpensearchName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasExternalEndpointOpensearchNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasMysqlServiceNameDatabaseDatabaseNameMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/database/{database-name}', 'DELETE'] as const
}

export function getDeleteDbaasMysqlServiceNameDatabaseDatabaseNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasMysqlServiceNameDatabaseDatabaseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params)
        .database(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasMysqlServiceNameDatabaseDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasMysqlServiceNameDatabaseDatabaseNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIamOrganizationPolicyQueryKey() {
  return ['iam-organization-policy', '/iam-organization-policy'] as const
}

export function getIamOrganizationPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['iam-organization-policy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIamOrganizationPolicyQueryKey>
  >({
    queryKey: getIamOrganizationPolicyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['iam-organization-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIamOrganizationPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIamOrganizationPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['iam-organization-policy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIamOrganizationPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutIamOrganizationPolicyMutationKey() {
  return ['iam-organization-policy', '/iam-organization-policy', 'PUT'] as const
}

export function getPutIamOrganizationPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['iam-organization-policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['iam-organization-policy']['put']>[0]
      options?: Parameters<(typeof client)['iam-organization-policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIamOrganizationPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['iam-organization-policy'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutIamOrganizationPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['iam-organization-policy']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['iam-organization-policy']['put']>[0]
            options?: Parameters<(typeof client)['iam-organization-policy']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIamOrganizationPolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasServiceLogsServiceNameMutationKey() {
  return ['dbaas-service-logs', '/dbaas-service-logs/{service-name}', 'POST'] as const
}

export function getPostDbaasServiceLogsServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-logs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-service-logs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-logs']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasServiceLogsServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-service-logs'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasServiceLogsServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-logs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-service-logs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-logs']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasServiceLogsServiceNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdDecryptMutationKey() {
  return ['kms-key', '/kms-key/{id}/decrypt', 'POST'] as const
}

export function getPostKmsKeyIdDecryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdDecryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params).decrypt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdDecrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdDecryptMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplateIdQueryKey(params: Parameters<typeof client.template>[0]) {
  return ['template', '/template/{id}', params] as const
}

export function getTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: Parameters<ReturnType<typeof client.template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplateIdQueryKey>
  >({
    queryKey: getTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.template>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplateIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTemplateIdMutationKey() {
  return ['template', '/template/{id}', 'PUT'] as const
}

export function getPutTemplateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.template>['put']>[0]
      options?: Parameters<ReturnType<typeof client.template>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.template>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.template>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.template>['put']>[0]
            options?: Parameters<ReturnType<typeof client.template>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTemplateIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplateIdMutationKey() {
  return ['template', '/template/{id}', 'POST'] as const
}

export function getPostTemplateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.template>['post']>[0]
      options?: Parameters<ReturnType<typeof client.template>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.template>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.template>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.template>['post']>[0]
            options?: Parameters<ReturnType<typeof client.template>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplateIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTemplateIdMutationKey() {
  return ['template', '/template/{id}', 'DELETE'] as const
}

export function getDeleteTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.template>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.template>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.template>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.template>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.template>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTemplateIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasPostgresNameMaintenanceStartMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasPostgresNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasPostgresNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasPostgresNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasPostgresNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasGrafanaServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['user']>[0],
) {
  return [
    'dbaas-grafana',
    '/dbaas-grafana/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasGrafanaServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-grafana']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-grafana']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-grafana']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasGrafanaServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasGrafanaServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-grafana'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasGrafanaServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-grafana']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-grafana']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-grafana']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-grafana']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-grafana']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasGrafanaServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasGrafanaServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUserIdMutationKey() {
  return ['user', '/user/{id}', 'PUT'] as const
}

export function getPutUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.user>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserIdMutationKey() {
  return ['user', '/user/{id}', 'DELETE'] as const
}

export function getDeleteUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReverseDnsInstanceIdQueryKey(
  params: Parameters<(typeof client)['reverse-dns']['instance']>[0],
) {
  return ['reverse-dns', '/reverse-dns/instance/{id}', params] as const
}

export function getReverseDnsInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReverseDnsInstanceIdQueryKey>
  >({
    queryKey: getReverseDnsInstanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reverse-dns']
        .instance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReverseDnsInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReverseDnsInstanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReverseDnsInstanceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostReverseDnsInstanceIdMutationKey() {
  return ['reverse-dns', '/reverse-dns/instance/{id}', 'POST'] as const
}

export function getPostReverseDnsInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['reverse-dns']['instance']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReverseDnsInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reverse-dns'].instance(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReverseDnsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReverseDnsInstanceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteReverseDnsInstanceIdMutationKey() {
  return ['reverse-dns', '/reverse-dns/instance/{id}', 'DELETE'] as const
}

export function getDeleteReverseDnsInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['reverse-dns']['instance']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReverseDnsInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reverse-dns'].instance(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteReverseDnsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['reverse-dns']['instance']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteReverseDnsInstanceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSksClusterIdRotateCsiCredentialsMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-csi-credentials', 'PUT'] as const
}

export function getPutSksClusterIdRotateCsiCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdRotateCsiCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)['rotate-csi-credentials'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdRotateCsiCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdRotateCsiCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasGrafanaServiceNameUserUsernamePasswordResetMutationKey() {
  return [
    'dbaas-grafana',
    '/dbaas-grafana/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function getPutDbaasGrafanaServiceNameUserUsernamePasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-grafana']>['user']
          >['password']['reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasGrafanaServiceNameUserUsernamePasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-grafana'](params)
        .user(params2)
        .password.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasGrafanaServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-grafana']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-grafana']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-grafana']>['user']
                >['password']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-grafana']>['user']
              >['password']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-grafana']>['user']
              >['password']['reset']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasGrafanaServiceNameUserUsernamePasswordResetMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasClickhouseServiceNameUserUsernamePasswordResetMutationKey() {
  return [
    'dbaas-clickhouse',
    '/dbaas-clickhouse/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function getPutDbaasClickhouseServiceNameUserUsernamePasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-clickhouse']>['user']
          >['password']['reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasClickhouseServiceNameUserUsernamePasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params)
        .user(params2)
        .password.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasClickhouseServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-clickhouse']>['user']
                >['password']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-clickhouse']>['user']
              >['password']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-clickhouse']>['user']
              >['password']['reset']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutDbaasClickhouseServiceNameUserUsernamePasswordResetMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasClickhouseServiceNameAclConfigQueryKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/acl-config', params] as const
}

export function getDbaasClickhouseServiceNameAclConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasClickhouseServiceNameAclConfigQueryKey>
  >({
    queryKey: getDbaasClickhouseServiceNameAclConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-clickhouse'](params)['acl-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasClickhouseServiceNameAclConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasClickhouseServiceNameAclConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasClickhouseServiceNameAclConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDbaasClickhouseServiceNameUserQueryKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/user', params] as const
}

export function getDbaasClickhouseServiceNameUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasClickhouseServiceNameUserQueryKey>
  >({
    queryKey: getDbaasClickhouseServiceNameUserQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasClickhouseServiceNameUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasClickhouseServiceNameUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasClickhouseServiceNameUserQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDbaasClickhouseServiceNameUserMutationKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/user', 'POST'] as const
}

export function getPostDbaasClickhouseServiceNameUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-clickhouse']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasClickhouseServiceNameUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasClickhouseServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasClickhouseServiceNameUserMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasValkeyServiceNameUserUsernameMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user/{username}', 'PUT'] as const
}

export function getPutDbaasValkeyServiceNameUserUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasValkeyServiceNameUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params).user(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasValkeyServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasValkeyServiceNameUserUsernameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasValkeyServiceNameUserUsernameMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user/{username}', 'DELETE'] as const
}

export function getDeleteDbaasValkeyServiceNameUserUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasValkeyServiceNameUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params)
        .user(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasValkeyServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasValkeyServiceNameUserUsernameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdDisableMutationKey() {
  return ['kms-key', '/kms-key/{id}/disable', 'POST'] as const
}

export function getPostKmsKeyIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdDisableMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasKafkaNameSchemaRegistryAclConfigAclIdMutationKey() {
  return [
    'dbaas-kafka',
    '/dbaas-kafka/{name}/schema-registry/acl-config/{acl-id}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasKafkaNameSchemaRegistryAclConfigAclIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasKafkaNameSchemaRegistryAclConfigAclIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params)
        ['schema-registry']['acl-config'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasKafkaNameSchemaRegistryAclConfigAclId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasKafkaNameSchemaRegistryAclConfigAclIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDnsDomainIdQueryKey(params: Parameters<(typeof client)['dns-domain']>[0]) {
  return ['dns-domain', '/dns-domain/{id}', params] as const
}

export function getDnsDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: Parameters<ReturnType<(typeof client)['dns-domain']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsDomainIdQueryKey>
  >({
    queryKey: getDnsDomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dns-domain'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDnsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDnsDomainIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDnsDomainIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDnsDomainIdMutationKey() {
  return ['dns-domain', '/dns-domain/{id}', 'DELETE'] as const
}

export function getDeleteDnsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dns-domain']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDnsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dns-domain'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDnsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dns-domain']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDnsDomainIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasKafkaServiceNameUserUsernameMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{service-name}/user/{username}', 'DELETE'] as const
}

export function getDeleteDbaasKafkaServiceNameUserUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasKafkaServiceNameUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params)
        .user(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasKafkaServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasKafkaServiceNameUserUsernameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasServiceTypeServiceTypeNameQueryKey(
  params: Parameters<(typeof client)['dbaas-service-type']>[0],
) {
  return ['dbaas-service-type', '/dbaas-service-type/{service-type-name}', params] as const
}

export function getDbaasServiceTypeServiceTypeNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-service-type']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-service-type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasServiceTypeServiceTypeNameQueryKey>
  >({
    queryKey: getDbaasServiceTypeServiceTypeNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-service-type'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasServiceTypeServiceTypeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-service-type']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasServiceTypeServiceTypeNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-service-type']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasServiceTypeServiceTypeNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDbaasExternalEndpointDatadogNameMutationKey() {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{name}',
    'POST',
  ] as const
}

export function getPostDbaasExternalEndpointDatadogNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasExternalEndpointDatadogNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-datadog'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasExternalEndpointDatadogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasExternalEndpointDatadogNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasMysqlNameMaintenanceStartMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasMysqlNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasMysqlNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasMysqlNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasMysqlNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasOpensearchServiceNameUserUsernamePasswordResetMutationKey() {
  return [
    'dbaas-opensearch',
    '/dbaas-opensearch/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function getPutDbaasOpensearchServiceNameUserUsernamePasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-opensearch']>['user']
          >['password']['reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasOpensearchServiceNameUserUsernamePasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params)
        .user(params2)
        .password.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasOpensearchServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-opensearch']>['user']
                >['password']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-opensearch']>['user']
              >['password']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-opensearch']>['user']
              >['password']['reset']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutDbaasOpensearchServiceNameUserUsernamePasswordResetMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiModelIdQueryKey(params: Parameters<typeof client.ai.model>[0]) {
  return ['ai', '/ai/model/{id}', params] as const
}

export function getAiModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai.model>[0],
  options?: Parameters<ReturnType<typeof client.ai.model>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiModelIdQueryKey>
  >({
    queryKey: getAiModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai
        .model(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAiModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ai.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiModelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.model>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiModelIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAiModelIdMutationKey() {
  return ['ai', '/ai/model/{id}', 'DELETE'] as const
}

export function getDeleteAiModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.model>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.model>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.model>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ai.model>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ai.model>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.model(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAiModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.model>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.model>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.model>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ai.model>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ai.model>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAiModelIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSosBucketsUsageQueryKey() {
  return ['sos-buckets-usage', '/sos-buckets-usage'] as const
}

export function getSosBucketsUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['sos-buckets-usage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSosBucketsUsageQueryKey>
  >({
    queryKey: getSosBucketsUsageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sos-buckets-usage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSosBucketsUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSosBucketsUsageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sos-buckets-usage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSosBucketsUsageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDbaasMysqlServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
) {
  return [
    'dbaas-mysql',
    '/dbaas-mysql/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasMysqlServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-mysql']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasMysqlServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasMysqlServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-mysql'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasMysqlServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-mysql']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasMysqlServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasMysqlServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSshKeyNameQueryKey(params: Parameters<(typeof client)['ssh-key']>[0]) {
  return ['ssh-key', '/ssh-key/{name}', params] as const
}

export function getSshKeyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-key']>[0],
  options?: Parameters<ReturnType<(typeof client)['ssh-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSshKeyNameQueryKey>
  >({
    queryKey: getSshKeyNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ssh-key'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSshKeyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['ssh-key']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSshKeyNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['ssh-key']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSshKeyNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSshKeyNameMutationKey() {
  return ['ssh-key', '/ssh-key/{name}', 'DELETE'] as const
}

export function getDeleteSshKeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['ssh-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSshKeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ssh-key'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSshKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['ssh-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSshKeyNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasServiceMetricsServiceNameMutationKey() {
  return ['dbaas-service-metrics', '/dbaas-service-metrics/{service-name}', 'POST'] as const
}

export function getPostDbaasServiceMetricsServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-service-metrics']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasServiceMetricsServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-service-metrics'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasServiceMetricsServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-service-metrics']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasServiceMetricsServiceNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeployTargetIdQueryKey(params: Parameters<(typeof client)['deploy-target']>[0]) {
  return ['deploy-target', '/deploy-target/{id}', params] as const
}

export function getDeployTargetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['deploy-target']>[0],
  options?: Parameters<ReturnType<(typeof client)['deploy-target']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeployTargetIdQueryKey>
  >({
    queryKey: getDeployTargetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['deploy-target'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeployTargetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['deploy-target']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeployTargetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['deploy-target']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeployTargetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasMysqlNameEnableWritesMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}/enable/writes', 'PUT'] as const
}

export function getPutDbaasMysqlNameEnableWritesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasMysqlNameEnableWritesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).enable.writes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasMysqlNameEnableWrites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasMysqlNameEnableWritesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasKafkaServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
) {
  return [
    'dbaas-kafka',
    '/dbaas-kafka/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasKafkaServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasKafkaServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasKafkaServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-kafka'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasKafkaServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-kafka']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasKafkaServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasKafkaServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVpcVpcIdSubnetSubnetIdRouteIdMutationKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/route/{id}', 'DELETE'] as const
}

export function getDeleteVpcVpcIdSubnetSubnetIdRouteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVpcVpcIdSubnetSubnetIdRouteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .vpc(params)
        .subnet(params2)
        .route(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVpcVpcIdSubnetSubnetIdRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVpcVpcIdSubnetSubnetIdRouteIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdEncryptMutationKey() {
  return ['kms-key', '/kms-key/{id}/encrypt', 'POST'] as const
}

export function getPostKmsKeyIdEncryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdEncryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params).encrypt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdEncrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdEncryptMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasTaskMigrationCheckServiceMutationKey() {
  return ['dbaas-task-migration-check', '/dbaas-task-migration-check/{service}', 'POST'] as const
}

export function getPostDbaasTaskMigrationCheckServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-task-migration-check']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasTaskMigrationCheckServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-task-migration-check'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasTaskMigrationCheckService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-task-migration-check']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-task-migration-check']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasTaskMigrationCheckServiceMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalEndpointDatadogEndpointIdQueryKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
) {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{endpoint-id}',
    params,
  ] as const
}

export function getDbaasExternalEndpointDatadogEndpointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalEndpointDatadogEndpointIdQueryKey>
  >({
    queryKey: getDbaasExternalEndpointDatadogEndpointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-endpoint-datadog'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalEndpointDatadogEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalEndpointDatadogEndpointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalEndpointDatadogEndpointIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasExternalEndpointDatadogEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{endpoint-id}',
    'PUT',
  ] as const
}

export function getPutDbaasExternalEndpointDatadogEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasExternalEndpointDatadogEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-datadog'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasExternalEndpointDatadogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasExternalEndpointDatadogEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasExternalEndpointDatadogEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{endpoint-id}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasExternalEndpointDatadogEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasExternalEndpointDatadogEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-datadog'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasExternalEndpointDatadogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasExternalEndpointDatadogEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLoadBalancerIdServiceMutationKey() {
  return ['load-balancer', '/load-balancer/{id}/service', 'POST'] as const
}

export function getPostLoadBalancerIdServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['load-balancer']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoadBalancerIdServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'](params).service.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLoadBalancerIdService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLoadBalancerIdServiceMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSshKeyQueryKey() {
  return ['ssh-key', '/ssh-key'] as const
}

export function getSshKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['ssh-key']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSshKeyQueryKey>
  >({
    queryKey: getSshKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ssh-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSshKey<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSshKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ssh-key']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSshKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSshKeyMutationKey() {
  return ['ssh-key', '/ssh-key', 'POST'] as const
}

export function getPostSshKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['ssh-key']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['ssh-key']['post']>[0]
      options?: Parameters<(typeof client)['ssh-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSshKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ssh-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSshKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<(typeof client)['ssh-key']['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<(typeof client)['ssh-key']['post']>[0]
            options?: Parameters<(typeof client)['ssh-key']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSshKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasClickhouseServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
) {
  return [
    'dbaas-clickhouse',
    '/dbaas-clickhouse/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasClickhouseServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-clickhouse']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasClickhouseServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasClickhouseServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-clickhouse'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasClickhouseServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-clickhouse']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-clickhouse']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasClickhouseServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['dbaas-clickhouse']>['user']
      >['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasClickhouseServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSksClusterQueryKey() {
  return ['sks-cluster', '/sks-cluster'] as const
}

export function getSksClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['sks-cluster']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSksClusterQueryKey>
  >({
    queryKey: getSksClusterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-cluster'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSksCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksClusterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sks-cluster']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSksClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSksClusterMutationKey() {
  return ['sks-cluster', '/sks-cluster', 'POST'] as const
}

export function getPostSksClusterMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sks-cluster']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['sks-cluster']['post']>[0]
      options?: Parameters<(typeof client)['sks-cluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSksClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSksCluster<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sks-cluster']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sks-cluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['sks-cluster']['post']>[0]
            options?: Parameters<(typeof client)['sks-cluster']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSksClusterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasExternalEndpointPrometheusNameMutationKey() {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{name}',
    'POST',
  ] as const
}

export function getPostDbaasExternalEndpointPrometheusNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasExternalEndpointPrometheusNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-prometheus'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasExternalEndpointPrometheusName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasExternalEndpointPrometheusNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConsoleIdQueryKey(params: Parameters<typeof client.console>[0]) {
  return ['console', '/console/{id}', params] as const
}

export function getConsoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.console>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.console>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.console>[0],
  options?: Parameters<ReturnType<typeof client.console>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.console>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConsoleIdQueryKey>
  >({
    queryKey: getConsoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .console(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConsoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.console>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.console>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.console>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.console>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConsoleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.console>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConsoleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDbaasIntegrationIdQueryKey(
  params: Parameters<(typeof client)['dbaas-integration']>[0],
) {
  return ['dbaas-integration', '/dbaas-integration/{id}', params] as const
}

export function getDbaasIntegrationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-integration']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasIntegrationIdQueryKey>
  >({
    queryKey: getDbaasIntegrationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-integration'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasIntegrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-integration']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasIntegrationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasIntegrationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasIntegrationIdMutationKey() {
  return ['dbaas-integration', '/dbaas-integration/{id}', 'PUT'] as const
}

export function getPutDbaasIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-integration']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-integration'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-integration']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasIntegrationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasIntegrationIdMutationKey() {
  return ['dbaas-integration', '/dbaas-integration/{id}', 'DELETE'] as const
}

export function getDeleteDbaasIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-integration']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-integration'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-integration']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasIntegrationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSksClusterIdQueryKey(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return ['sks-cluster', '/sks-cluster/{id}', params] as const
}

export function getSksClusterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSksClusterIdQueryKey>
  >({
    queryKey: getSksClusterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-cluster'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSksClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksClusterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSksClusterIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSksClusterIdMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}', 'PUT'] as const
}

export function getPutSksClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSksClusterIdMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}', 'DELETE'] as const
}

export function getDeleteSksClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSksClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSksClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSksClusterIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQuotaQueryKey() {
  return ['quota', '/quota'] as const
}

export function getQuotaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quota.get>>['error'], null>,
>(options?: Parameters<typeof client.quota.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotaQueryKey>
  >({
    queryKey: getQuotaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quota.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuota<
  TData = Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quota.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQuotaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quota.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuotaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeQueryKey(
  params: Parameters<(typeof client)['dbaas-integration-settings']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-integration-settings']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>[0],
) {
  return [
    'dbaas-integration-settings',
    '/dbaas-integration-settings/{integration-type}/{source-type}/{dest-type}',
    params,
    params2,
    params3,
  ] as const
}

export function getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-integration-settings']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-integration-settings']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeQueryKey>
  >({
    queryKey: getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-integration-settings'](params)(params2)(
        params3,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-integration-settings']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-integration-settings']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDbaasThanosServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['user']>[0],
) {
  return [
    'dbaas-thanos',
    '/dbaas-thanos/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasThanosServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-thanos']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasThanosServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasThanosServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-thanos'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasThanosServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-thanos']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-thanos']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-thanos']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasThanosServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasThanosServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDbaasClickhouseServiceNameUserUserUuidMutationKey() {
  return [
    'dbaas-clickhouse',
    '/dbaas-clickhouse/{service-name}/user/{user-uuid}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasClickhouseServiceNameUserUserUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasClickhouseServiceNameUserUserUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params)
        .user(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasClickhouseServiceNameUserUserUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasClickhouseServiceNameUserUserUuidMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasSettingsPgQueryKey() {
  return ['dbaas-settings-pg', '/dbaas-settings-pg'] as const
}

export function getDbaasSettingsPgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['dbaas-settings-pg']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsPgQueryKey>
  >({
    queryKey: getDbaasSettingsPgQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-pg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsPg<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsPgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-pg']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsPgQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getElasticIpIdQueryKey(params: Parameters<(typeof client)['elastic-ip']>[0]) {
  return ['elastic-ip', '/elastic-ip/{id}', params] as const
}

export function getElasticIpIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['elastic-ip']>[0],
  options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getElasticIpIdQueryKey>
  >({
    queryKey: getElasticIpIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['elastic-ip'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createElasticIpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['elastic-ip']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getElasticIpIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getElasticIpIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutElasticIpIdMutationKey() {
  return ['elastic-ip', '/elastic-ip/{id}', 'PUT'] as const
}

export function getPutElasticIpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['elastic-ip']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutElasticIpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['elastic-ip'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['elastic-ip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutElasticIpIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteElasticIpIdMutationKey() {
  return ['elastic-ip', '/elastic-ip/{id}', 'DELETE'] as const
}

export function getDeleteElasticIpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['elastic-ip']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteElasticIpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['elastic-ip'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['elastic-ip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteElasticIpIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSksClusterIdInspectionQueryKey(
  params: Parameters<(typeof client)['sks-cluster']>[0],
) {
  return ['sks-cluster', '/sks-cluster/{id}/inspection', params] as const
}

export function getSksClusterIdInspectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSksClusterIdInspectionQueryKey>
  >({
    queryKey: getSksClusterIdInspectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-cluster'](params).inspection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSksClusterIdInspection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksClusterIdInspectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSksClusterIdInspectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDbaasValkeyNameQueryKey(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', params] as const
}

export function getDbaasValkeyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasValkeyNameQueryKey>
  >({
    queryKey: getDbaasValkeyNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-valkey'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasValkeyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasValkeyNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasValkeyNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasValkeyNameMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', 'PUT'] as const
}

export function getPutDbaasValkeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasValkeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasValkeyNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasValkeyNameMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', 'POST'] as const
}

export function getPostDbaasValkeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasValkeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasValkeyNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasValkeyNameMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', 'DELETE'] as const
}

export function getDeleteDbaasValkeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasValkeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasValkeyNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstanceIdQueryKey(params: Parameters<typeof client.instance>[0]) {
  return ['instance', '/instance/{id}', params] as const
}

export function getInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceIdQueryKey>
  >({
    queryKey: getInstanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.instance>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstanceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutInstanceIdMutationKey() {
  return ['instance', '/instance/{id}', 'PUT'] as const
}

export function getPutInstanceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instance>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.instance>['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInstanceIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteInstanceIdMutationKey() {
  return ['instance', '/instance/{id}', 'DELETE'] as const
}

export function getDeleteInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instance>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstanceIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasMysqlNameMigrationStopMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}/migration/stop', 'POST'] as const
}

export function getPostDbaasMysqlNameMigrationStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasMysqlNameMigrationStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).migration.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasMysqlNameMigrationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasMysqlNameMigrationStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVpcVpcIdSubnetIdQueryKey(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return ['vpc', '/vpc/{vpc-id}/subnet/{id}', params, params2] as const
}

export function getVpcVpcIdSubnetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVpcVpcIdSubnetIdQueryKey>
  >({
    queryKey: getVpcVpcIdSubnetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vpc(params)
        .subnet(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVpcVpcIdSubnetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVpcVpcIdSubnetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVpcVpcIdSubnetIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutVpcVpcIdSubnetIdMutationKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{id}', 'PUT'] as const
}

export function getPutVpcVpcIdSubnetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVpcVpcIdSubnetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).subnet(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVpcVpcIdSubnetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutVpcVpcIdSubnetIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVpcVpcIdSubnetIdMutationKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{id}', 'DELETE'] as const
}

export function getDeleteVpcVpcIdSubnetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVpcVpcIdSubnetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).subnet(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVpcVpcIdSubnetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVpcVpcIdSubnetIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalEndpointsQueryKey() {
  return ['dbaas-external-endpoints', '/dbaas-external-endpoints'] as const
}

export function getDbaasExternalEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-external-endpoints']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalEndpointsQueryKey>
  >({
    queryKey: getDbaasExternalEndpointsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-endpoints'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalEndpoints<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalEndpointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-external-endpoints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasExternalEndpointsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasKafkaNameMaintenanceStartMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasKafkaNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasKafkaNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasKafkaNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasKafkaNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSksClusterIdRotateCcmCredentialsMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-ccm-credentials', 'PUT'] as const
}

export function getPutSksClusterIdRotateCcmCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdRotateCcmCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)['rotate-ccm-credentials'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdRotateCcmCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdRotateCcmCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
    'PUT',
  ] as const
}

export function getPutDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)
        ['connection-pool'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasPostgresServiceNameConnectionPoolConnectionPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)
        ['connection-pool'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKmsKeyQueryKey() {
  return ['kms-key', '/kms-key'] as const
}

export function getKmsKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['kms-key']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['kms-key']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKmsKeyQueryKey>
  >({
    queryKey: getKmsKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['kms-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKmsKey<
  TData = Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['kms-key']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKmsKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['kms-key']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKmsKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostKmsKeyMutationKey() {
  return ['kms-key', '/kms-key', 'POST'] as const
}

export function getPostKmsKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kms-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['kms-key']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['kms-key']['post']>[0]
      options?: Parameters<(typeof client)['kms-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kms-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<(typeof client)['kms-key']['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<(typeof client)['kms-key']['post']>[0]
            options?: Parameters<(typeof client)['kms-key']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasThanosNameQueryKey(params: Parameters<(typeof client)['dbaas-thanos']>[0]) {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', params] as const
}

export function getDbaasThanosNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasThanosNameQueryKey>
  >({
    queryKey: getDbaasThanosNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-thanos'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasThanosName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasThanosNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasThanosNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasThanosNameMutationKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', 'PUT'] as const
}

export function getPutDbaasThanosNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-thanos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasThanosNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-thanos'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasThanosNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasThanosNameMutationKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', 'POST'] as const
}

export function getPostDbaasThanosNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-thanos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasThanosNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-thanos'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasThanosNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasThanosNameMutationKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', 'DELETE'] as const
}

export function getDeleteDbaasThanosNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-thanos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasThanosNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-thanos'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasThanosNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasMigrationStatusNameQueryKey(
  params: Parameters<(typeof client)['dbaas-migration-status']>[0],
) {
  return ['dbaas-migration-status', '/dbaas-migration-status/{name}', params] as const
}

export function getDbaasMigrationStatusNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-migration-status']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-migration-status']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasMigrationStatusNameQueryKey>
  >({
    queryKey: getDbaasMigrationStatusNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-migration-status'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasMigrationStatusName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-migration-status']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasMigrationStatusNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-migration-status']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasMigrationStatusNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDbaasMysqlServiceNameUserUsernameMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/user/{username}', 'DELETE'] as const
}

export function getDeleteDbaasMysqlServiceNameUserUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasMysqlServiceNameUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params)
        .user(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasMysqlServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasMysqlServiceNameUserUsernameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSksClusterIdGenerateKarpenterNodepoolMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/generate-karpenter-nodepool', 'PUT'] as const
}

export function getPutSksClusterIdGenerateKarpenterNodepoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdGenerateKarpenterNodepoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)[
        'generate-karpenter-nodepool'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdGenerateKarpenterNodepool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdGenerateKarpenterNodepoolMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLoadBalancerIdQueryKey(params: Parameters<(typeof client)['load-balancer']>[0]) {
  return ['load-balancer', '/load-balancer/{id}', params] as const
}

export function getLoadBalancerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  options?: Parameters<ReturnType<(typeof client)['load-balancer']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoadBalancerIdQueryKey>
  >({
    queryKey: getLoadBalancerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['load-balancer'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLoadBalancerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLoadBalancerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['load-balancer']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLoadBalancerIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutLoadBalancerIdMutationKey() {
  return ['load-balancer', '/load-balancer/{id}', 'PUT'] as const
}

export function getPutLoadBalancerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['load-balancer']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoadBalancerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLoadBalancerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLoadBalancerIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLoadBalancerIdMutationKey() {
  return ['load-balancer', '/load-balancer/{id}', 'DELETE'] as const
}

export function getDeleteLoadBalancerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['load-balancer']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoadBalancerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['load-balancer'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLoadBalancerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['load-balancer']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLoadBalancerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasServiceNameMutationKey() {
  return ['dbaas-service', '/dbaas-service/{name}', 'DELETE'] as const
}

export function getDeleteDbaasServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-service']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-service'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-service']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasServiceNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutVpcVpcIdSubnetSubnetIdDetachMutationKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/detach', 'PUT'] as const
}

export function getPutVpcVpcIdSubnetSubnetIdDetachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVpcVpcIdSubnetSubnetIdDetachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).subnet(params2).detach.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVpcVpcIdSubnetSubnetIdDetach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  params2: () => Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutVpcVpcIdSubnetSubnetIdDetachMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasMysqlServiceNameDatabaseMutationKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/database', 'POST'] as const
}

export function getPostDbaasMysqlServiceNameDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasMysqlServiceNameDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-mysql'](params).database.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasMysqlServiceNameDatabase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasMysqlServiceNameDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplateQueryKey(options?: Parameters<typeof client.template.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template', keyArgs] as const
}

export function getTemplateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.template.get>>['error'], null>,
>(options?: Parameters<typeof client.template.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplateQueryKey>
  >({
    queryKey: getTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplate<
  TData = Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.template.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.template.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTemplateMutationKey() {
  return ['template', '/template', 'POST'] as const
}

export function getPostTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.template.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.template.post>[0]
      options?: Parameters<typeof client.template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.template.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.template.post>[0]
            options?: Parameters<typeof client.template.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEnvironmentalImpactReportQueryKey(
  options?: Parameters<(typeof client)['environmental-impact']['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environmental-impact', '/environmental-impact/report', keyArgs] as const
}

export function getEnvironmentalImpactReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['environmental-impact']['report']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentalImpactReportQueryKey>
  >({
    queryKey: getEnvironmentalImpactReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['environmental-impact'].report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironmentalImpactReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentalImpactReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['environmental-impact']['report']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentalImpactReportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDbaasSettingsKafkaQueryKey() {
  return ['dbaas-settings-kafka', '/dbaas-settings-kafka'] as const
}

export function getDbaasSettingsKafkaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-settings-kafka']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsKafkaQueryKey>
  >({
    queryKey: getDbaasSettingsKafkaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-kafka'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsKafka<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsKafkaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-kafka']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsKafkaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDbaasPostgresServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
) {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasPostgresServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-postgres']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasPostgresServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasPostgresServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-postgres'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasPostgresServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-postgres']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasPostgresServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasPostgresServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostIamOrganizationPolicyResetMutationKey() {
  return ['iam-organization-policy:reset', '/iam-organization-policy:reset', 'POST'] as const
}

export function getPostIamOrganizationPolicyResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy:reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['iam-organization-policy:reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[0]
      options?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIamOrganizationPolicyResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['iam-organization-policy:reset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIamOrganizationPolicyReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy:reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['iam-organization-policy:reset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[0]
            options?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIamOrganizationPolicyResetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasSettingsOpensearchQueryKey() {
  return ['dbaas-settings-opensearch', '/dbaas-settings-opensearch'] as const
}

export function getDbaasSettingsOpensearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['dbaas-settings-opensearch']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasSettingsOpensearchQueryKey>
  >({
    queryKey: getDbaasSettingsOpensearchQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-settings-opensearch'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasSettingsOpensearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasSettingsOpensearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dbaas-settings-opensearch']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasSettingsOpensearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasExternalEndpointSourceServiceNameAttachMutationKey() {
  return [
    'dbaas-external-endpoint',
    '/dbaas-external-endpoint/{source-service-name}/attach',
    'PUT',
  ] as const
}

export function getPutDbaasExternalEndpointSourceServiceNameAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasExternalEndpointSourceServiceNameAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint'](params).attach.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasExternalEndpointSourceServiceNameAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasExternalEndpointSourceServiceNameAttachMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdScheduleDeletionMutationKey() {
  return ['kms-key', '/kms-key/{id}/schedule-deletion', 'POST'] as const
}

export function getPostKmsKeyIdScheduleDeletionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdScheduleDeletionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params)['schedule-deletion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdScheduleDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdScheduleDeletionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasGrafanaNameQueryKey(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
) {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', params] as const
}

export function getDbaasGrafanaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasGrafanaNameQueryKey>
  >({
    queryKey: getDbaasGrafanaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-grafana'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasGrafanaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasGrafanaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasGrafanaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasGrafanaNameMutationKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', 'PUT'] as const
}

export function getPutDbaasGrafanaNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-grafana']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasGrafanaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-grafana'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasGrafanaNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasGrafanaNameMutationKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', 'POST'] as const
}

export function getPostDbaasGrafanaNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-grafana']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasGrafanaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-grafana'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasGrafanaNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasGrafanaNameMutationKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', 'DELETE'] as const
}

export function getDeleteDbaasGrafanaNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-grafana']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasGrafanaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-grafana'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasGrafanaNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasExternalEndpointRsyslogEndpointIdQueryKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
) {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    params,
  ] as const
}

export function getDbaasExternalEndpointRsyslogEndpointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasExternalEndpointRsyslogEndpointIdQueryKey>
  >({
    queryKey: getDbaasExternalEndpointRsyslogEndpointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-external-endpoint-rsyslog'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasExternalEndpointRsyslogEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasExternalEndpointRsyslogEndpointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasExternalEndpointRsyslogEndpointIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasExternalEndpointRsyslogEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    'PUT',
  ] as const
}

export function getPutDbaasExternalEndpointRsyslogEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasExternalEndpointRsyslogEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-rsyslog'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasExternalEndpointRsyslogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasExternalEndpointRsyslogEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasExternalEndpointRsyslogEndpointIdMutationKey() {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    'DELETE',
  ] as const
}

export function getDeleteDbaasExternalEndpointRsyslogEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasExternalEndpointRsyslogEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-rsyslog'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasExternalEndpointRsyslogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasExternalEndpointRsyslogEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSksClusterIdGenerateKarpenterExoscaleNodeclassMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/generate-karpenter-exoscale-nodeclass', 'PUT'] as const
}

export function getPutSksClusterIdGenerateKarpenterExoscaleNodeclassMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdGenerateKarpenterExoscaleNodeclassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)[
        'generate-karpenter-exoscale-nodeclass'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdGenerateKarpenterExoscaleNodeclass<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['sks-cluster']
                >['generate-karpenter-exoscale-nodeclass']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['sks-cluster']
              >['generate-karpenter-exoscale-nodeclass']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['sks-cluster']
              >['generate-karpenter-exoscale-nodeclass']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdGenerateKarpenterExoscaleNodeclassMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSksClusterIdNodepoolMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool', 'POST'] as const
}

export function getPostSksClusterIdNodepoolMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSksClusterIdNodepoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params).nodepool.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSksClusterIdNodepool<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSksClusterIdNodepoolMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasExternalEndpointElasticsearchNameMutationKey() {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{name}',
    'POST',
  ] as const
}

export function getPostDbaasExternalEndpointElasticsearchNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasExternalEndpointElasticsearchNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint-elasticsearch'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasExternalEndpointElasticsearchName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasExternalEndpointElasticsearchNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiApiKeyIdRevealQueryKey(params: Parameters<(typeof client.ai)['api-key']>[0]) {
  return ['ai', '/ai/api-key/{id}/reveal', params] as const
}

export function getAiApiKeyIdRevealQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiApiKeyIdRevealQueryKey>
  >({
    queryKey: getAiApiKeyIdRevealQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai['api-key'](params).reveal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiApiKeyIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ai)['api-key']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiApiKeyIdRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiApiKeyIdRevealQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasOpensearchNameMaintenanceStartMutationKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasOpensearchNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasOpensearchNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasOpensearchNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasOpensearchNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasKafkaNameAclConfigQueryKey(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
) {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/acl-config', params] as const
}

export function getDbaasKafkaNameAclConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasKafkaNameAclConfigQueryKey>
  >({
    queryKey: getDbaasKafkaNameAclConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-kafka'](params)['acl-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasKafkaNameAclConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasKafkaNameAclConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasKafkaNameAclConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasKafkaServiceNameUserUsernamePasswordResetMutationKey() {
  return [
    'dbaas-kafka',
    '/dbaas-kafka/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function getPutDbaasKafkaServiceNameUserUsernamePasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasKafkaServiceNameUserUsernamePasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params)
        .user(params2)
        .password.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasKafkaServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-kafka']>['user']
                >['password']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['user']
              >['password']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['user']
              >['password']['reset']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasKafkaServiceNameUserUsernamePasswordResetMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiApiKeyQueryKey() {
  return ['ai', '/ai/api-key'] as const
}

export function getAiApiKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.ai)['api-key']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiApiKeyQueryKey>
  >({
    queryKey: getAiApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai['api-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiApiKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ai)['api-key']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAiApiKeyMutationKey() {
  return ['ai', '/ai/api-key', 'POST'] as const
}

export function getPostAiApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.ai)['api-key']['post']>[0]
      options?: Parameters<(typeof client.ai)['api-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai['api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ai)['api-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ai)['api-key']['post']>[0]
            options?: Parameters<(typeof client.ai)['api-key']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdReEncryptMutationKey() {
  return ['kms-key', '/kms-key/{id}/re-encrypt', 'POST'] as const
}

export function getPostKmsKeyIdReEncryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdReEncryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params)['re-encrypt'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdReEncrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdReEncryptMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasOpensearchServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
) {
  return [
    'dbaas-opensearch',
    '/dbaas-opensearch/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasOpensearchServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-opensearch']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasOpensearchServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasOpensearchServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-opensearch'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasOpensearchServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-opensearch']>['user']
        >['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-opensearch']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasOpensearchServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['dbaas-opensearch']>['user']
      >['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasOpensearchServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasValkeyNameMaintenanceStartMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasValkeyNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasValkeyNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasValkeyNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasValkeyNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasOpensearchNameQueryKey(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
) {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', params] as const
}

export function getDbaasOpensearchNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasOpensearchNameQueryKey>
  >({
    queryKey: getDbaasOpensearchNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-opensearch'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasOpensearchName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasOpensearchNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasOpensearchNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDbaasOpensearchNameMutationKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', 'PUT'] as const
}

export function getPutDbaasOpensearchNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasOpensearchNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasOpensearchNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasOpensearchNameMutationKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', 'POST'] as const
}

export function getPostDbaasOpensearchNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasOpensearchNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasOpensearchNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasOpensearchNameMutationKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', 'DELETE'] as const
}

export function getDeleteDbaasOpensearchNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-opensearch']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasOpensearchNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-opensearch'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasOpensearchNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasExternalEndpointSourceServiceNameDetachMutationKey() {
  return [
    'dbaas-external-endpoint',
    '/dbaas-external-endpoint/{source-service-name}/detach',
    'PUT',
  ] as const
}

export function getPutDbaasExternalEndpointSourceServiceNameDetachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-external-endpoint']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasExternalEndpointSourceServiceNameDetachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-external-endpoint'](params).detach.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasExternalEndpointSourceServiceNameDetach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-external-endpoint']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasExternalEndpointSourceServiceNameDetachMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasValkeyServiceNameUserUsernamePasswordRevealQueryKey(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
) {
  return [
    'dbaas-valkey',
    '/dbaas-valkey/{service-name}/user/{username}/password/reveal',
    params,
    params2,
  ] as const
}

export function getDbaasValkeyServiceNameUserUsernamePasswordRevealQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-valkey']>['user']
          >['password']['reveal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasValkeyServiceNameUserUsernamePasswordRevealQueryKey>
  >({
    queryKey: getDbaasValkeyServiceNameUserUsernamePasswordRevealQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-valkey'](params)
        .user(params2)
        .password.reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasValkeyServiceNameUserUsernamePasswordReveal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-valkey']>['user']
                >['password']['reveal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasValkeyServiceNameUserUsernamePasswordRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasValkeyServiceNameUserUsernamePasswordRevealQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAiQuotaQueryKey() {
  return ['ai', '/ai/quota'] as const
}

export function getAiQuotaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.quota.get>>['error'], null>,
>(options?: Parameters<typeof client.ai.quota.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiQuotaQueryKey>
  >({
    queryKey: getAiQuotaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai.quota.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiQuota<
  TData = Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.quota.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAiQuotaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.quota.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiQuotaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDbaasPostgresNameQueryKey(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
) {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', params] as const
}

export function getDbaasPostgresNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasPostgresNameQueryKey>
  >({
    queryKey: getDbaasPostgresNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-postgres'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasPostgresName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasPostgresNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDbaasPostgresNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDbaasPostgresNameMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', 'PUT'] as const
}

export function getPutDbaasPostgresNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasPostgresNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasPostgresNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasPostgresNameMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', 'POST'] as const
}

export function getPostDbaasPostgresNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasPostgresNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasPostgresNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasPostgresNameMutationKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', 'DELETE'] as const
}

export function getDeleteDbaasPostgresNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-postgres']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasPostgresNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasPostgresNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasValkeyServiceNameUserQueryKey(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
) {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user', params] as const
}

export function getDbaasValkeyServiceNameUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasValkeyServiceNameUserQueryKey>
  >({
    queryKey: getDbaasValkeyServiceNameUserQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-valkey'](params).user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasValkeyServiceNameUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasValkeyServiceNameUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasValkeyServiceNameUserQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDbaasValkeyServiceNameUserMutationKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user', 'POST'] as const
}

export function getPostDbaasValkeyServiceNameUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasValkeyServiceNameUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-valkey'](params).user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasValkeyServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasValkeyServiceNameUserMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSksClusterIdRotateKarpenterCredentialsMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-karpenter-credentials', 'PUT'] as const
}

export function getPutSksClusterIdRotateKarpenterCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdRotateKarpenterCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)[
        'rotate-karpenter-credentials'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdRotateKarpenterCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdRotateKarpenterCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDbaasIntegrationMutationKey() {
  return ['dbaas-integration', '/dbaas-integration', 'POST'] as const
}

export function getPostDbaasIntegrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-integration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-integration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['dbaas-integration']['post']>[0]
      options?: Parameters<(typeof client)['dbaas-integration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbaasIntegrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-integration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDbaasIntegration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-integration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dbaas-integration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['dbaas-integration']['post']>[0]
            options?: Parameters<(typeof client)['dbaas-integration']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDbaasIntegrationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbaasTaskServiceIdQueryKey(
  params: Parameters<(typeof client)['dbaas-task']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-task']>>[0],
) {
  return ['dbaas-task', '/dbaas-task/{service}/{id}', params, params2] as const
}

export function getDbaasTaskServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-task']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-task']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDbaasTaskServiceIdQueryKey>
  >({
    queryKey: getDbaasTaskServiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dbaas-task'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDbaasTaskServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dbaas-task']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-task']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDbaasTaskServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDbaasTaskServiceIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSosBucketPresignedUrlQueryKey(
  params: Parameters<typeof client.sos>[0],
  options?: Parameters<ReturnType<typeof client.sos>['presigned-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sos', '/sos/{bucket}/presigned-url', params, keyArgs] as const
}

export function getSosBucketPresignedUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sos>[0],
  options?: Parameters<ReturnType<typeof client.sos>['presigned-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSosBucketPresignedUrlQueryKey>
  >({
    queryKey: getSosBucketPresignedUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sos(params)
        ['presigned-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSosBucketPresignedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSosBucketPresignedUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sos>['presigned-url']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSosBucketPresignedUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSksClusterIdRotateOperatorsCaMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-operators-ca', 'PUT'] as const
}

export function getPutSksClusterIdRotateOperatorsCaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdRotateOperatorsCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params)['rotate-operators-ca'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdRotateOperatorsCa<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdRotateOperatorsCaMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiDeploymentIdApiKeyQueryKey(
  params: Parameters<typeof client.ai.deployment>[0],
) {
  return ['ai', '/ai/deployment/{id}/api-key', params] as const
}

export function getAiDeploymentIdApiKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: Parameters<ReturnType<typeof client.ai.deployment>['api-key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiDeploymentIdApiKeyQueryKey>
  >({
    queryKey: getAiDeploymentIdApiKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai
        .deployment(params)
        ['api-key'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAiDeploymentIdApiKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ai.deployment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiDeploymentIdApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.deployment>['api-key']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAiDeploymentIdApiKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAntiAffinityGroupIdQueryKey(
  params: Parameters<(typeof client)['anti-affinity-group']>[0],
) {
  return ['anti-affinity-group', '/anti-affinity-group/{id}', params] as const
}

export function getAntiAffinityGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['anti-affinity-group']>[0],
  options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAntiAffinityGroupIdQueryKey>
  >({
    queryKey: getAntiAffinityGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['anti-affinity-group'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAntiAffinityGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['anti-affinity-group']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAntiAffinityGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAntiAffinityGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAntiAffinityGroupIdMutationKey() {
  return ['anti-affinity-group', '/anti-affinity-group/{id}', 'DELETE'] as const
}

export function getDeleteAntiAffinityGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['anti-affinity-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAntiAffinityGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['anti-affinity-group'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAntiAffinityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['anti-affinity-group']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAntiAffinityGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdReplicateMutationKey() {
  return ['kms-key', '/kms-key/{id}/replicate', 'POST'] as const
}

export function getPostKmsKeyIdReplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['replicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['replicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdReplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params).replicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdReplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['replicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['replicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdReplicateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSksClusterVersionQueryKey(
  options?: Parameters<(typeof client)['sks-cluster-version']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sks-cluster-version', '/sks-cluster-version', keyArgs] as const
}

export function getSksClusterVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['sks-cluster-version']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSksClusterVersionQueryKey>
  >({
    queryKey: getSksClusterVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sks-cluster-version'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSksClusterVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSksClusterVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sks-cluster-version']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSksClusterVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInstanceQueryKey(options?: Parameters<typeof client.instance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance', keyArgs] as const
}

export function getInstanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: Parameters<typeof client.instance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceQueryKey>
  >({
    queryKey: getInstanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstance<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInstanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostInstanceMutationKey() {
  return ['instance', '/instance', 'POST'] as const
}

export function getPostInstanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.instance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.instance.post>[0]
      options?: Parameters<typeof client.instance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.instance.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.instance.post>[0]
            options?: Parameters<typeof client.instance.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIamRoleQueryKey() {
  return ['iam-role', '/iam-role'] as const
}

export function getIamRoleQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['iam-role']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['iam-role']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIamRoleQueryKey>
  >({
    queryKey: getIamRoleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['iam-role'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIamRole<
  TData = Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['iam-role']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIamRoleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['iam-role']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIamRoleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIamRoleMutationKey() {
  return ['iam-role', '/iam-role', 'POST'] as const
}

export function getPostIamRoleMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['iam-role']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['iam-role']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['iam-role']['post']>[0]
      options?: Parameters<(typeof client)['iam-role']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIamRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['iam-role'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIamRole<
  TError = Exclude<Awaited<ReturnType<(typeof client)['iam-role']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['iam-role']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['iam-role']['post']>[0]
            options?: Parameters<(typeof client)['iam-role']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIamRoleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePrivateNetworkIdFieldMutationKey() {
  return ['private-network', '/private-network/{id}/{field}', 'DELETE'] as const
}

export function getDeletePrivateNetworkIdFieldMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['private-network']>[0],
  params2: Parameters<ReturnType<(typeof client)['private-network']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrivateNetworkIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['private-network'](params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePrivateNetworkIdField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['private-network']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['private-network']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['private-network']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['private-network']>>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePrivateNetworkIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserMutationKey() {
  return ['user', '/user', 'POST'] as const
}

export function getPostUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.post>[0]
            options?: Parameters<typeof client.user.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasClickhouseNameMaintenanceStartMutationKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}/maintenance/start', 'PUT'] as const
}

export function getPutDbaasClickhouseNameMaintenanceStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dbaas-clickhouse']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasClickhouseNameMaintenanceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-clickhouse'](params).maintenance.start.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasClickhouseNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasClickhouseNameMaintenanceStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiDeploymentIdLogsQueryKey(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: Parameters<ReturnType<typeof client.ai.deployment>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/deployment/{id}/logs', params, keyArgs] as const
}

export function getAiDeploymentIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: Parameters<ReturnType<typeof client.ai.deployment>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiDeploymentIdLogsQueryKey>
  >({
    queryKey: getAiDeploymentIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai
        .deployment(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAiDeploymentIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ai.deployment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiDeploymentIdLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.deployment>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAiDeploymentIdLogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSksClusterIdUpgradeMutationKey() {
  return ['sks-cluster', '/sks-cluster/{id}/upgrade', 'PUT'] as const
}

export function getPutSksClusterIdUpgradeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSksClusterIdUpgradeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sks-cluster'](params).upgrade.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSksClusterIdUpgrade<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sks-cluster']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSksClusterIdUpgradeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdCancelDeletionMutationKey() {
  return ['kms-key', '/kms-key/{id}/cancel-deletion', 'POST'] as const
}

export function getPostKmsKeyIdCancelDeletionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdCancelDeletionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params)['cancel-deletion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdCancelDeletion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdCancelDeletionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKmsKeyIdGenerateDataKeyMutationKey() {
  return ['kms-key', '/kms-key/{id}/generate-data-key', 'POST'] as const
}

export function getPostKmsKeyIdGenerateDataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['kms-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKmsKeyIdGenerateDataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kms-key'](params)['generate-data-key'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostKmsKeyIdGenerateDataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['kms-key']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKmsKeyIdGenerateDataKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVpcIdQueryKey(params: Parameters<typeof client.vpc>[0]) {
  return ['vpc', '/vpc/{id}', params] as const
}

export function getVpcIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: Parameters<ReturnType<typeof client.vpc>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVpcIdQueryKey>
  >({
    queryKey: getVpcIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vpc(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVpcId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.vpc>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVpcIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vpc>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVpcIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutVpcIdMutationKey() {
  return ['vpc', '/vpc/{id}', 'PUT'] as const
}

export function getPutVpcIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vpc>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vpc>['put']>[0]
      options?: Parameters<ReturnType<typeof client.vpc>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVpcIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVpcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpc>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.vpc>['put']>[0]
            options?: Parameters<ReturnType<typeof client.vpc>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutVpcIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVpcIdMutationKey() {
  return ['vpc', '/vpc/{id}', 'DELETE'] as const
}

export function getDeleteVpcIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vpc>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vpc>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.vpc>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVpcIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpc(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVpcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpc>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpc>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.vpc>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.vpc>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVpcIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockStorageQueryKey(
  options?: Parameters<(typeof client)['block-storage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['block-storage', '/block-storage', keyArgs] as const
}

export function getBlockStorageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['block-storage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['block-storage']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['block-storage']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['block-storage']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlockStorageQueryKey>
  >({
    queryKey: getBlockStorageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['block-storage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBlockStorage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['block-storage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['block-storage']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['block-storage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockStorageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['block-storage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlockStorageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBlockStorageMutationKey() {
  return ['block-storage', '/block-storage', 'POST'] as const
}

export function getPostBlockStorageMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['block-storage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['block-storage']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['block-storage']['post']>[0]
      options?: Parameters<(typeof client)['block-storage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBlockStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['block-storage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBlockStorage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['block-storage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['block-storage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['block-storage']['post']>[0]
            options?: Parameters<(typeof client)['block-storage']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBlockStorageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDbaasKafkaNameTopicAclConfigAclIdMutationKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/topic/acl-config/{acl-id}', 'DELETE'] as const
}

export function getDeleteDbaasKafkaNameTopicAclConfigAclIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbaasKafkaNameTopicAclConfigAclIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-kafka'](params)
        .topic['acl-config'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDbaasKafkaNameTopicAclConfigAclId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDbaasKafkaNameTopicAclConfigAclIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDbaasPostgresServiceNameUserUsernamePasswordResetMutationKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function getPutDbaasPostgresServiceNameUserUsernamePasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['dbaas-postgres']>['user']
          >['password']['reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDbaasPostgresServiceNameUserUsernamePasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dbaas-postgres'](params)
        .user(params2)
        .password.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDbaasPostgresServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['dbaas-postgres']>['user']
        >['password']['reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['dbaas-postgres']>['user']
                >['password']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-postgres']>['user']
              >['password']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['dbaas-postgres']>['user']
              >['password']['reset']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDbaasPostgresServiceNameUserUsernamePasswordResetMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
