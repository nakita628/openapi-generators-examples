import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetLoadBalancerIdServiceServiceIdKey(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
) {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}', params, params2] as const
}

export function useGetLoadBalancerIdServiceServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoadBalancerIdServiceServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['load-balancer'](params)
          .service(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoadBalancerIdServiceServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoadBalancerIdServiceServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['load-balancer'](params)
          .service(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLoadBalancerIdServiceServiceIdKey() {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}', 'PUT'] as const
}

export function usePutLoadBalancerIdServiceServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLoadBalancerIdServiceServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'](params)
          .service(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoadBalancerIdServiceServiceIdKey() {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}', 'DELETE'] as const
}

export function useDeleteLoadBalancerIdServiceServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoadBalancerIdServiceServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'](params)
          .service(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalEndpointOpensearchEndpointIdKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
) {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    params,
  ] as const
}

export function useGetDbaasExternalEndpointOpensearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointOpensearchEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-opensearch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalEndpointOpensearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointOpensearchEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-opensearch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasExternalEndpointOpensearchEndpointIdKey() {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    'PUT',
  ] as const
}

export function usePutDbaasExternalEndpointOpensearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasExternalEndpointOpensearchEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-opensearch'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasExternalEndpointOpensearchEndpointIdKey() {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasExternalEndpointOpensearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasExternalEndpointOpensearchEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-opensearch'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasOpensearchNameAclConfigKey(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
) {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}/acl-config', params] as const
}

export function useGetDbaasOpensearchNameAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasOpensearchNameAclConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-opensearch'](params)['acl-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasOpensearchNameAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasOpensearchNameAclConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-opensearch'](params)['acl-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasOpensearchNameAclConfigKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}/acl-config', 'PUT'] as const
}

export function usePutDbaasOpensearchNameAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasOpensearchNameAclConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['acl-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params)['acl-config'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasValkeyNameMigrationStopKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}/migration/stop', 'POST'] as const
}

export function usePostDbaasValkeyNameMigrationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasValkeyNameMigrationStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['migration']['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params).migration.stop.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReverseDnsElasticIpIdKey(
  params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
) {
  return ['reverse-dns', '/reverse-dns/elastic-ip/{id}', params] as const
}

export function useGetReverseDnsElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReverseDnsElasticIpIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reverse-dns']['elastic-ip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReverseDnsElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReverseDnsElasticIpIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reverse-dns']['elastic-ip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReverseDnsElasticIpIdKey() {
  return ['reverse-dns', '/reverse-dns/elastic-ip/{id}', 'POST'] as const
}

export function usePostReverseDnsElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReverseDnsElasticIpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['reverse-dns']
          ['elastic-ip'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteReverseDnsElasticIpIdKey() {
  return ['reverse-dns', '/reverse-dns/elastic-ip/{id}', 'DELETE'] as const
}

export function useDeleteReverseDnsElasticIpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['elastic-ip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReverseDnsElasticIpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['reverse-dns']['elastic-ip']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['reverse-dns']
          ['elastic-ip'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAntiAffinityGroupKey() {
  return ['anti-affinity-group', '/anti-affinity-group'] as const
}

export function useGetAntiAffinityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['anti-affinity-group']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAntiAffinityGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['anti-affinity-group'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAntiAffinityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['anti-affinity-group']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAntiAffinityGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['anti-affinity-group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['anti-affinity-group'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAntiAffinityGroupKey() {
  return ['anti-affinity-group', '/anti-affinity-group', 'POST'] as const
}

export function usePostAntiAffinityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['anti-affinity-group']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['anti-affinity-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['anti-affinity-group']['post']>[0]
      options?: Parameters<(typeof client)['anti-affinity-group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAntiAffinityGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['anti-affinity-group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['anti-affinity-group']['post']>[0]
        options?: Parameters<(typeof client)['anti-affinity-group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['anti-affinity-group']['post']>[0]
            options?: Parameters<(typeof client)['anti-affinity-group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['anti-affinity-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageReportKey(
  options?: Parameters<(typeof client)['usage-report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usage-report', '/usage-report', keyArgs] as const
}

export function useGetUsageReport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['usage-report']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['usage-report']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['usage-report']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['usage-report']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usage-report'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageReport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['usage-report']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['usage-report']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['usage-report']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['usage-report']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usage-report'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventKey(options?: Parameters<typeof client.event.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event', '/event', keyArgs] as const
}

export function useGetEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.event.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.event.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.event.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.event.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSecurityGroupIdRulesRuleIdKey() {
  return ['security-group', '/security-group/{id}/rules/{rule-id}', 'DELETE'] as const
}

export function useDeleteSecurityGroupIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-group']>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecurityGroupIdRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-group']>['rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['security-group'](params)
          .rules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasGrafanaNameMaintenanceStartKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasGrafanaNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasGrafanaNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-grafana']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-grafana'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdDisableKeyRotationKey() {
  return ['kms-key', '/kms-key/{id}/disable-key-rotation', 'POST'] as const
}

export function usePostKmsKeyIdDisableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdDisableKeyRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['disable-key-rotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params)['disable-key-rotation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasPostgresServiceUpgradeCheckKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service}/upgrade-check', 'POST'] as const
}

export function usePostDbaasPostgresServiceUpgradeCheck<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasPostgresServiceUpgradeCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['upgrade-check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)['upgrade-check'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasMysqlServiceNameUserUsernamePasswordResetKey() {
  return [
    'dbaas-mysql',
    '/dbaas-mysql/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function usePutDbaasMysqlServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasMysqlServiceNameUserUsernamePasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reset']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params)
          .user(params2)
          .password.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiHelpInferenceEngineParametersKey(
  options?: Parameters<(typeof client.ai.help)['inference-engine-parameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/help/inference-engine-parameters', keyArgs] as const
}

export function useGetAiHelpInferenceEngineParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ai.help)['inference-engine-parameters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiHelpInferenceEngineParametersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ai.help['inference-engine-parameters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiHelpInferenceEngineParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ai.help)['inference-engine-parameters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiHelpInferenceEngineParametersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ai.help)['inference-engine-parameters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ai.help['inference-engine-parameters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoadBalancerKey() {
  return ['load-balancer', '/load-balancer'] as const
}

export function useGetLoadBalancer<
  TError = Exclude<Awaited<ReturnType<(typeof client)['load-balancer']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['load-balancer']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['load-balancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLoadBalancerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['load-balancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['load-balancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoadBalancer<
  TError = Exclude<Awaited<ReturnType<(typeof client)['load-balancer']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['load-balancer']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['load-balancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLoadBalancerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['load-balancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['load-balancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoadBalancerKey() {
  return ['load-balancer', '/load-balancer', 'POST'] as const
}

export function usePostLoadBalancer<
  TError = Exclude<Awaited<ReturnType<(typeof client)['load-balancer']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['load-balancer']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['load-balancer']['post']>[0]
      options?: Parameters<(typeof client)['load-balancer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['load-balancer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['load-balancer']['post']>[0]
        options?: Parameters<(typeof client)['load-balancer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['load-balancer']['post']>[0]
            options?: Parameters<(typeof client)['load-balancer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecurityGroupKey(
  options?: Parameters<(typeof client)['security-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['security-group', '/security-group', keyArgs] as const
}

export function useGetSecurityGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-group']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['security-group']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['security-group']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['security-group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-group'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-group']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['security-group']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['security-group']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['security-group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-group'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecurityGroupKey() {
  return ['security-group', '/security-group', 'POST'] as const
}

export function usePostSecurityGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-group']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['security-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['security-group']['post']>[0]
      options?: Parameters<(typeof client)['security-group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecurityGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['security-group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['security-group']['post']>[0]
        options?: Parameters<(typeof client)['security-group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['security-group']['post']>[0]
            options?: Parameters<(typeof client)['security-group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['security-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasPostgresServiceNameConnectionPoolKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/connection-pool', 'POST'] as const
}

export function usePostDbaasPostgresServiceNameConnectionPool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasPostgresServiceNameConnectionPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)['connection-pool'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasMysqlNameKey(params: Parameters<(typeof client)['dbaas-mysql']>[0]) {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', params] as const
}

export function useGetDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasMysqlNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-mysql'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasMysqlNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-mysql'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasMysqlNameKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', 'PUT'] as const
}

export function usePutDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasMysqlNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasMysqlNameKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', 'POST'] as const
}

export function usePostDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasMysqlNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasMysqlNameKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}', 'DELETE'] as const
}

export function useDeleteDbaasMysqlName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasMysqlNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIamRoleIdAssumeKey() {
  return ['iam-role', '/iam-role/{id}/assume', 'POST'] as const
}

export function usePostIamRoleIdAssume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['assume']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['iam-role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['assume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIamRoleIdAssumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['assume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['iam-role']>['assume']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['iam-role'](params).assume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVpcVpcIdSubnetSubnetIdAttachKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/attach', 'PUT'] as const
}

export function usePutVpcVpcIdSubnetSubnetIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVpcVpcIdSubnetSubnetIdAttachKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['attach']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .vpc(params)
          .subnet(params2)
          .attach.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKmsKeyIdKey(params: Parameters<(typeof client)['kms-key']>[0]) {
  return ['kms-key', '/kms-key/{id}', params] as const
}

export function useGetKmsKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['kms-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKmsKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['kms-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKmsKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['kms-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKmsKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['kms-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasThanosNameMaintenanceStartKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasThanosNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasThanosNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-thanos']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-thanos'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalEndpointElasticsearchEndpointIdKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
) {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    params,
  ] as const
}

export function useGetDbaasExternalEndpointElasticsearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointElasticsearchEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-elasticsearch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalEndpointElasticsearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointElasticsearchEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-elasticsearch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasExternalEndpointElasticsearchEndpointIdKey() {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    'PUT',
  ] as const
}

export function usePutDbaasExternalEndpointElasticsearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasExternalEndpointElasticsearchEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-elasticsearch'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasExternalEndpointElasticsearchEndpointIdKey() {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasExternalEndpointElasticsearchEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasExternalEndpointElasticsearchEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-elasticsearch'](
          params,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiModelKey() {
  return ['ai', '/ai/model'] as const
}

export function useGetAiModel<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.model.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai.model.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiModelKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.model.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiModel<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.model.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai.model.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiModelKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ai.model.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.model.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAiModelKey() {
  return ['ai', '/ai/model', 'POST'] as const
}

export function usePostAiModel<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.model.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.model.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ai.model.post>[0]
      options?: Parameters<typeof client.ai.model.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ai.model.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ai.model.post>[0]
        options?: Parameters<typeof client.ai.model.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ai.model.post>[0]
            options?: Parameters<typeof client.ai.model.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.model.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasMysqlServiceNameUserKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/user', 'POST'] as const
}

export function usePostDbaasMysqlServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasMysqlServiceNameUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasServiceTypeKey() {
  return ['dbaas-service-type', '/dbaas-service-type'] as const
}

export function useGetDbaasServiceType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-service-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasServiceTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-service-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasServiceType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-service-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasServiceTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-service-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-service-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAiDeploymentIdScaleKey() {
  return ['ai', '/ai/deployment/{id}/scale', 'POST'] as const
}

export function usePostAiDeploymentIdScale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['scale']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['scale']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiDeploymentIdScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['scale']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ai.deployment>['scale']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.deployment(params).scale.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceTypeIdKey(params: Parameters<(typeof client)['instance-type']>[0]) {
  return ['instance-type', '/instance-type/{id}', params] as const
}

export function useGetInstanceTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['instance-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['instance-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasClickhouseNameKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', params] as const
}

export function useGetDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasClickhouseNameKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', 'PUT'] as const
}

export function usePutDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasClickhouseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasClickhouseNameKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', 'POST'] as const
}

export function usePostDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasClickhouseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasClickhouseNameKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}', 'DELETE'] as const
}

export function useDeleteDbaasClickhouseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasClickhouseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSksTemplateKubeVersionVariantKey(
  params: Parameters<(typeof client)['sks-template']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-template']>>[0],
) {
  return ['sks-template', '/sks-template/{kube-version}/{variant}', params, params2] as const
}

export function useGetSksTemplateKubeVersionVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-template']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-template']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksTemplateKubeVersionVariantKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-template'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksTemplateKubeVersionVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-template']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-template']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksTemplateKubeVersionVariantKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sks-template']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-template'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasServiceKey() {
  return ['dbaas-service', '/dbaas-service'] as const
}

export function useGetDbaasService<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-service']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasServiceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-service'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasService<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-service']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasServiceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-service']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-service'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetElasticIpKey() {
  return ['elastic-ip', '/elastic-ip'] as const
}

