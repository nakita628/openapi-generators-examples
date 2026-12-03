import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ClustersClusterArnScramSecretsQueryKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/scram-secrets', params, keyArgs] as const
}

export function getV1ClustersClusterArnScramSecretsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterArnScramSecretsQueryKey>
  >({
    queryKey: getV1ClustersClusterArnScramSecretsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        ['scram-secrets'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ClustersClusterArnScramSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnScramSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ClustersClusterArnScramSecretsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ClustersClusterArnScramSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnScramSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ClustersClusterArnScramSecretsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ClustersClusterArnScramSecretsMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/scram-secrets', 'POST'] as const
}

export function getPostV1ClustersClusterArnScramSecretsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClustersClusterArnScramSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params)['scram-secrets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ClustersClusterArnScramSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ClustersClusterArnScramSecretsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ClustersClusterArnScramSecretsMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/scram-secrets', 'PATCH'] as const
}

export function getPatchV1ClustersClusterArnScramSecretsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ClustersClusterArnScramSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params)['scram-secrets'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ClustersClusterArnScramSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ClustersClusterArnScramSecretsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ClustersQueryKey(options?: Parameters<typeof client.v1.clusters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters', keyArgs] as const
}

export function getV1ClustersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.clusters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersQueryKey>
  >({
    queryKey: getV1ClustersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Clusters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Clusters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ClustersMutationKey() {
  return ['v1', '/v1/clusters', 'POST'] as const
}

export function getPostV1ClustersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.clusters.post>[0]
      options?: Parameters<typeof client.v1.clusters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.clusters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.clusters.post>[0]
          options?: Parameters<typeof client.v1.clusters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ClustersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClustersQueryKey(
  options?: Parameters<typeof client.api.v2.clusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/clusters', keyArgs] as const
}

export function getApiV2ClustersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.clusters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClustersQueryKey>
  >({
    queryKey: getApiV2ClustersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Clusters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Clusters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2ClustersMutationKey() {
  return ['api', '/api/v2/clusters', 'POST'] as const
}

export function getPostApiV2ClustersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.clusters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.clusters.post>[0]
      options?: Parameters<typeof client.api.v2.clusters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.clusters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.clusters.post>[0]
          options?: Parameters<typeof client.api.v2.clusters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ClustersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConfigurationsQueryKey(
  options?: Parameters<typeof client.v1.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations', keyArgs] as const
}

export function getV1ConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.configurations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsQueryKey>
  >({
    queryKey: getV1ConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Configurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Configurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ConfigurationsMutationKey() {
  return ['v1', '/v1/configurations', 'POST'] as const
}

export function getPostV1ConfigurationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.configurations.post>[0]
      options?: Parameters<typeof client.v1.configurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.configurations.post>[0]
          options?: Parameters<typeof client.v1.configurations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1VpcConnectionMutationKey() {
  return ['v1', '/v1/vpc-connection', 'POST'] as const
}

export function getPostV1VpcConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['vpc-connection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['vpc-connection']['post']>[0]
      options?: Parameters<(typeof client.v1)['vpc-connection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VpcConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['vpc-connection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VpcConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['vpc-connection']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['vpc-connection']['post']>[0]
          options?: Parameters<(typeof client.v1)['vpc-connection']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1VpcConnectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ClustersClusterArnQueryKey(params: Parameters<typeof client.v1.clusters>[0]) {
  return ['v1', '/v1/clusters/{clusterArn}', params] as const
}

export function getV1ClustersClusterArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterArnQueryKey>
  >({
    queryKey: getV1ClustersClusterArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ClustersClusterArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ClustersClusterArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ClustersClusterArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ClustersClusterArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1ClustersClusterArnMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}', 'DELETE'] as const
}

export function getDeleteV1ClustersClusterArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ClustersClusterArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ClustersClusterArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ClustersClusterArnMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ClustersClusterArnPolicyQueryKey(
  params: Parameters<typeof client.v1.clusters>[0],
) {
  return ['v1', '/v1/clusters/{clusterArn}/policy', params] as const
}

export function getV1ClustersClusterArnPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterArnPolicyQueryKey>
  >({
    queryKey: getV1ClustersClusterArnPolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ClustersClusterArnPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ClustersClusterArnPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ClustersClusterArnPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ClustersClusterArnPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnPolicyMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/policy', 'PUT'] as const
}

export function getPutV1ClustersClusterArnPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnPolicyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ClustersClusterArnPolicyMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/policy', 'DELETE'] as const
}

export function getDeleteV1ClustersClusterArnPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ClustersClusterArnPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ClustersClusterArnPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ClustersClusterArnPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConfigurationsArnQueryKey(
  params: Parameters<typeof client.v1.configurations>[0],
) {
  return ['v1', '/v1/configurations/{arn}', params] as const
}

export function getV1ConfigurationsArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsArnQueryKey>
  >({
    queryKey: getV1ConfigurationsArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigurationsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigurationsArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigurationsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigurationsArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ConfigurationsArnMutationKey() {
  return ['v1', '/v1/configurations/{arn}', 'PUT'] as const
}

export function getPutV1ConfigurationsArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.configurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.configurations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.configurations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConfigurationsArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configurations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConfigurationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.configurations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.configurations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ConfigurationsArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ConfigurationsArnMutationKey() {
  return ['v1', '/v1/configurations/{arn}', 'DELETE'] as const
}

export function getDeleteV1ConfigurationsArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.configurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConfigurationsArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configurations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConfigurationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ConfigurationsArnMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1VpcConnectionArnQueryKey(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
) {
  return ['v1', '/v1/vpc-connection/{arn}', params] as const
}

export function getV1VpcConnectionArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1VpcConnectionArnQueryKey>
  >({
    queryKey: getV1VpcConnectionArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['vpc-connection'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1VpcConnectionArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VpcConnectionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VpcConnectionArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VpcConnectionArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VpcConnectionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VpcConnectionArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1VpcConnectionArnMutationKey() {
  return ['v1', '/v1/vpc-connection/{arn}', 'DELETE'] as const
}

export function getDeleteV1VpcConnectionArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['vpc-connection']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1VpcConnectionArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['vpc-connection'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1VpcConnectionArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1VpcConnectionArnMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClustersClusterArnQueryKey(
  params: Parameters<typeof client.api.v2.clusters>[0],
) {
  return ['api', '/api/v2/clusters/{clusterArn}', params] as const
}

export function getApiV2ClustersClusterArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.clusters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClustersClusterArnQueryKey>
  >({
    queryKey: getApiV2ClustersClusterArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .clusters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ClustersClusterArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClustersClusterArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ClustersClusterArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ClustersClusterArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClustersClusterArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ClustersClusterArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OperationsClusterOperationArnQueryKey(
  params: Parameters<typeof client.v1.operations>[0],
) {
  return ['v1', '/v1/operations/{clusterOperationArn}', params] as const
}

export function getV1OperationsClusterOperationArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.operations>[0],
  options?: Parameters<ReturnType<typeof client.v1.operations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OperationsClusterOperationArnQueryKey>
  >({
    queryKey: getV1OperationsClusterOperationArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .operations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OperationsClusterOperationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.operations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OperationsClusterOperationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OperationsClusterOperationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OperationsClusterOperationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.operations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OperationsClusterOperationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OperationsClusterOperationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2OperationsClusterOperationArnQueryKey(
  params: Parameters<typeof client.api.v2.operations>[0],
) {
  return ['api', '/api/v2/operations/{clusterOperationArn}', params] as const
}

export function getApiV2OperationsClusterOperationArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.operations>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.operations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2OperationsClusterOperationArnQueryKey>
  >({
    queryKey: getApiV2OperationsClusterOperationArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .operations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2OperationsClusterOperationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.operations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2OperationsClusterOperationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2OperationsClusterOperationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2OperationsClusterOperationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.operations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2OperationsClusterOperationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2OperationsClusterOperationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConfigurationsArnRevisionsRevisionQueryKey(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
) {
  return ['v1', '/v1/configurations/{arn}/revisions/{revision}', params, params2] as const
}

export function getV1ConfigurationsArnRevisionsRevisionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsArnRevisionsRevisionQueryKey>
  >({
    queryKey: getV1ConfigurationsArnRevisionsRevisionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configurations(params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigurationsArnRevisionsRevision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsArnRevisionsRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigurationsArnRevisionsRevisionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigurationsArnRevisionsRevision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsArnRevisionsRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigurationsArnRevisionsRevisionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ClustersClusterArnBootstrapBrokersQueryKey(
  params: Parameters<typeof client.v1.clusters>[0],
) {
  return ['v1', '/v1/clusters/{clusterArn}/bootstrap-brokers', params] as const
}

export function getV1ClustersClusterArnBootstrapBrokersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterArnBootstrapBrokersQueryKey>
  >({
    queryKey: getV1ClustersClusterArnBootstrapBrokersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        ['bootstrap-brokers'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ClustersClusterArnBootstrapBrokers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnBootstrapBrokersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ClustersClusterArnBootstrapBrokersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ClustersClusterArnBootstrapBrokers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnBootstrapBrokersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ClustersClusterArnBootstrapBrokersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CompatibleKafkaVersionsQueryKey(
  options?: Parameters<(typeof client.v1)['compatible-kafka-versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/compatible-kafka-versions', keyArgs] as const
}

export function getV1CompatibleKafkaVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['compatible-kafka-versions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CompatibleKafkaVersionsQueryKey>
  >({
    queryKey: getV1CompatibleKafkaVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['compatible-kafka-versions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CompatibleKafkaVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompatibleKafkaVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['compatible-kafka-versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CompatibleKafkaVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CompatibleKafkaVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompatibleKafkaVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['compatible-kafka-versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CompatibleKafkaVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ClustersClusterArnOperationsQueryKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/operations', params, keyArgs] as const
}

export function getV1ClustersClusterArnOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterArnOperationsQueryKey>
  >({
    queryKey: getV1ClustersClusterArnOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ClustersClusterArnOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ClustersClusterArnOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ClustersClusterArnOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ClustersClusterArnOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ClustersClusterArnOperationsQueryKey(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.clusters>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/clusters/{clusterArn}/operations', params, keyArgs] as const
}

export function getApiV2ClustersClusterArnOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.clusters>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClustersClusterArnOperationsQueryKey>
  >({
    queryKey: getApiV2ClustersClusterArnOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .clusters(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ClustersClusterArnOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClustersClusterArnOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ClustersClusterArnOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ClustersClusterArnOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClustersClusterArnOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ClustersClusterArnOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConfigurationsArnRevisionsQueryKey(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations/{arn}/revisions', params, keyArgs] as const
}

export function getV1ConfigurationsArnRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsArnRevisionsQueryKey>
  >({
    queryKey: getV1ConfigurationsArnRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configurations(params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigurationsArnRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsArnRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigurationsArnRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigurationsArnRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsArnRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigurationsArnRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1KafkaVersionsQueryKey(
  options?: Parameters<(typeof client.v1)['kafka-versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/kafka-versions', keyArgs] as const
}

export function getV1KafkaVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['kafka-versions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1KafkaVersionsQueryKey>
  >({
    queryKey: getV1KafkaVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['kafka-versions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1KafkaVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KafkaVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['kafka-versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1KafkaVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1KafkaVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KafkaVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['kafka-versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1KafkaVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ClustersClusterArnNodesQueryKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/nodes', params, keyArgs] as const
}

export function getV1ClustersClusterArnNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterArnNodesQueryKey>
  >({
    queryKey: getV1ClustersClusterArnNodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ClustersClusterArnNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ClustersClusterArnNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ClustersClusterArnNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ClustersClusterArnNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TagsResourceArnQueryKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{resourceArn}', params] as const
}

export function getV1TagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TagsResourceArnQueryKey>
  >({
    queryKey: getV1TagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TagsResourceArnMutationKey() {
  return ['v1', '/v1/tags/{resourceArn}', 'POST'] as const
}

export function getPostV1TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ClustersClusterArnClientVpcConnectionsQueryKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/client-vpc-connections', params, keyArgs] as const
}

export function getV1ClustersClusterArnClientVpcConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterArnClientVpcConnectionsQueryKey>
  >({
    queryKey: getV1ClustersClusterArnClientVpcConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        ['client-vpc-connections'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ClustersClusterArnClientVpcConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnClientVpcConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ClustersClusterArnClientVpcConnectionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ClustersClusterArnClientVpcConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ClustersClusterArnClientVpcConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ClustersClusterArnClientVpcConnectionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1VpcConnectionsQueryKey(
  options?: Parameters<(typeof client.v1)['vpc-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/vpc-connections', keyArgs] as const
}

export function getV1VpcConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['vpc-connections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1VpcConnectionsQueryKey>
  >({
    queryKey: getV1VpcConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['vpc-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1VpcConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VpcConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['vpc-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VpcConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VpcConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VpcConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['vpc-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VpcConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnClientVpcConnectionMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/client-vpc-connection', 'PUT'] as const
}

export function getPutV1ClustersClusterArnClientVpcConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnClientVpcConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        ['client-vpc-connection'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnClientVpcConnection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnClientVpcConnectionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnRebootBrokerMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/reboot-broker', 'PUT'] as const
}

export function getPutV1ClustersClusterArnRebootBrokerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnRebootBrokerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params)['reboot-broker'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnRebootBroker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnRebootBrokerMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnNodesCountMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/nodes/count', 'PUT'] as const
}

export function getPutV1ClustersClusterArnNodesCountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnNodesCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).nodes.count.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnNodesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnNodesCountMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnNodesTypeMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/nodes/type', 'PUT'] as const
}

export function getPutV1ClustersClusterArnNodesTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnNodesTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).nodes.type.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnNodesType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnNodesTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnNodesStorageMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/nodes/storage', 'PUT'] as const
}

export function getPutV1ClustersClusterArnNodesStorageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnNodesStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).nodes.storage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnNodesStorage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnNodesStorageMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnConnectivityMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/connectivity', 'PUT'] as const
}

export function getPutV1ClustersClusterArnConnectivityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['connectivity']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['connectivity']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnConnectivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).connectivity.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnConnectivity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['connectivity']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['connectivity']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnConnectivityMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnConfigurationMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/configuration', 'PUT'] as const
}

export function getPutV1ClustersClusterArnConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['configuration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnVersionMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/version', 'PUT'] as const
}

export function getPutV1ClustersClusterArnVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['version']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['version']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).version.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['version']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['version']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnVersionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnMonitoringMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/monitoring', 'PUT'] as const
}

export function getPutV1ClustersClusterArnMonitoringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['monitoring']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['monitoring']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnMonitoringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).monitoring.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnMonitoring<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['monitoring']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['monitoring']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnMonitoringMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ClustersClusterArnSecurityMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/security', 'PATCH'] as const
}

export function getPatchV1ClustersClusterArnSecurityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['security']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['security']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ClustersClusterArnSecurityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).security.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ClustersClusterArnSecurity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['security']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['security']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ClustersClusterArnSecurityMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ClustersClusterArnStorageMutationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/storage', 'PUT'] as const
}

export function getPutV1ClustersClusterArnStorageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['storage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['storage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ClustersClusterArnStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).storage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ClustersClusterArnStorage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['storage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['storage']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ClustersClusterArnStorageMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