export function useGetElasticIp<
  TError = Exclude<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['elastic-ip']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetElasticIpKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['elastic-ip'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetElasticIp<
  TError = Exclude<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['elastic-ip']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetElasticIpKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['elastic-ip'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostElasticIpKey() {
  return ['elastic-ip', '/elastic-ip', 'POST'] as const
}

export function usePostElasticIp<
  TError = Exclude<Awaited<ReturnType<(typeof client)['elastic-ip']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['elastic-ip']['post']>[0]
      options?: Parameters<(typeof client)['elastic-ip']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostElasticIpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['elastic-ip']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['elastic-ip']['post']>[0]
        options?: Parameters<(typeof client)['elastic-ip']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['elastic-ip']['post']>[0]
            options?: Parameters<(typeof client)['elastic-ip']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['elastic-ip'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetZoneKey() {
  return ['zone', '/zone'] as const
}

export function useGetZone<
  TError = Exclude<Awaited<ReturnType<typeof client.zone.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.zone.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetZoneKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetZone<
  TError = Exclude<Awaited<ReturnType<typeof client.zone.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.zone.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetZoneKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.zone.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstancePoolKey() {
  return ['instance-pool', '/instance-pool'] as const
}

export function useGetInstancePool<
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-pool']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['instance-pool']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['instance-pool']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstancePoolKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['instance-pool']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-pool'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancePool<
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-pool']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['instance-pool']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['instance-pool']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstancePoolKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['instance-pool']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-pool'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstancePoolKey() {
  return ['instance-pool', '/instance-pool', 'POST'] as const
}

export function usePostInstancePool<
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-pool']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['instance-pool']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['instance-pool']['post']>[0]
      options?: Parameters<(typeof client)['instance-pool']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstancePoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['instance-pool']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['instance-pool']['post']>[0]
        options?: Parameters<(typeof client)['instance-pool']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['instance-pool']['post']>[0]
            options?: Parameters<(typeof client)['instance-pool']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['instance-pool'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasExternalEndpointRsyslogNameKey() {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{name}',
    'POST',
  ] as const
}

export function usePostDbaasExternalEndpointRsyslogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasExternalEndpointRsyslogNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-rsyslog'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSksClusterKubeconfigIdKey() {
  return ['sks-cluster-kubeconfig', '/sks-cluster-kubeconfig/{id}', 'POST'] as const
}

export function usePostSksClusterKubeconfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster-kubeconfig']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSksClusterKubeconfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster-kubeconfig']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster-kubeconfig'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsDomainDomainIdRecordKey(
  params: Parameters<(typeof client)['dns-domain']>[0],
) {
  return ['dns-domain', '/dns-domain/{domain-id}/record', params] as const
}

export function useGetDnsDomainDomainIdRecord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainDomainIdRecordKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params).record.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsDomainDomainIdRecord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainDomainIdRecordKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params).record.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsDomainDomainIdRecordKey() {
  return ['dns-domain', '/dns-domain/{domain-id}/record', 'POST'] as const
}

export function usePostDnsDomainDomainIdRecord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDnsDomainDomainIdRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dns-domain']>['record']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dns-domain'](params).record.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasCaCertificateKey() {
  return ['dbaas-ca-certificate', '/dbaas-ca-certificate'] as const
}

export function useGetDbaasCaCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-ca-certificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasCaCertificateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-ca-certificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasCaCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-ca-certificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasCaCertificateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-ca-certificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-ca-certificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasSettingsGrafanaKey() {
  return ['dbaas-settings-grafana', '/dbaas-settings-grafana'] as const
}

export function useGetDbaasSettingsGrafana<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-grafana']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsGrafanaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-grafana'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsGrafana<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-grafana']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsGrafanaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-grafana']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-grafana'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnvironmentalImpactEstimateKey() {
  return ['environmental-impact', '/environmental-impact/estimate', 'POST'] as const
}

export function usePostEnvironmentalImpactEstimate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environmental-impact']['estimate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['environmental-impact']['estimate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[0]
      options?: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnvironmentalImpactEstimateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['environmental-impact']['estimate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[0]
        options?: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[0]
            options?: Parameters<(typeof client)['environmental-impact']['estimate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['environmental-impact'].estimate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeployTargetKey() {
  return ['deploy-target', '/deploy-target'] as const
}

export function useGetDeployTarget<
  TError = Exclude<Awaited<ReturnType<(typeof client)['deploy-target']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['deploy-target']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['deploy-target']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDeployTargetKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['deploy-target']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['deploy-target'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeployTarget<
  TError = Exclude<Awaited<ReturnType<(typeof client)['deploy-target']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['deploy-target']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['deploy-target']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDeployTargetKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['deploy-target']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['deploy-target'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceTypeKey() {
  return ['instance-type', '/instance-type'] as const
}

export function useGetInstanceType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['instance-type']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['instance-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['instance-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['instance-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['instance-type']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['instance-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['instance-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAiDeploymentKey(options?: Parameters<typeof client.ai.deployment.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/deployment', keyArgs] as const
}

export function useGetAiDeployment<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.deployment.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai.deployment.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiDeployment<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.deployment.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai.deployment.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ai.deployment.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAiDeploymentKey() {
  return ['ai', '/ai/deployment', 'POST'] as const
}

export function usePostAiDeployment<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.deployment.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.deployment.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ai.deployment.post>[0]
      options?: Parameters<typeof client.ai.deployment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ai.deployment.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ai.deployment.post>[0]
        options?: Parameters<typeof client.ai.deployment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ai.deployment.post>[0]
            options?: Parameters<typeof client.ai.deployment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.deployment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveBalanceKey() {
  return ['live-balance', '/live-balance'] as const
}

export function useGetLiveBalance<
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-balance']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['live-balance']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['live-balance']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLiveBalanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['live-balance']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['live-balance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveBalance<
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-balance']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['live-balance']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['live-balance']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLiveBalanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['live-balance']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['live-balance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDbaasPostgresServiceNameDatabaseDatabaseNameKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/database/{database-name}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasPostgresServiceNameDatabaseDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasPostgresServiceNameDatabaseDatabaseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)
          .database(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasClickhouseServiceNameRoleKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/role', params] as const
}

export function useGetDbaasClickhouseServiceNameRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameRoleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params).role.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasClickhouseServiceNameRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameRoleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params).role.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKmsKeyIdEnableKey() {
  return ['kms-key', '/kms-key/{id}/enable', 'POST'] as const
}

export function usePostKmsKeyIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params).enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasPostgresNameMigrationStopKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}/migration/stop', 'POST'] as const
}

export function usePostDbaasPostgresNameMigrationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasPostgresNameMigrationStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['migration']['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params).migration.stop.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasKafkaNameKey(params: Parameters<(typeof client)['dbaas-kafka']>[0]) {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', params] as const
}

export function useGetDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-kafka'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-kafka'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasKafkaNameKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', 'PUT'] as const
}

export function usePutDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasKafkaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasKafkaNameKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', 'POST'] as const
}

export function usePostDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasKafkaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasKafkaNameKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}', 'DELETE'] as const
}

export function useDeleteDbaasKafkaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasKafkaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasKafkaNameSchemaRegistryAclConfigKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/schema-registry/acl-config', 'POST'] as const
}

export function usePostDbaasKafkaNameSchemaRegistryAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasKafkaNameSchemaRegistryAclConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params)['schema-registry'][
          'acl-config'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVpcVpcIdRouteKey(params: Parameters<typeof client.vpc>[0]) {
  return ['vpc', '/vpc/{vpc-id}/route', params] as const
}

export function useGetVpcVpcIdRoute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpc>['route']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdRouteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).route.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpcVpcIdRoute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpc>['route']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdRouteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).route.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSksClusterIdNodepoolSksNodepoolIdKey(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
) {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool/{sks-nodepool-id}', params, params2] as const
}

export function useGetSksClusterIdNodepoolSksNodepoolId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterIdNodepoolSksNodepoolIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params)
          .nodepool(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksClusterIdNodepoolSksNodepoolId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterIdNodepoolSksNodepoolIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params)
          .nodepool(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSksClusterIdNodepoolSksNodepoolIdKey() {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool/{sks-nodepool-id}', 'PUT'] as const
}

export function usePutSksClusterIdNodepoolSksNodepoolId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdNodepoolSksNodepoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)
          .nodepool(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSksClusterIdNodepoolSksNodepoolIdKey() {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool/{sks-nodepool-id}', 'DELETE'] as const
}

export function useDeleteSksClusterIdNodepoolSksNodepoolId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSksClusterIdNodepoolSksNodepoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)
          .nodepool(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockStorageSnapshotIdKey(
  params: Parameters<(typeof client)['block-storage-snapshot']>[0],
) {
  return ['block-storage-snapshot', '/block-storage-snapshot/{id}', params] as const
}

export function useGetBlockStorageSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageSnapshotIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage-snapshot'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockStorageSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageSnapshotIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage-snapshot'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBlockStorageSnapshotIdKey() {
  return ['block-storage-snapshot', '/block-storage-snapshot/{id}', 'PUT'] as const
}

export function usePutBlockStorageSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBlockStorageSnapshotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['block-storage-snapshot'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBlockStorageSnapshotIdKey() {
  return ['block-storage-snapshot', '/block-storage-snapshot/{id}', 'DELETE'] as const
}

export function useDeleteBlockStorageSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage-snapshot']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBlockStorageSnapshotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage-snapshot']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['block-storage-snapshot'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKmsKeyIdListKeyRotationsKey(
  params: Parameters<(typeof client)['kms-key']>[0],
) {
  return ['kms-key', '/kms-key/{id}/list-key-rotations', params] as const
}

export function useGetKmsKeyIdListKeyRotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKmsKeyIdListKeyRotationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['kms-key'](params)['list-key-rotations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKmsKeyIdListKeyRotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKmsKeyIdListKeyRotationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['list-key-rotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['kms-key'](params)['list-key-rotations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbaasPostgresServiceNameUserKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/user', 'POST'] as const
}

export function usePostDbaasPostgresServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasPostgresServiceNameUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params).user.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalIntegrationsServiceNameKey(
  params: Parameters<(typeof client)['dbaas-external-integrations']>[0],
) {
  return [
    'dbaas-external-integrations',
    '/dbaas-external-integrations/{service-name}',
    params,
  ] as const
}

export function useGetDbaasExternalIntegrationsServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integrations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalIntegrationsServiceNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-integrations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalIntegrationsServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integrations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalIntegrationsServiceNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-integrations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasExternalIntegrationIntegrationIdKey(
  params: Parameters<(typeof client)['dbaas-external-integration']>[0],
) {
  return [
    'dbaas-external-integration',
    '/dbaas-external-integration/{integration-id}',
    params,
  ] as const
}

export function useGetDbaasExternalIntegrationIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-integration']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalIntegrationIntegrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-integration'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalIntegrationIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-integration']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalIntegrationIntegrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-integration'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstancePoolIdKey(params: Parameters<(typeof client)['instance-pool']>[0]) {
  return ['instance-pool', '/instance-pool/{id}', params] as const
}

export function useGetInstancePoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-pool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['instance-pool']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancePoolIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-pool'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancePoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-pool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['instance-pool']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancePoolIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['instance-pool'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInstancePoolIdKey() {
  return ['instance-pool', '/instance-pool/{id}', 'PUT'] as const
}

export function usePutInstancePoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-pool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstancePoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['instance-pool']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['instance-pool'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstancePoolIdKey() {
  return ['instance-pool', '/instance-pool/{id}', 'DELETE'] as const
}

export function useDeleteInstancePoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-pool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstancePoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['instance-pool']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['instance-pool']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['instance-pool'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalEndpointTypesKey() {
  return ['dbaas-external-endpoint-types', '/dbaas-external-endpoint-types'] as const
}

export function useGetDbaasExternalEndpointTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-external-endpoint-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-external-endpoint-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalEndpointTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-external-endpoint-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-external-endpoint-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-external-endpoint-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAiApiKeyIdKey(params: Parameters<(typeof client.ai)['api-key']>[0]) {
  return ['ai', '/ai/api-key/{id}', params] as const
}

export function useGetAiApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiApiKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['api-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiApiKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['api-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAiApiKeyIdKey() {
  return ['ai', '/ai/api-key/{id}', 'DELETE'] as const
}

export function useDeleteAiApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAiApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai['api-key'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAiApiKeyIdKey() {
  return ['ai', '/ai/api-key/{id}', 'PATCH'] as const
}

export function usePatchAiApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAiApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai['api-key'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrivateNetworkKey() {
  return ['private-network', '/private-network'] as const
}

export function useGetPrivateNetwork<
  TError = Exclude<Awaited<ReturnType<(typeof client)['private-network']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['private-network']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['private-network']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrivateNetworkKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['private-network']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['private-network'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrivateNetwork<
  TError = Exclude<Awaited<ReturnType<(typeof client)['private-network']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['private-network']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['private-network']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrivateNetworkKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['private-network']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['private-network'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPrivateNetworkKey() {
  return ['private-network', '/private-network', 'POST'] as const
}

export function usePostPrivateNetwork<
  TError = Exclude<Awaited<ReturnType<(typeof client)['private-network']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['private-network']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['private-network']['post']>[0]
      options?: Parameters<(typeof client)['private-network']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrivateNetworkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['private-network']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['private-network']['post']>[0]
        options?: Parameters<(typeof client)['private-network']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['private-network']['post']>[0]
            options?: Parameters<(typeof client)['private-network']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['private-network'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVpcKey() {
  return ['vpc', '/vpc'] as const
}

export function useGetVpc<
  TError = Exclude<Awaited<ReturnType<typeof client.vpc.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vpc.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetVpcKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.vpc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpc<
  TError = Exclude<Awaited<ReturnType<typeof client.vpc.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vpc.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetVpcKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.vpc.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVpcKey() {
  return ['vpc', '/vpc', 'POST'] as const
}

export function usePostVpc<
  TError = Exclude<Awaited<ReturnType<typeof client.vpc.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vpc.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.vpc.post>[0]; options?: Parameters<typeof client.vpc.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVpcKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vpc.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.vpc.post>[0]
        options?: Parameters<typeof client.vpc.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.vpc.post>[0]
            options?: Parameters<typeof client.vpc.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpc.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAiApiKeyIdRotateKey() {
  return ['ai', '/ai/api-key/{id}/rotate', 'POST'] as const
}

export function usePostAiApiKeyIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiApiKeyIdRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['rotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai['api-key'](params).rotate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationKey() {
  return ['organization', '/organization'] as const
}

export function useGetOrganization<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganization<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSecurityGroupIdKey(params: Parameters<(typeof client)['security-group']>[0]) {
  return ['security-group', '/security-group/{id}', params] as const
}

export function useGetSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSecurityGroupIdKey() {
  return ['security-group', '/security-group/{id}', 'DELETE'] as const
}

export function useDeleteSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecurityGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-group']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['security-group'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasClickhouseServiceNameRoleRoleUuidKey() {
  return [
    'dbaas-clickhouse',
    '/dbaas-clickhouse/{service-name}/role/{role-uuid}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasClickhouseServiceNameRoleRoleUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasClickhouseServiceNameRoleRoleUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['role']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params)
          .role(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSksClusterIdAuthorityAuthorityCertKey(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['authority']>[0],
) {
  return ['sks-cluster', '/sks-cluster/{id}/authority/{authority}/cert', params, params2] as const
}

export function useGetSksClusterIdAuthorityAuthorityCert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['authority']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterIdAuthorityAuthorityCertKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params)
          .authority(params2)
          .cert.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksClusterIdAuthorityAuthorityCert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  params2: Parameters<ReturnType<(typeof client)['sks-cluster']>['authority']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterIdAuthorityAuthorityCertKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sks-cluster']>['authority']>['cert']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params)
          .authority(params2)
          .cert.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAiDeploymentIdKey(params: Parameters<typeof client.ai.deployment>[0]) {
  return ['ai', '/ai/deployment/{id}', params] as const
}

export function useGetAiDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.deployment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.deployment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAiDeploymentIdKey() {
  return ['ai', '/ai/deployment/{id}', 'DELETE'] as const
}

export function useDeleteAiDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAiDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ai.deployment>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.deployment(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAiDeploymentIdKey() {
  return ['ai', '/ai/deployment/{id}', 'PATCH'] as const
}

export function usePatchAiDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAiDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ai.deployment>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.deployment(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasKafkaServiceNameConnectPasswordRevealKey(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
) {
  return ['dbaas-kafka', '/dbaas-kafka/{service-name}/connect/password/reveal', params] as const
}

export function useGetDbaasKafkaServiceNameConnectPasswordReveal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaServiceNameConnectPasswordRevealKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-kafka'](params).connect.password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasKafkaServiceNameConnectPasswordReveal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaServiceNameConnectPasswordRevealKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-kafka']>['connect']['password']['reveal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-kafka'](params).connect.password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKmsKeyIdEnableKeyRotationKey() {
  return ['kms-key', '/kms-key/{id}/enable-key-rotation', 'POST'] as const
}

export function usePostKmsKeyIdEnableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdEnableKeyRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['enable-key-rotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params)['enable-key-rotation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVpcVpcIdSubnetSubnetIdRouteKey(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/route', params, params2] as const
}

export function useGetVpcVpcIdSubnetSubnetIdRoute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdSubnetSubnetIdRouteKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).subnet(params2).route.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpcVpcIdSubnetSubnetIdRoute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdSubnetSubnetIdRouteKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).subnet(params2).route.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVpcVpcIdSubnetSubnetIdRouteKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/route', 'POST'] as const
}

export function usePostVpcVpcIdSubnetSubnetIdRoute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVpcVpcIdSubnetSubnetIdRouteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .vpc(params)
          .subnet(params2)
          .route.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteElasticIpIdFieldKey() {
  return ['elastic-ip', '/elastic-ip/{id}/{field}', 'DELETE'] as const
}

export function useDeleteElasticIpIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['elastic-ip']>[0],
  params2: Parameters<ReturnType<(typeof client)['elastic-ip']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteElasticIpIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['elastic-ip']>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['elastic-ip'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotaEntityKey(params: Parameters<typeof client.quota>[0]) {
  return ['quota', '/quota/{entity}', params] as const
}

export function useGetQuotaEntity<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quota>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quota>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuotaEntityKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quota(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotaEntity<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quota>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quota>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuotaEntityKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quota(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVpcVpcIdSubnetKey(params: Parameters<typeof client.vpc>[0]) {
  return ['vpc', '/vpc/{vpc-id}/subnet', params] as const
}

export function useGetVpcVpcIdSubnet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpc>['subnet']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdSubnetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).subnet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpcVpcIdSubnet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpc>['subnet']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdSubnetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).subnet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVpcVpcIdSubnetKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet', 'POST'] as const
}

export function usePostVpcVpcIdSubnet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[0]
        options?: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVpcVpcIdSubnetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['subnet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[0]
        options?: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[0]
            options?: Parameters<ReturnType<typeof client.vpc>['subnet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpc(params).subnet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSksClusterDeprecatedResourcesIdKey(
  params: Parameters<(typeof client)['sks-cluster-deprecated-resources']>[0],
) {
  return [
    'sks-cluster-deprecated-resources',
    '/sks-cluster-deprecated-resources/{id}',
    params,
  ] as const
}

export function useGetSksClusterDeprecatedResourcesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster-deprecated-resources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterDeprecatedResourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sks-cluster-deprecated-resources'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksClusterDeprecatedResourcesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster-deprecated-resources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterDeprecatedResourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster-deprecated-resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sks-cluster-deprecated-resources'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBlockStorageIdKey(params: Parameters<(typeof client)['block-storage']>[0]) {
  return ['block-storage', '/block-storage/{id}', params] as const
}

export function useGetBlockStorageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['block-storage']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockStorageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['block-storage']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBlockStorageIdKey() {
  return ['block-storage', '/block-storage/{id}', 'PUT'] as const
}

export function usePutBlockStorageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBlockStorageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['block-storage'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBlockStorageIdKey() {
  return ['block-storage', '/block-storage/{id}', 'DELETE'] as const
}

export function useDeleteBlockStorageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['block-storage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBlockStorageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['block-storage']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['block-storage']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['block-storage'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasOpensearchServiceNameUserUsernameKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{service-name}/user/{username}', 'DELETE'] as const
}

export function useDeleteDbaasOpensearchServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasOpensearchServiceNameUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params)
          .user(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalEndpointPrometheusEndpointIdKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
) {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    params,
  ] as const
}

export function useGetDbaasExternalEndpointPrometheusEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointPrometheusEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-prometheus'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalEndpointPrometheusEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointPrometheusEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-prometheus'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasExternalEndpointPrometheusEndpointIdKey() {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    'PUT',
  ] as const
}

export function usePutDbaasExternalEndpointPrometheusEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasExternalEndpointPrometheusEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-prometheus'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasExternalEndpointPrometheusEndpointIdKey() {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasExternalEndpointPrometheusEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasExternalEndpointPrometheusEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-prometheus'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrivateNetworkIdKey(
  params: Parameters<(typeof client)['private-network']>[0],
) {
  return ['private-network', '/private-network/{id}', params] as const
}

export function useGetPrivateNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['private-network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['private-network']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrivateNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['private-network'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrivateNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['private-network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['private-network']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrivateNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['private-network'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPrivateNetworkIdKey() {
  return ['private-network', '/private-network/{id}', 'PUT'] as const
}

export function usePutPrivateNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['private-network']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['private-network']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['private-network']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPrivateNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['private-network']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['private-network']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['private-network']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['private-network']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['private-network'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrivateNetworkIdKey() {
  return ['private-network', '/private-network/{id}', 'DELETE'] as const
}

export function useDeletePrivateNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['private-network']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrivateNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['private-network']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['private-network']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['private-network'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiInstanceTypeKey() {
  return ['ai', '/ai/instance-type'] as const
}

export function useGetAiInstanceType<
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ai)['instance-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiInstanceTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['instance-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiInstanceType<
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ai)['instance-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiInstanceTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ai)['instance-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['instance-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLoadBalancerIdFieldKey() {
  return ['load-balancer', '/load-balancer/{id}/{field}', 'DELETE'] as const
}

export function useDeleteLoadBalancerIdField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoadBalancerIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['load-balancer']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeyKey() {
  return ['api-key', '/api-key'] as const
}

export function useGetApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['api-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeyKey() {
  return ['api-key', '/api-key', 'POST'] as const
}

export function usePostApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-key']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api-key']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['api-key']['post']>[0]
      options?: Parameters<(typeof client)['api-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['api-key']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['api-key']['post']>[0]
        options?: Parameters<(typeof client)['api-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['api-key']['post']>[0]
            options?: Parameters<(typeof client)['api-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['api-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockStorageSnapshotKey() {
  return ['block-storage-snapshot', '/block-storage-snapshot'] as const
}

export function useGetBlockStorageSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['block-storage-snapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageSnapshotKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage-snapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockStorageSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['block-storage-snapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageSnapshotKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['block-storage-snapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage-snapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsDomainKey() {
  return ['dns-domain', '/dns-domain'] as const
}

export function useGetDnsDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dns-domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDnsDomainKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dns-domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDnsDomainKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['dns-domain']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsDomainKey() {
  return ['dns-domain', '/dns-domain', 'POST'] as const
}

export function usePostDnsDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dns-domain']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dns-domain']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dns-domain']['post']>[0]
      options?: Parameters<(typeof client)['dns-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDnsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['dns-domain']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dns-domain']['post']>[0]
        options?: Parameters<(typeof client)['dns-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dns-domain']['post']>[0]
            options?: Parameters<(typeof client)['dns-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dns-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsDomainDomainIdRecordRecordIdKey(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
) {
  return ['dns-domain', '/dns-domain/{domain-id}/record/{record-id}', params, params2] as const
}

export function useGetDnsDomainDomainIdRecordRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainDomainIdRecordRecordIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params)
          .record(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsDomainDomainIdRecordRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainDomainIdRecordRecordIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params)
          .record(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDnsDomainDomainIdRecordRecordIdKey() {
  return ['dns-domain', '/dns-domain/{domain-id}/record/{record-id}', 'PUT'] as const
}

export function usePutDnsDomainDomainIdRecordRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDnsDomainDomainIdRecordRecordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dns-domain'](params)
          .record(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDnsDomainDomainIdRecordRecordIdKey() {
  return ['dns-domain', '/dns-domain/{domain-id}/record/{record-id}', 'DELETE'] as const
}

export function useDeleteDnsDomainDomainIdRecordRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  params2: Parameters<ReturnType<(typeof client)['dns-domain']>['record']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDnsDomainDomainIdRecordRecordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dns-domain']>['record']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dns-domain'](params)
          .record(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasKafkaServiceNameUserKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{service-name}/user', 'POST'] as const
}

export function usePostDbaasKafkaServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasKafkaServiceNameUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params).user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasValkeyServiceNameUserUsernamePasswordResetKey() {
  return [
    'dbaas-valkey',
    '/dbaas-valkey/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function usePutDbaasValkeyServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasValkeyServiceNameUserUsernamePasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params)
          .user(params2)
          .password.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalIntegrationSettingsDatadogIntegrationIdKey(
  params: Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
) {
  return [
    'dbaas-external-integration-settings-datadog',
    '/dbaas-external-integration-settings-datadog/{integration-id}',
    params,
  ] as const
}

export function useGetDbaasExternalIntegrationSettingsDatadogIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalIntegrationSettingsDatadogIntegrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-integration-settings-datadog'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalIntegrationSettingsDatadogIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalIntegrationSettingsDatadogIntegrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-integration-settings-datadog'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbaasExternalIntegrationSettingsDatadogIntegrationIdKey() {
  return [
    'dbaas-external-integration-settings-datadog',
    '/dbaas-external-integration-settings-datadog/{integration-id}',
    'POST',
  ] as const
}

export function usePostDbaasExternalIntegrationSettingsDatadogIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-integration-settings-datadog']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasExternalIntegrationSettingsDatadogIntegrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-integration-settings-datadog']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-integration-settings-datadog'](
          params,
        ).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSnapshotIdKey(params: Parameters<typeof client.snapshot>[0]) {
  return ['snapshot', '/snapshot/{id}', params] as const
}

export function useGetSnapshotId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshot>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshot>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSnapshotIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshot(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSnapshotId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshot>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshot>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSnapshotIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshot>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshot(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSnapshotIdKey() {
  return ['snapshot', '/snapshot/{id}', 'DELETE'] as const
}

export function useDeleteSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshot>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshot>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshot>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshot>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.snapshot>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSnapshotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshot>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshot>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.snapshot>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.snapshot>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.snapshot>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.snapshot(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasSettingsMysqlKey() {
  return ['dbaas-settings-mysql', '/dbaas-settings-mysql'] as const
}

export function useGetDbaasSettingsMysql<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-mysql']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasSettingsMysqlKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-mysql'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsMysql<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-mysql']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasSettingsMysqlKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-mysql']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-mysql'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSksClusterIdUpgradeServiceLevelKey() {
  return ['sks-cluster', '/sks-cluster/{id}/upgrade-service-level', 'PUT'] as const
}

export function usePutSksClusterIdUpgradeServiceLevel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdUpgradeServiceLevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['upgrade-service-level']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)['upgrade-service-level'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasSettingsValkeyKey() {
  return ['dbaas-settings-valkey', '/dbaas-settings-valkey'] as const
}

export function useGetDbaasSettingsValkey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-valkey']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsValkeyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-valkey'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsValkey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-valkey']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsValkeyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-valkey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-valkey'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiKeyIdKey(params: Parameters<(typeof client)['api-key']>[0]) {
  return ['api-key', '/api-key/{id}', params] as const
}

export function useGetApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['api-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['api-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiKeyIdKey() {
  return ['api-key', '/api-key/{id}', 'DELETE'] as const
}

export function useDeleteApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-key']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['api-key'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoadBalancerIdServiceServiceIdFieldKey() {
  return ['load-balancer', '/load-balancer/{id}/service/{service-id}/{field}', 'DELETE'] as const
}

export function useDeleteLoadBalancerIdServiceServiceIdField<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  params2: Parameters<ReturnType<(typeof client)['load-balancer']>['service']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoadBalancerIdServiceServiceIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'](params)
          .service(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasPostgresServiceNameDatabaseKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/database', 'POST'] as const
}

export function usePostDbaasPostgresServiceNameDatabase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasPostgresServiceNameDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['database']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['database']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params).database.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdRotateKey() {
  return ['kms-key', '/kms-key/{id}/rotate', 'POST'] as const
}

export function usePostKmsKeyIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['rotate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['rotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params).rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasSettingsThanosKey() {
  return ['dbaas-settings-thanos', '/dbaas-settings-thanos'] as const
}

export function useGetDbaasSettingsThanos<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-thanos']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsThanosKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-thanos'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsThanos<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-thanos']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsThanosKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-thanos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-thanos'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecurityGroupIdRulesKey() {
  return ['security-group', '/security-group/{id}/rules', 'POST'] as const
}

export function usePostSecurityGroupIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['rules']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecurityGroupIdRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-group']>['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-group']>['rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['security-group'](params).rules.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasSettingsClickhouseKey() {
  return ['dbaas-settings-clickhouse', '/dbaas-settings-clickhouse'] as const
}

export function useGetDbaasSettingsClickhouse<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-clickhouse']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsClickhouseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-clickhouse'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsClickhouse<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-clickhouse']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsClickhouseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-clickhouse']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-clickhouse'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbaasOpensearchServiceNameUserKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{service-name}/user', 'POST'] as const
}

export function usePostDbaasOpensearchServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasOpensearchServiceNameUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params).user.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasIntegrationTypesKey() {
  return ['dbaas-integration-types', '/dbaas-integration-types'] as const
}

export function useGetDbaasIntegrationTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-integration-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasIntegrationTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-integration-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasIntegrationTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-integration-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasIntegrationTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-integration-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-integration-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnvImpactPeriodKey(params: Parameters<(typeof client)['env-impact']>[0]) {
  return ['env-impact', '/env-impact/{period}', params] as const
}

export function useGetEnvImpactPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-impact']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['env-impact']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvImpactPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['env-impact'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvImpactPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-impact']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['env-impact']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvImpactPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['env-impact']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['env-impact'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDbaasPostgresServiceNameUserUsernameKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{service-name}/user/{username}', 'DELETE'] as const
}

export function useDeleteDbaasPostgresServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasPostgresServiceNameUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)
          .user(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasPostgresServiceNameUserUsernameAllowReplicationKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/user/{username}/allow-replication',
    'PUT',
  ] as const
}

export function usePutDbaasPostgresServiceNameUserUsernameAllowReplication<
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
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasPostgresServiceNameUserUsernameAllowReplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)
          .user(params2)
          ['allow-replication'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIamRoleIdKey(params: Parameters<(typeof client)['iam-role']>[0]) {
  return ['iam-role', '/iam-role/{id}', params] as const
}

export function useGetIamRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['iam-role']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['iam-role']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIamRoleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['iam-role'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIamRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['iam-role']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['iam-role']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIamRoleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['iam-role'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIamRoleIdKey() {
  return ['iam-role', '/iam-role/{id}', 'PUT'] as const
}

export function usePutIamRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['iam-role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIamRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['iam-role']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['iam-role'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIamRoleIdKey() {
  return ['iam-role', '/iam-role/{id}', 'DELETE'] as const
}

export function useDeleteIamRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['iam-role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIamRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['iam-role']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['iam-role']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['iam-role'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceIdFieldKey() {
  return ['instance', '/instance/{id}/{field}', 'DELETE'] as const
}

export function useDeleteInstanceIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.instance>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params)(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstancePoolIdFieldKey() {
  return ['instance-pool', '/instance-pool/{id}/{field}', 'DELETE'] as const
}

export function useDeleteInstancePoolIdField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['instance-pool']>[0],
  params2: Parameters<ReturnType<(typeof client)['instance-pool']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstancePoolIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['instance-pool']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['instance-pool'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasKafkaNameTopicAclConfigKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/topic/acl-config', 'POST'] as const
}

export function usePostDbaasKafkaNameTopicAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasKafkaNameTopicAclConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params).topic['acl-config'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSnapshotKey() {
  return ['snapshot', '/snapshot'] as const
}

export function useGetSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshot.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.snapshot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSnapshotKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshot.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.snapshot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSnapshotKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.snapshot.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOperationIdKey(params: Parameters<typeof client.operation>[0]) {
  return ['operation', '/operation/{id}', params] as const
}

export function useGetOperationId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.operation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.operation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOperationIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.operation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.operation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOperationIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.operation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsDomainIdZoneKey(params: Parameters<(typeof client)['dns-domain']>[0]) {
  return ['dns-domain', '/dns-domain/{id}/zone', params] as const
}

export function useGetDnsDomainIdZone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['zone']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainIdZoneKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params).zone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsDomainIdZone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['zone']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainIdZoneKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['zone']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params).zone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbaasExternalEndpointOpensearchNameKey() {
  return [
    'dbaas-external-endpoint-opensearch',
    '/dbaas-external-endpoint-opensearch/{name}',
    'POST',
  ] as const
}

export function usePostDbaasExternalEndpointOpensearchName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasExternalEndpointOpensearchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-opensearch']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-opensearch'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasMysqlServiceNameDatabaseDatabaseNameKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/database/{database-name}', 'DELETE'] as const
}

export function useDeleteDbaasMysqlServiceNameDatabaseDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasMysqlServiceNameDatabaseDatabaseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params)
          .database(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIamOrganizationPolicyKey() {
  return ['iam-organization-policy', '/iam-organization-policy'] as const
}

export function useGetIamOrganizationPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['iam-organization-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIamOrganizationPolicyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['iam-organization-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIamOrganizationPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['iam-organization-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIamOrganizationPolicyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['iam-organization-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['iam-organization-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIamOrganizationPolicyKey() {
  return ['iam-organization-policy', '/iam-organization-policy', 'PUT'] as const
}

export function usePutIamOrganizationPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['iam-organization-policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['iam-organization-policy']['put']>[0]
      options?: Parameters<(typeof client)['iam-organization-policy']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIamOrganizationPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['iam-organization-policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['iam-organization-policy']['put']>[0]
        options?: Parameters<(typeof client)['iam-organization-policy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['iam-organization-policy']['put']>[0]
            options?: Parameters<(typeof client)['iam-organization-policy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['iam-organization-policy'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasServiceLogsServiceNameKey() {
  return ['dbaas-service-logs', '/dbaas-service-logs/{service-name}', 'POST'] as const
}

export function usePostDbaasServiceLogsServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-logs']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-service-logs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-logs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasServiceLogsServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-logs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-service-logs']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-service-logs'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdDecryptKey() {
  return ['kms-key', '/kms-key/{id}/decrypt', 'POST'] as const
}

export function usePostKmsKeyIdDecrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdDecryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['decrypt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params).decrypt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplateIdKey(params: Parameters<typeof client.template>[0]) {
  return ['template', '/template/{id}', params] as const
}

export function useGetTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTemplateIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTemplateIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTemplateIdKey() {
  return ['template', '/template/{id}', 'PUT'] as const
}

export function usePutTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.template>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.template>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.template>['put']>[0]
            options?: Parameters<ReturnType<typeof client.template>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.template(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplateIdKey() {
  return ['template', '/template/{id}', 'POST'] as const
}

export function usePostTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.template>['post']>[0]
            options?: Parameters<ReturnType<typeof client.template>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.template(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTemplateIdKey() {
  return ['template', '/template/{id}', 'DELETE'] as const
}

export function useDeleteTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.template>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.template>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.template>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.template(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasPostgresNameMaintenanceStartKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasPostgresNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasPostgresNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-postgres']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasGrafanaServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasGrafanaServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasGrafanaServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-grafana'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasGrafanaServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasGrafanaServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-grafana'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserIdKey() {
  return ['user', '/user/{id}', 'PUT'] as const
}

export function usePutUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserIdKey() {
  return ['user', '/user/{id}', 'DELETE'] as const
}

export function useDeleteUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReverseDnsInstanceIdKey(
  params: Parameters<(typeof client)['reverse-dns']['instance']>[0],
) {
  return ['reverse-dns', '/reverse-dns/instance/{id}', params] as const
}

export function useGetReverseDnsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReverseDnsInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reverse-dns'].instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReverseDnsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReverseDnsInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reverse-dns'].instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReverseDnsInstanceIdKey() {
  return ['reverse-dns', '/reverse-dns/instance/{id}', 'POST'] as const
}

export function usePostReverseDnsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReverseDnsInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reverse-dns']
          .instance(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteReverseDnsInstanceIdKey() {
  return ['reverse-dns', '/reverse-dns/instance/{id}', 'DELETE'] as const
}

export function useDeleteReverseDnsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reverse-dns']['instance']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReverseDnsInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['reverse-dns']['instance']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['reverse-dns']['instance']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['reverse-dns']
          .instance(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSksClusterIdRotateCsiCredentialsKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-csi-credentials', 'PUT'] as const
}

export function usePutSksClusterIdRotateCsiCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdRotateCsiCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-csi-credentials']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)['rotate-csi-credentials'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasGrafanaServiceNameUserUsernamePasswordResetKey() {
  return [
    'dbaas-grafana',
    '/dbaas-grafana/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function usePutDbaasGrafanaServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasGrafanaServiceNameUserUsernamePasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-grafana'](params)
          .user(params2)
          .password.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasClickhouseServiceNameUserUsernamePasswordResetKey() {
  return [
    'dbaas-clickhouse',
    '/dbaas-clickhouse/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function usePutDbaasClickhouseServiceNameUserUsernamePasswordReset<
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
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasClickhouseServiceNameUserUsernamePasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params)
          .user(params2)
          .password.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasClickhouseServiceNameAclConfigKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/acl-config', params] as const
}

export function useGetDbaasClickhouseServiceNameAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameAclConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-clickhouse'](params)['acl-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasClickhouseServiceNameAclConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameAclConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-clickhouse'](params)['acl-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasClickhouseServiceNameUserKey(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
) {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/user', params] as const
}

export function useGetDbaasClickhouseServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params).user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasClickhouseServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params).user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbaasClickhouseServiceNameUserKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{service-name}/user', 'POST'] as const
}

export function usePostDbaasClickhouseServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasClickhouseServiceNameUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params).user.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasValkeyServiceNameUserUsernameKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user/{username}', 'PUT'] as const
}

export function usePutDbaasValkeyServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasValkeyServiceNameUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params)
          .user(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasValkeyServiceNameUserUsernameKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user/{username}', 'DELETE'] as const
}

export function useDeleteDbaasValkeyServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasValkeyServiceNameUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params)
          .user(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdDisableKey() {
  return ['kms-key', '/kms-key/{id}/disable', 'POST'] as const
}

export function usePostKmsKeyIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['disable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params).disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasKafkaNameSchemaRegistryAclConfigAclIdKey() {
  return [
    'dbaas-kafka',
    '/dbaas-kafka/{name}/schema-registry/acl-config/{acl-id}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasKafkaNameSchemaRegistryAclConfigAclId<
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
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['dbaas-kafka']>['schema-registry']['acl-config']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasKafkaNameSchemaRegistryAclConfigAclIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params)
          ['schema-registry']['acl-config'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsDomainIdKey(params: Parameters<(typeof client)['dns-domain']>[0]) {
  return ['dns-domain', '/dns-domain/{id}', params] as const
}

export function useGetDnsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDnsDomainIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dns-domain']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDnsDomainIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dns-domain'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDnsDomainIdKey() {
  return ['dns-domain', '/dns-domain/{id}', 'DELETE'] as const
}

export function useDeleteDnsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dns-domain']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDnsDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dns-domain']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dns-domain']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dns-domain'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasKafkaServiceNameUserUsernameKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{service-name}/user/{username}', 'DELETE'] as const
}

export function useDeleteDbaasKafkaServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasKafkaServiceNameUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params)
          .user(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasServiceTypeServiceTypeNameKey(
  params: Parameters<(typeof client)['dbaas-service-type']>[0],
) {
  return ['dbaas-service-type', '/dbaas-service-type/{service-type-name}', params] as const
}

export function useGetDbaasServiceTypeServiceTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-service-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-service-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasServiceTypeServiceTypeNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-service-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasServiceTypeServiceTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-service-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-service-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasServiceTypeServiceTypeNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-service-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbaasExternalEndpointDatadogNameKey() {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{name}',
    'POST',
  ] as const
}

export function usePostDbaasExternalEndpointDatadogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasExternalEndpointDatadogNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-datadog'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasMysqlNameMaintenanceStartKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasMysqlNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasMysqlNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasOpensearchServiceNameUserUsernamePasswordResetKey() {
  return [
    'dbaas-opensearch',
    '/dbaas-opensearch/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function usePutDbaasOpensearchServiceNameUserUsernamePasswordReset<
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
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasOpensearchServiceNameUserUsernamePasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params)
          .user(params2)
          .password.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiModelIdKey(params: Parameters<typeof client.ai.model>[0]) {
  return ['ai', '/ai/model/{id}', params] as const
}

export function useGetAiModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.model>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiModelIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.model(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.model>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiModelIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.model>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.model(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAiModelIdKey() {
  return ['ai', '/ai/model/{id}', 'DELETE'] as const
}

export function useDeleteAiModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.model>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.model>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.model>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai.model>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ai.model>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAiModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.model>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai.model>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ai.model>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ai.model>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ai.model>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.model(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSosBucketsUsageKey() {
  return ['sos-buckets-usage', '/sos-buckets-usage'] as const
}

export function useGetSosBucketsUsage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sos-buckets-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSosBucketsUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sos-buckets-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSosBucketsUsage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sos-buckets-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSosBucketsUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['sos-buckets-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sos-buckets-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasMysqlServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasMysqlServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasMysqlServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-mysql'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasMysqlServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasMysqlServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-mysql'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSshKeyNameKey(params: Parameters<(typeof client)['ssh-key']>[0]) {
  return ['ssh-key', '/ssh-key/{name}', params] as const
}

export function useGetSshKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['ssh-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSshKeyNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['ssh-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSshKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['ssh-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSshKeyNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['ssh-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSshKeyNameKey() {
  return ['ssh-key', '/ssh-key/{name}', 'DELETE'] as const
}

export function useDeleteSshKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSshKeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['ssh-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['ssh-key']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ssh-key'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasServiceMetricsServiceNameKey() {
  return ['dbaas-service-metrics', '/dbaas-service-metrics/{service-name}', 'POST'] as const
}

export function usePostDbaasServiceMetricsServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-service-metrics']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasServiceMetricsServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-service-metrics']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-service-metrics'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeployTargetIdKey(params: Parameters<(typeof client)['deploy-target']>[0]) {
  return ['deploy-target', '/deploy-target/{id}', params] as const
}

export function useGetDeployTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['deploy-target']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['deploy-target']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployTargetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['deploy-target'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeployTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['deploy-target']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['deploy-target']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployTargetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['deploy-target']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['deploy-target'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasMysqlNameEnableWritesKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}/enable/writes', 'PUT'] as const
}

export function usePutDbaasMysqlNameEnableWrites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasMysqlNameEnableWritesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['enable']['writes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).enable.writes.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasKafkaServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasKafkaServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-kafka'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasKafkaServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-kafka'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVpcVpcIdSubnetSubnetIdRouteIdKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/route/{id}', 'DELETE'] as const
}

export function useDeleteVpcVpcIdSubnetSubnetIdRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVpcVpcIdSubnetSubnetIdRouteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['route']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .vpc(params)
          .subnet(params2)
          .route(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdEncryptKey() {
  return ['kms-key', '/kms-key/{id}/encrypt', 'POST'] as const
}

export function usePostKmsKeyIdEncrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdEncryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['encrypt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params).encrypt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasTaskMigrationCheckServiceKey() {
  return ['dbaas-task-migration-check', '/dbaas-task-migration-check/{service}', 'POST'] as const
}

export function usePostDbaasTaskMigrationCheckService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-task-migration-check']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasTaskMigrationCheckServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-task-migration-check']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-task-migration-check']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-task-migration-check'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalEndpointDatadogEndpointIdKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
) {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{endpoint-id}',
    params,
  ] as const
}

export function useGetDbaasExternalEndpointDatadogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointDatadogEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-datadog'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalEndpointDatadogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointDatadogEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-datadog'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasExternalEndpointDatadogEndpointIdKey() {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{endpoint-id}',
    'PUT',
  ] as const
}

export function usePutDbaasExternalEndpointDatadogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasExternalEndpointDatadogEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-datadog'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasExternalEndpointDatadogEndpointIdKey() {
  return [
    'dbaas-external-endpoint-datadog',
    '/dbaas-external-endpoint-datadog/{endpoint-id}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasExternalEndpointDatadogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-datadog']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasExternalEndpointDatadogEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-datadog']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-datadog'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoadBalancerIdServiceKey() {
  return ['load-balancer', '/load-balancer/{id}/service', 'POST'] as const
}

export function usePostLoadBalancerIdService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoadBalancerIdServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['service']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['load-balancer']>['service']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'](params).service.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSshKeyKey() {
  return ['ssh-key', '/ssh-key'] as const
}

export function useGetSshKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['ssh-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSshKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['ssh-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSshKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['ssh-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSshKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['ssh-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['ssh-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSshKeyKey() {
  return ['ssh-key', '/ssh-key', 'POST'] as const
}

export function usePostSshKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-key']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['ssh-key']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ssh-key']['post']>[0]
      options?: Parameters<(typeof client)['ssh-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSshKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['ssh-key']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ssh-key']['post']>[0]
        options?: Parameters<(typeof client)['ssh-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['ssh-key']['post']>[0]
            options?: Parameters<(typeof client)['ssh-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ssh-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasClickhouseServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasClickhouseServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['dbaas-clickhouse']>['user']
      >['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasClickhouseServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['dbaas-clickhouse']>['user']
      >['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasClickhouseServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-clickhouse'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSksClusterKey() {
  return ['sks-cluster', '/sks-cluster'] as const
}

export function useGetSksCluster<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sks-cluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSksClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksCluster<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sks-cluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSksClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSksClusterKey() {
  return ['sks-cluster', '/sks-cluster', 'POST'] as const
}

export function usePostSksCluster<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sks-cluster']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['sks-cluster']['post']>[0]
      options?: Parameters<(typeof client)['sks-cluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSksClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['sks-cluster']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['sks-cluster']['post']>[0]
        options?: Parameters<(typeof client)['sks-cluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['sks-cluster']['post']>[0]
            options?: Parameters<(typeof client)['sks-cluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasExternalEndpointPrometheusNameKey() {
  return [
    'dbaas-external-endpoint-prometheus',
    '/dbaas-external-endpoint-prometheus/{name}',
    'POST',
  ] as const
}

export function usePostDbaasExternalEndpointPrometheusName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-prometheus']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasExternalEndpointPrometheusNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-prometheus']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-prometheus'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsoleIdKey(params: Parameters<typeof client.console>[0]) {
  return ['console', '/console/{id}', params] as const
}

export function useGetConsoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.console>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.console>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.console>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.console>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConsoleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.console>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.console(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.console>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.console>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.console>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.console>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConsoleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.console>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.console(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasIntegrationIdKey(
  params: Parameters<(typeof client)['dbaas-integration']>[0],
) {
  return ['dbaas-integration', '/dbaas-integration/{id}', params] as const
}

export function useGetDbaasIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasIntegrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-integration'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasIntegrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-integration'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasIntegrationIdKey() {
  return ['dbaas-integration', '/dbaas-integration/{id}', 'PUT'] as const
}

export function usePutDbaasIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-integration']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasIntegrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-integration'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasIntegrationIdKey() {
  return ['dbaas-integration', '/dbaas-integration/{id}', 'DELETE'] as const
}

export function useDeleteDbaasIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-integration']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasIntegrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-integration']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-integration']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-integration'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSksClusterIdKey(params: Parameters<(typeof client)['sks-cluster']>[0]) {
  return ['sks-cluster', '/sks-cluster/{id}', params] as const
}

export function useGetSksClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSksClusterIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSksClusterIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSksClusterIdKey() {
  return ['sks-cluster', '/sks-cluster/{id}', 'PUT'] as const
}

export function usePutSksClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSksClusterIdKey() {
  return ['sks-cluster', '/sks-cluster/{id}', 'DELETE'] as const
}

export function useDeleteSksClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSksClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotaKey() {
  return ['quota', '/quota'] as const
}

export function useGetQuota<
  TError = Exclude<Awaited<ReturnType<typeof client.quota.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quota.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetQuotaKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuota<
  TError = Exclude<Awaited<ReturnType<typeof client.quota.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quota.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetQuotaKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quota.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeKey(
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

export function useGetDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-integration-settings'](params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-integration-settings']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-integration-settings'](params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasThanosServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasThanosServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasThanosServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-thanos'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasThanosServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasThanosServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-thanos'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDbaasClickhouseServiceNameUserUserUuidKey() {
  return [
    'dbaas-clickhouse',
    '/dbaas-clickhouse/{service-name}/user/{user-uuid}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasClickhouseServiceNameUserUserUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasClickhouseServiceNameUserUserUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['user']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params)
          .user(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasSettingsPgKey() {
  return ['dbaas-settings-pg', '/dbaas-settings-pg'] as const
}

export function useGetDbaasSettingsPg<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-pg']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasSettingsPgKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-pg'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsPg<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-pg']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasSettingsPgKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-pg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-pg'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetElasticIpIdKey(params: Parameters<(typeof client)['elastic-ip']>[0]) {
  return ['elastic-ip', '/elastic-ip/{id}', params] as const
}

export function useGetElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['elastic-ip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetElasticIpIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['elastic-ip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['elastic-ip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetElasticIpIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['elastic-ip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutElasticIpIdKey() {
  return ['elastic-ip', '/elastic-ip/{id}', 'PUT'] as const
}

export function usePutElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['elastic-ip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutElasticIpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['elastic-ip'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteElasticIpIdKey() {
  return ['elastic-ip', '/elastic-ip/{id}', 'DELETE'] as const
}

export function useDeleteElasticIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['elastic-ip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteElasticIpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['elastic-ip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['elastic-ip']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['elastic-ip'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSksClusterIdInspectionKey(
  params: Parameters<(typeof client)['sks-cluster']>[0],
) {
  return ['sks-cluster', '/sks-cluster/{id}/inspection', params] as const
}

export function useGetSksClusterIdInspection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterIdInspectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params).inspection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksClusterIdInspection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterIdInspectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['inspection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster'](params).inspection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasValkeyNameKey(params: Parameters<(typeof client)['dbaas-valkey']>[0]) {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', params] as const
}

export function useGetDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasValkeyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-valkey'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasValkeyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-valkey'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasValkeyNameKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', 'PUT'] as const
}

export function usePutDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasValkeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasValkeyNameKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', 'POST'] as const
}

export function usePostDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasValkeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasValkeyNameKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}', 'DELETE'] as const
}

export function useDeleteDbaasValkeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasValkeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceIdKey(params: Parameters<typeof client.instance>[0]) {
  return ['instance', '/instance/{id}', params] as const
}

export function useGetInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInstanceIdKey() {
  return ['instance', '/instance/{id}', 'PUT'] as const
}

export function usePutInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceIdKey() {
  return ['instance', '/instance/{id}', 'DELETE'] as const
}

export function useDeleteInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasMysqlNameMigrationStopKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{name}/migration/stop', 'POST'] as const
}

export function usePostDbaasMysqlNameMigrationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasMysqlNameMigrationStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-mysql']>['migration']['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).migration.stop.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVpcVpcIdSubnetIdKey(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
) {
  return ['vpc', '/vpc/{vpc-id}/subnet/{id}', params, params2] as const
}

export function useGetVpcVpcIdSubnetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdSubnetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).subnet(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpcVpcIdSubnetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcVpcIdSubnetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).subnet(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVpcVpcIdSubnetIdKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{id}', 'PUT'] as const
}

export function usePutVpcVpcIdSubnetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVpcVpcIdSubnetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpc(params).subnet(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVpcVpcIdSubnetIdKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{id}', 'DELETE'] as const
}

export function useDeleteVpcVpcIdSubnetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVpcVpcIdSubnetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .vpc(params)
          .subnet(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalEndpointsKey() {
  return ['dbaas-external-endpoints', '/dbaas-external-endpoints'] as const
}

export function useGetDbaasExternalEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-external-endpoints']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-external-endpoints'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-external-endpoints']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-external-endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-external-endpoints'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasKafkaNameMaintenanceStartKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasKafkaNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasKafkaNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-kafka']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSksClusterIdRotateCcmCredentialsKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-ccm-credentials', 'PUT'] as const
}

export function usePutSksClusterIdRotateCcmCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdRotateCcmCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-ccm-credentials']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)['rotate-ccm-credentials'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasPostgresServiceNameConnectionPoolConnectionPoolNameKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
    'PUT',
  ] as const
}

export function usePutDbaasPostgresServiceNameConnectionPoolConnectionPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasPostgresServiceNameConnectionPoolConnectionPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)
          ['connection-pool'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['connection-pool']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)
          ['connection-pool'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKmsKeyKey() {
  return ['kms-key', '/kms-key'] as const
}

export function useGetKmsKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kms-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['kms-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKmsKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['kms-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKmsKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kms-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['kms-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKmsKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['kms-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['kms-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKmsKeyKey() {
  return ['kms-key', '/kms-key', 'POST'] as const
}

export function usePostKmsKey<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kms-key']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['kms-key']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['kms-key']['post']>[0]
      options?: Parameters<(typeof client)['kms-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['kms-key']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['kms-key']['post']>[0]
        options?: Parameters<(typeof client)['kms-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['kms-key']['post']>[0]
            options?: Parameters<(typeof client)['kms-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasThanosNameKey(params: Parameters<(typeof client)['dbaas-thanos']>[0]) {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', params] as const
}

export function useGetDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasThanosNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-thanos'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasThanosNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-thanos'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasThanosNameKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', 'PUT'] as const
}

export function usePutDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasThanosNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-thanos'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasThanosNameKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', 'POST'] as const
}

export function usePostDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasThanosNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-thanos'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasThanosNameKey() {
  return ['dbaas-thanos', '/dbaas-thanos/{name}', 'DELETE'] as const
}

export function useDeleteDbaasThanosName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-thanos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasThanosNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-thanos']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-thanos']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-thanos'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasMigrationStatusNameKey(
  params: Parameters<(typeof client)['dbaas-migration-status']>[0],
) {
  return ['dbaas-migration-status', '/dbaas-migration-status/{name}', params] as const
}

export function useGetDbaasMigrationStatusName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-migration-status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-migration-status']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasMigrationStatusNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-migration-status'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasMigrationStatusName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-migration-status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-migration-status']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasMigrationStatusNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-migration-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-migration-status'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDbaasMysqlServiceNameUserUsernameKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/user/{username}', 'DELETE'] as const
}

export function useDeleteDbaasMysqlServiceNameUserUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasMysqlServiceNameUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['user']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params)
          .user(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSksClusterIdGenerateKarpenterNodepoolKey() {
  return ['sks-cluster', '/sks-cluster/{id}/generate-karpenter-nodepool', 'PUT'] as const
}

export function usePutSksClusterIdGenerateKarpenterNodepool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdGenerateKarpenterNodepoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-nodepool']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)[
          'generate-karpenter-nodepool'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoadBalancerIdKey(params: Parameters<(typeof client)['load-balancer']>[0]) {
  return ['load-balancer', '/load-balancer/{id}', params] as const
}

export function useGetLoadBalancerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['load-balancer']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoadBalancerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['load-balancer'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoadBalancerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['load-balancer']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoadBalancerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['load-balancer'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLoadBalancerIdKey() {
  return ['load-balancer', '/load-balancer/{id}', 'PUT'] as const
}

export function usePutLoadBalancerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLoadBalancerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['load-balancer']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoadBalancerIdKey() {
  return ['load-balancer', '/load-balancer/{id}', 'DELETE'] as const
}

export function useDeleteLoadBalancerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['load-balancer']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoadBalancerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['load-balancer']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['load-balancer']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['load-balancer'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasServiceNameKey() {
  return ['dbaas-service', '/dbaas-service/{name}', 'DELETE'] as const
}

export function useDeleteDbaasServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-service']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-service']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-service']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-service'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVpcVpcIdSubnetSubnetIdDetachKey() {
  return ['vpc', '/vpc/{vpc-id}/subnet/{subnet-id}/detach', 'PUT'] as const
}

export function usePutVpcVpcIdSubnetSubnetIdDetach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpc>[0],
  params2: Parameters<ReturnType<typeof client.vpc>['subnet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVpcVpcIdSubnetSubnetIdDetachKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.vpc>['subnet']>['detach']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .vpc(params)
          .subnet(params2)
          .detach.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasMysqlServiceNameDatabaseKey() {
  return ['dbaas-mysql', '/dbaas-mysql/{service-name}/database', 'POST'] as const
}

export function usePostDbaasMysqlServiceNameDatabase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-mysql']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasMysqlServiceNameDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-mysql']>['database']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-mysql'](params).database.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplateKey(options?: Parameters<typeof client.template.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template', keyArgs] as const
}

export function useGetTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplateKey() {
  return ['template', '/template', 'POST'] as const
}

export function usePostTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.template.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.template.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.template.post>[0]
      options?: Parameters<typeof client.template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.template.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.template.post>[0]
        options?: Parameters<typeof client.template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.template.post>[0]
            options?: Parameters<typeof client.template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnvironmentalImpactReportKey(
  options?: Parameters<(typeof client)['environmental-impact']['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environmental-impact', '/environmental-impact/report', keyArgs] as const
}

export function useGetEnvironmentalImpactReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['environmental-impact']['report']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentalImpactReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['environmental-impact'].report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentalImpactReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['environmental-impact']['report']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentalImpactReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['environmental-impact']['report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['environmental-impact'].report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasSettingsKafkaKey() {
  return ['dbaas-settings-kafka', '/dbaas-settings-kafka'] as const
}

export function useGetDbaasSettingsKafka<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-kafka']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasSettingsKafkaKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-kafka'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsKafka<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-kafka']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbaasSettingsKafkaKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-kafka']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-kafka'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasPostgresServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasPostgresServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasPostgresServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-postgres'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasPostgresServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasPostgresServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-postgres'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIamOrganizationPolicyResetKey() {
  return ['iam-organization-policy:reset', '/iam-organization-policy:reset', 'POST'] as const
}

export function usePostIamOrganizationPolicyReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['iam-organization-policy:reset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['iam-organization-policy:reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[0]
      options?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIamOrganizationPolicyResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['iam-organization-policy:reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[0]
        options?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[0]
            options?: Parameters<(typeof client)['iam-organization-policy:reset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['iam-organization-policy:reset'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasSettingsOpensearchKey() {
  return ['dbaas-settings-opensearch', '/dbaas-settings-opensearch'] as const
}

export function useGetDbaasSettingsOpensearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-opensearch']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsOpensearchKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-opensearch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasSettingsOpensearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dbaas-settings-opensearch']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasSettingsOpensearchKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-settings-opensearch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-settings-opensearch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasExternalEndpointSourceServiceNameAttachKey() {
  return [
    'dbaas-external-endpoint',
    '/dbaas-external-endpoint/{source-service-name}/attach',
    'PUT',
  ] as const
}

export function usePutDbaasExternalEndpointSourceServiceNameAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasExternalEndpointSourceServiceNameAttachKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['attach']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint'](params).attach.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdScheduleDeletionKey() {
  return ['kms-key', '/kms-key/{id}/schedule-deletion', 'POST'] as const
}

export function usePostKmsKeyIdScheduleDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdScheduleDeletionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['schedule-deletion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params)['schedule-deletion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasGrafanaNameKey(params: Parameters<(typeof client)['dbaas-grafana']>[0]) {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', params] as const
}

export function useGetDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasGrafanaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-grafana'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasGrafanaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-grafana'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasGrafanaNameKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', 'PUT'] as const
}

export function usePutDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasGrafanaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-grafana'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasGrafanaNameKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', 'POST'] as const
}

export function usePostDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasGrafanaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-grafana'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasGrafanaNameKey() {
  return ['dbaas-grafana', '/dbaas-grafana/{name}', 'DELETE'] as const
}

export function useDeleteDbaasGrafanaName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-grafana']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasGrafanaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-grafana']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-grafana']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-grafana'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasExternalEndpointRsyslogEndpointIdKey(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
) {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    params,
  ] as const
}

export function useGetDbaasExternalEndpointRsyslogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointRsyslogEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-rsyslog'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasExternalEndpointRsyslogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasExternalEndpointRsyslogEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['dbaas-external-endpoint-rsyslog'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasExternalEndpointRsyslogEndpointIdKey() {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    'PUT',
  ] as const
}

export function usePutDbaasExternalEndpointRsyslogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasExternalEndpointRsyslogEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-rsyslog'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasExternalEndpointRsyslogEndpointIdKey() {
  return [
    'dbaas-external-endpoint-rsyslog',
    '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    'DELETE',
  ] as const
}

export function useDeleteDbaasExternalEndpointRsyslogEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-rsyslog']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasExternalEndpointRsyslogEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-rsyslog']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-rsyslog'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSksClusterIdGenerateKarpenterExoscaleNodeclassKey() {
  return ['sks-cluster', '/sks-cluster/{id}/generate-karpenter-exoscale-nodeclass', 'PUT'] as const
}

export function usePutSksClusterIdGenerateKarpenterExoscaleNodeclass<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdGenerateKarpenterExoscaleNodeclassKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['generate-karpenter-exoscale-nodeclass']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)[
          'generate-karpenter-exoscale-nodeclass'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSksClusterIdNodepoolKey() {
  return ['sks-cluster', '/sks-cluster/{id}/nodepool', 'POST'] as const
}

export function usePostSksClusterIdNodepool<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSksClusterIdNodepoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['nodepool']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params).nodepool.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasExternalEndpointElasticsearchNameKey() {
  return [
    'dbaas-external-endpoint-elasticsearch',
    '/dbaas-external-endpoint-elasticsearch/{name}',
    'POST',
  ] as const
}

export function usePostDbaasExternalEndpointElasticsearchName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint-elasticsearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasExternalEndpointElasticsearchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint-elasticsearch']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint-elasticsearch'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiApiKeyIdRevealKey(params: Parameters<(typeof client.ai)['api-key']>[0]) {
  return ['ai', '/ai/api-key/{id}/reveal', params] as const
}

export function useGetAiApiKeyIdReveal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiApiKeyIdRevealKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['api-key'](params).reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiApiKeyIdReveal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ai)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiApiKeyIdRevealKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ai)['api-key']>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['api-key'](params).reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasOpensearchNameMaintenanceStartKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasOpensearchNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasOpensearchNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-opensearch']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasKafkaNameAclConfigKey(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
) {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/acl-config', params] as const
}

export function useGetDbaasKafkaNameAclConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaNameAclConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-kafka'](params)['acl-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasKafkaNameAclConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasKafkaNameAclConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['acl-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-kafka'](params)['acl-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasKafkaServiceNameUserUsernamePasswordResetKey() {
  return [
    'dbaas-kafka',
    '/dbaas-kafka/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function usePutDbaasKafkaServiceNameUserUsernamePasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasKafkaServiceNameUserUsernamePasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['user']>['password']['reset']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params)
          .user(params2)
          .password.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiApiKeyKey() {
  return ['ai', '/ai/api-key'] as const
}

export function useGetAiApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ai)['api-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['api-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ai)['api-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai['api-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAiApiKeyKey() {
  return ['ai', '/ai/api-key', 'POST'] as const
}

export function usePostAiApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.ai)['api-key']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ai)['api-key']['post']>[0]
      options?: Parameters<(typeof client.ai)['api-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client.ai)['api-key']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ai)['api-key']['post']>[0]
        options?: Parameters<(typeof client.ai)['api-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ai)['api-key']['post']>[0]
            options?: Parameters<(typeof client.ai)['api-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai['api-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdReEncryptKey() {
  return ['kms-key', '/kms-key/{id}/re-encrypt', 'POST'] as const
}

export function usePostKmsKeyIdReEncrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdReEncryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['re-encrypt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params)['re-encrypt'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasOpensearchServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasOpensearchServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['dbaas-opensearch']>['user']
      >['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasOpensearchServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-opensearch'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasOpensearchServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['dbaas-opensearch']>['user']
      >['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasOpensearchServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-opensearch'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasValkeyNameMaintenanceStartKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasValkeyNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasValkeyNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-valkey']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasOpensearchNameKey(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
) {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', params] as const
}

export function useGetDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasOpensearchNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-opensearch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasOpensearchNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-opensearch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasOpensearchNameKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', 'PUT'] as const
}

export function usePutDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasOpensearchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasOpensearchNameKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', 'POST'] as const
}

export function usePostDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasOpensearchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasOpensearchNameKey() {
  return ['dbaas-opensearch', '/dbaas-opensearch/{name}', 'DELETE'] as const
}

export function useDeleteDbaasOpensearchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-opensearch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasOpensearchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-opensearch']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-opensearch'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasExternalEndpointSourceServiceNameDetachKey() {
  return [
    'dbaas-external-endpoint',
    '/dbaas-external-endpoint/{source-service-name}/detach',
    'PUT',
  ] as const
}

export function usePutDbaasExternalEndpointSourceServiceNameDetach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-external-endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasExternalEndpointSourceServiceNameDetachKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-external-endpoint']>['detach']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-external-endpoint'](params).detach.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasValkeyServiceNameUserUsernamePasswordRevealKey(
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

export function useGetDbaasValkeyServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasValkeyServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-valkey'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasValkeyServiceNameUserUsernamePasswordReveal<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']>['password']['reveal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasValkeyServiceNameUserUsernamePasswordRevealKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-valkey'](params)
          .user(params2)
          .password.reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAiQuotaKey() {
  return ['ai', '/ai/quota'] as const
}

export function useGetAiQuota<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.quota.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai.quota.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiQuotaKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.quota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiQuota<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.quota.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai.quota.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAiQuotaKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ai.quota.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.quota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbaasPostgresNameKey(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
) {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', params] as const
}

export function useGetDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasPostgresNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-postgres'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasPostgresNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-postgres'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDbaasPostgresNameKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', 'PUT'] as const
}

export function usePutDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasPostgresNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasPostgresNameKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', 'POST'] as const
}

export function usePostDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasPostgresNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasPostgresNameKey() {
  return ['dbaas-postgres', '/dbaas-postgres/{name}', 'DELETE'] as const
}

export function useDeleteDbaasPostgresName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasPostgresNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-postgres']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasValkeyServiceNameUserKey(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
) {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user', params] as const
}

export function useGetDbaasValkeyServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasValkeyServiceNameUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-valkey'](params).user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasValkeyServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasValkeyServiceNameUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-valkey'](params).user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbaasValkeyServiceNameUserKey() {
  return ['dbaas-valkey', '/dbaas-valkey/{service-name}/user', 'POST'] as const
}

export function usePostDbaasValkeyServiceNameUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-valkey']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasValkeyServiceNameUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dbaas-valkey']>['user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-valkey'](params).user.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSksClusterIdRotateKarpenterCredentialsKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-karpenter-credentials', 'PUT'] as const
}

export function usePutSksClusterIdRotateKarpenterCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdRotateKarpenterCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-karpenter-credentials']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)[
          'rotate-karpenter-credentials'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDbaasIntegrationKey() {
  return ['dbaas-integration', '/dbaas-integration', 'POST'] as const
}

export function usePostDbaasIntegration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dbaas-integration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dbaas-integration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dbaas-integration']['post']>[0]
      options?: Parameters<(typeof client)['dbaas-integration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbaasIntegrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dbaas-integration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dbaas-integration']['post']>[0]
        options?: Parameters<(typeof client)['dbaas-integration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dbaas-integration']['post']>[0]
            options?: Parameters<(typeof client)['dbaas-integration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-integration'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbaasTaskServiceIdKey(
  params: Parameters<(typeof client)['dbaas-task']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-task']>>[0],
) {
  return ['dbaas-task', '/dbaas-task/{service}/{id}', params, params2] as const
}

export function useGetDbaasTaskServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-task']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-task']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasTaskServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-task'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbaasTaskServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-task']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-task']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbaasTaskServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['dbaas-task']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dbaas-task'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSosBucketPresignedUrlKey(
  params: Parameters<typeof client.sos>[0],
  options?: Parameters<ReturnType<typeof client.sos>['presigned-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sos', '/sos/{bucket}/presigned-url', params, keyArgs] as const
}

export function useGetSosBucketPresignedUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sos>['presigned-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSosBucketPresignedUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sos(params)['presigned-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSosBucketPresignedUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sos>['presigned-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSosBucketPresignedUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sos>['presigned-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sos(params)['presigned-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSksClusterIdRotateOperatorsCaKey() {
  return ['sks-cluster', '/sks-cluster/{id}/rotate-operators-ca', 'PUT'] as const
}

export function usePutSksClusterIdRotateOperatorsCa<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdRotateOperatorsCaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sks-cluster']>['rotate-operators-ca']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params)['rotate-operators-ca'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiDeploymentIdApiKeyKey(params: Parameters<typeof client.ai.deployment>[0]) {
  return ['ai', '/ai/deployment/{id}/api-key', params] as const
}

export function useGetAiDeploymentIdApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.deployment>['api-key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentIdApiKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment(params)['api-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiDeploymentIdApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.deployment>['api-key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentIdApiKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['api-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment(params)['api-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAntiAffinityGroupIdKey(
  params: Parameters<(typeof client)['anti-affinity-group']>[0],
) {
  return ['anti-affinity-group', '/anti-affinity-group/{id}', params] as const
}

export function useGetAntiAffinityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['anti-affinity-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAntiAffinityGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['anti-affinity-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAntiAffinityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['anti-affinity-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAntiAffinityGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['anti-affinity-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAntiAffinityGroupIdKey() {
  return ['anti-affinity-group', '/anti-affinity-group/{id}', 'DELETE'] as const
}

export function useDeleteAntiAffinityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['anti-affinity-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAntiAffinityGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['anti-affinity-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['anti-affinity-group']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['anti-affinity-group'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdReplicateKey() {
  return ['kms-key', '/kms-key/{id}/replicate', 'POST'] as const
}

export function usePostKmsKeyIdReplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['replicate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['replicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdReplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['replicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kms-key']>['replicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params).replicate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSksClusterVersionKey(
  options?: Parameters<(typeof client)['sks-cluster-version']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sks-cluster-version', '/sks-cluster-version', keyArgs] as const
}

export function useGetSksClusterVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sks-cluster-version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster-version'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSksClusterVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sks-cluster-version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSksClusterVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['sks-cluster-version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sks-cluster-version'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceKey(options?: Parameters<typeof client.instance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance', keyArgs] as const
}

export function useGetInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstanceKey() {
  return ['instance', '/instance', 'POST'] as const
}

export function usePostInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.post>[0]
      options?: Parameters<typeof client.instance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.instance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.post>[0]
        options?: Parameters<typeof client.instance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.post>[0]
            options?: Parameters<typeof client.instance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIamRoleKey() {
  return ['iam-role', '/iam-role'] as const
}

export function useGetIamRole<
  TError = Exclude<Awaited<ReturnType<(typeof client)['iam-role']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['iam-role']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIamRoleKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['iam-role'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIamRole<
  TError = Exclude<Awaited<ReturnType<(typeof client)['iam-role']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['iam-role']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIamRoleKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['iam-role']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['iam-role'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIamRoleKey() {
  return ['iam-role', '/iam-role', 'POST'] as const
}

export function usePostIamRole<
  TError = Exclude<Awaited<ReturnType<(typeof client)['iam-role']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['iam-role']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['iam-role']['post']>[0]
      options?: Parameters<(typeof client)['iam-role']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIamRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['iam-role']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['iam-role']['post']>[0]
        options?: Parameters<(typeof client)['iam-role']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['iam-role']['post']>[0]
            options?: Parameters<(typeof client)['iam-role']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['iam-role'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrivateNetworkIdFieldKey() {
  return ['private-network', '/private-network/{id}/{field}', 'DELETE'] as const
}

export function useDeletePrivateNetworkIdField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['private-network']>[0],
  params2: Parameters<ReturnType<(typeof client)['private-network']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['private-network']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrivateNetworkIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['private-network']>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['private-network']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['private-network']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['private-network']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['private-network'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserKey() {
  return ['user', '/user'] as const
}

export function useGetUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserKey() {
  return ['user', '/user', 'POST'] as const
}

export function usePostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.post>[0]
        options?: Parameters<typeof client.user.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.post>[0]
            options?: Parameters<typeof client.user.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasClickhouseNameMaintenanceStartKey() {
  return ['dbaas-clickhouse', '/dbaas-clickhouse/{name}/maintenance/start', 'PUT'] as const
}

export function usePutDbaasClickhouseNameMaintenanceStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-clickhouse']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasClickhouseNameMaintenanceStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['dbaas-clickhouse']>['maintenance']['start']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['dbaas-clickhouse'](params).maintenance.start.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiDeploymentIdLogsKey(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: Parameters<ReturnType<typeof client.ai.deployment>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/deployment/{id}/logs', params, keyArgs] as const
}

export function useGetAiDeploymentIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.deployment>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiDeploymentIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.deployment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai.deployment>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiDeploymentIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai.deployment>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai.deployment(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSksClusterIdUpgradeKey() {
  return ['sks-cluster', '/sks-cluster/{id}/upgrade', 'PUT'] as const
}

export function usePutSksClusterIdUpgrade<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sks-cluster']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSksClusterIdUpgradeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sks-cluster']>['upgrade']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sks-cluster'](params).upgrade.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdCancelDeletionKey() {
  return ['kms-key', '/kms-key/{id}/cancel-deletion', 'POST'] as const
}

export function usePostKmsKeyIdCancelDeletion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdCancelDeletionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['cancel-deletion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params)['cancel-deletion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKmsKeyIdGenerateDataKeyKey() {
  return ['kms-key', '/kms-key/{id}/generate-data-key', 'POST'] as const
}

export function usePostKmsKeyIdGenerateDataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['kms-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKmsKeyIdGenerateDataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kms-key']>['generate-data-key']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['kms-key'](params)['generate-data-key'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVpcIdKey(params: Parameters<typeof client.vpc>[0]) {
  return ['vpc', '/vpc/{id}', params] as const
}

export function useGetVpcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpc>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVpcIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpc>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVpcIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpc(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVpcIdKey() {
  return ['vpc', '/vpc/{id}', 'PUT'] as const
}

export function usePutVpcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vpc>['put']>[0]
        options?: Parameters<ReturnType<typeof client.vpc>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVpcIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.vpc>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vpc>['put']>[0]
        options?: Parameters<ReturnType<typeof client.vpc>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.vpc>['put']>[0]
            options?: Parameters<ReturnType<typeof client.vpc>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpc(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVpcIdKey() {
  return ['vpc', '/vpc/{id}', 'DELETE'] as const
}

export function useDeleteVpcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpc>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.vpc>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vpc>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.vpc>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVpcIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpc>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vpc>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.vpc>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.vpc>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.vpc>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpc(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockStorageKey(
  options?: Parameters<(typeof client)['block-storage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['block-storage', '/block-storage', keyArgs] as const
}

export function useGetBlockStorage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['block-storage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['block-storage']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['block-storage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['block-storage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockStorage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['block-storage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['block-storage']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['block-storage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockStorageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['block-storage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['block-storage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBlockStorageKey() {
  return ['block-storage', '/block-storage', 'POST'] as const
}

export function usePostBlockStorage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['block-storage']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['block-storage']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['block-storage']['post']>[0]
      options?: Parameters<(typeof client)['block-storage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBlockStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['block-storage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['block-storage']['post']>[0]
        options?: Parameters<(typeof client)['block-storage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['block-storage']['post']>[0]
            options?: Parameters<(typeof client)['block-storage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['block-storage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDbaasKafkaNameTopicAclConfigAclIdKey() {
  return ['dbaas-kafka', '/dbaas-kafka/{name}/topic/acl-config/{acl-id}', 'DELETE'] as const
}

export function useDeleteDbaasKafkaNameTopicAclConfigAclId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dbaas-kafka']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbaasKafkaNameTopicAclConfigAclIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['dbaas-kafka']>['topic']['acl-config']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-kafka'](params)
          .topic['acl-config'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDbaasPostgresServiceNameUserUsernamePasswordResetKey() {
  return [
    'dbaas-postgres',
    '/dbaas-postgres/{service-name}/user/{username}/password/reset',
    'PUT',
  ] as const
}

export function usePutDbaasPostgresServiceNameUserUsernamePasswordReset<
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
>(
  params: Parameters<(typeof client)['dbaas-postgres']>[0],
  params2: Parameters<ReturnType<(typeof client)['dbaas-postgres']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDbaasPostgresServiceNameUserUsernamePasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['dbaas-postgres'](params)
          .user(params2)
          .password.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
