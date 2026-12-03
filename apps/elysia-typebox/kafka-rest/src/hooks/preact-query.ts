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

export function getClustersKey() {
  return ['clusters'] as const
}

export function getClustersQueryKey() {
  return ['clusters', '/clusters'] as const
}

export function getClustersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.get>>['error'], null>,
>(options?: Parameters<typeof client.clusters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClustersQueryKey>
  >({
    queryKey: getClustersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClusters<
  TData = Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClusters<
  TData = Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClustersClusterIdQueryKey(params: Parameters<typeof client.clusters>[0]) {
  return ['clusters', '/clusters/{cluster_id}', params] as const
}

export function getClustersClusterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdQueryKey>
  >({
    queryKey: getClustersClusterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClustersClusterIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClustersClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClustersClusterIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClustersClusterIdAclsBatchMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/acls:batch', 'POST'] as const
}

export function getPostClustersClusterIdAclsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls:batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['acls:batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['acls:batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['acls:batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdAclsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(params)['acls:batch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdAclsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls:batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['acls:batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.clusters>['acls:batch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.clusters>['acls:batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersClusterIdAclsBatchMutationOptions<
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

export function getClustersClusterIdAclsQueryKey(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['acls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{cluster_id}/acls', params, keyArgs] as const
}

export function getClustersClusterIdAclsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['acls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdAclsQueryKey>
  >({
    queryKey: getClustersClusterIdAclsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .acls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdAcls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdAclsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['acls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdAclsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdAcls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdAclsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['acls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdAclsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClustersClusterIdAclsMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/acls', 'POST'] as const
}

export function getPostClustersClusterIdAclsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['acls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['acls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdAclsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(params).acls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdAcls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.clusters>['acls']['post']>[0]
          options?: Parameters<ReturnType<typeof client.clusters>['acls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersClusterIdAclsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteClustersClusterIdAclsMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/acls', 'DELETE'] as const
}

export function getDeleteClustersClusterIdAclsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clusters>['acls']['delete']>[0]
      options: Parameters<ReturnType<typeof client.clusters>['acls']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersClusterIdAclsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(params).acls.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersClusterIdAcls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.clusters>['acls']['delete']>[0]
          options: Parameters<ReturnType<typeof client.clusters>['acls']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClustersClusterIdAclsMutationOptions<TError, TOnMutateResult>(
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

export function getClustersClusterIdBrokerConfigsQueryKey(
  params: Parameters<typeof client.clusters>[0],
) {
  return ['clusters', '/clusters/{cluster_id}/broker-configs', params] as const
}

export function getClustersClusterIdBrokerConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['broker-configs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokerConfigsQueryKey>
  >({
    queryKey: getClustersClusterIdBrokerConfigsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['broker-configs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokerConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokerConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['broker-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokerConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokerConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokerConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['broker-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokerConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClustersClusterIdBrokerConfigsAlterMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/broker-configs:alter', 'POST'] as const
}

export function getPostClustersClusterIdBrokerConfigsAlterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['broker-configs:alter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs:alter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['broker-configs:alter']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['broker-configs:alter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdBrokerConfigsAlterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        ['broker-configs:alter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdBrokerConfigsAlter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['broker-configs:alter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs:alter']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.clusters>['broker-configs:alter']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.clusters>['broker-configs:alter']['post']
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
  const mutationDefaults = getPostClustersClusterIdBrokerConfigsAlterMutationOptions<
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

export function getClustersClusterIdBrokerConfigsNameQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
) {
  return ['clusters', '/clusters/{cluster_id}/broker-configs/{name}', params, params2] as const
}

export function getClustersClusterIdBrokerConfigsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokerConfigsNameQueryKey>
  >({
    queryKey: getClustersClusterIdBrokerConfigsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['broker-configs'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokerConfigsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokerConfigsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokerConfigsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokerConfigsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokerConfigsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokerConfigsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutClustersClusterIdBrokerConfigsNameMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/broker-configs/{name}', 'PUT'] as const
}

export function getPutClustersClusterIdBrokerConfigsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClustersClusterIdBrokerConfigsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        ['broker-configs'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClustersClusterIdBrokerConfigsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['put']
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
  const mutationDefaults = getPutClustersClusterIdBrokerConfigsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteClustersClusterIdBrokerConfigsNameMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/broker-configs/{name}', 'DELETE'] as const
}

export function getDeleteClustersClusterIdBrokerConfigsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersClusterIdBrokerConfigsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        ['broker-configs'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersClusterIdBrokerConfigsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['delete']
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
  const mutationDefaults = getDeleteClustersClusterIdBrokerConfigsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersQueryKey(params: Parameters<typeof client.clusters>[0]) {
  return ['clusters', '/clusters/{cluster_id}/brokers', params] as const
}

export function getClustersClusterIdBrokersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['brokers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokersQueryKey>
  >({
    queryKey: getClustersClusterIdBrokersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['brokers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['brokers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersBrokerIdQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
) {
  return ['clusters', '/clusters/{cluster_id}/brokers/{broker_id}', params, params2] as const
}

export function getClustersClusterIdBrokersBrokerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokersBrokerIdQueryKey>
  >({
    queryKey: getClustersClusterIdBrokersBrokerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokersBrokerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokersBrokerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersConfigsQueryKey(
  params: Parameters<typeof client.clusters>[0],
) {
  return ['clusters', '/clusters/{cluster_id}/brokers/-/configs', params] as const
}

export function getClustersClusterIdBrokersConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokersConfigsQueryKey>
  >({
    queryKey: getClustersClusterIdBrokersConfigsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers['-'].configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokersConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokersConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokersConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokersConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersBrokerIdConfigsQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}/configs',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdBrokersBrokerIdConfigsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsQueryKey>
  >({
    queryKey: getClustersClusterIdBrokersBrokerIdConfigsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers(params2)
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokersBrokerIdConfigs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdConfigsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokersBrokerIdConfigs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdConfigsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClustersClusterIdBrokersBrokerIdConfigsAlterMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/brokers/{broker_id}/configs:alter', 'POST'] as const
}

export function getPostClustersClusterIdBrokersBrokerIdConfigsAlterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdBrokersBrokerIdConfigsAlterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers(params2)
        ['configs:alter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdBrokersBrokerIdConfigsAlter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs:alter']['post']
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
  const mutationDefaults = getPostClustersClusterIdBrokersBrokerIdConfigsAlterMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}/configs/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getClustersClusterIdBrokersBrokerIdConfigsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey>
  >({
    queryKey: getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers(params2)
        .configs(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokersBrokerIdConfigsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdConfigsNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokersBrokerIdConfigsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdConfigsNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutClustersClusterIdBrokersBrokerIdConfigsNameMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/brokers/{broker_id}/configs/{name}', 'PUT'] as const
}

export function getPutClustersClusterIdBrokersBrokerIdConfigsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClustersClusterIdBrokersBrokerIdConfigsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers(params2)
        .configs(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClustersClusterIdBrokersBrokerIdConfigsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['put']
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
  const mutationDefaults = getPutClustersClusterIdBrokersBrokerIdConfigsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteClustersClusterIdBrokersBrokerIdConfigsNameMutationKey() {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}/configs/{name}',
    'DELETE',
  ] as const
}

export function getDeleteClustersClusterIdBrokersBrokerIdConfigsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersClusterIdBrokersBrokerIdConfigsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers(params2)
        .configs(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersClusterIdBrokersBrokerIdConfigsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
            >['delete']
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
  const mutationDefaults = getDeleteClustersClusterIdBrokersBrokerIdConfigsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}/partition-replicas',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey>
  >({
    queryKey: getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .brokers(params2)
        ['partition-replicas'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdBrokersBrokerIdPartitionReplicas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdBrokersBrokerIdPartitionReplicas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['brokers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsQueryKey(
  params: Parameters<typeof client.clusters>[0],
) {
  return ['clusters', '/clusters/{cluster_id}/consumer-groups', params] as const
}

export function getClustersClusterIdConsumerGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['consumer-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdConsumerGroupsQueryKey>
  >({
    queryKey: getClustersClusterIdConsumerGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['consumer-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['consumer-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey>
  >({
    queryKey: getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey>
  >({
    queryKey: getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        .consumers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupIdConsumers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupIdConsumers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lag-summary',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey>
  >({
    queryKey: getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        ['lag-summary'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.clusters>['consumer-groups']
              >['lag-summary']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.clusters>['consumer-groups']
              >['lag-summary']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lags',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey>
  >({
    queryKey: getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        .lags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupIdLags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupIdLags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
    >['partitions']
  >[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lags/{topic_name}/partitions/{partition_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
          >['partitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
          >['partitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
    >['partitions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
      >['partitions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
            >['partitions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey
    >
  >({
    queryKey:
      getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        .lags(params3)
        .partitions(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
          >['partitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
          >['partitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
    >['partitions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
                >['partitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
        >['partitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
          >['partitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
          >['partitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
    >['partitions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
                >['partitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
        >['partitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey>
  >({
    queryKey: getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        .consumers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}/assignments',
    params,
    params2,
    params3,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['assignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
          >['assignments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey
    >
  >({
    queryKey:
      getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        .consumers(params3)
        .assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
              >['assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
              >['assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['assignments']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']
    >['partitions']
  >[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}/assignments/{topic_name}/partitions/{partition_id}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
            >['assignments']
          >['partitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
            >['assignments']
          >['partitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['assignments']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']
    >['partitions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']
      >['partitions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
              >['assignments']
            >['partitions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey
    >
  >({
    queryKey:
      getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        ['consumer-groups'](params2)
        .consumers(params3)
        .assignments(params4)
        .partitions(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
            >['assignments']
          >['partitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
            >['assignments']
          >['partitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['assignments']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']
    >['partitions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
                  >['assignments']
                >['partitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
          >['assignments']
        >['partitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
            >['assignments']
          >['partitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
            >['assignments']
          >['partitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['assignments']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']
    >['partitions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
                  >['assignments']
                >['partitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
          >['assignments']
        >['partitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsQueryKey(params: Parameters<typeof client.clusters>[0]) {
  return ['clusters', '/clusters/{cluster_id}/topics', params] as const
}

export function getClustersClusterIdTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClustersClusterIdTopicsMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/topics', 'POST'] as const
}

export function getPostClustersClusterIdTopicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['topics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['topics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(params).topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.clusters>['topics']['post']>[0]
          options?: Parameters<ReturnType<typeof client.clusters>['topics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersClusterIdTopicsMutationOptions<TError, TOnMutateResult>(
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

export function getClustersClusterIdTopicsTopicNameQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getClustersClusterIdTopicsTopicNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNameQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteClustersClusterIdTopicsTopicNameMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/topics/{topic_name}', 'DELETE'] as const
}

export function getDeleteClustersClusterIdTopicsTopicNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersClusterIdTopicsTopicNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(params).topics(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersClusterIdTopicsTopicName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['delete']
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
  const mutationDefaults = getDeleteClustersClusterIdTopicsTopicNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchClustersClusterIdTopicsTopicNameMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/topics/{topic_name}', 'PATCH'] as const
}

export function getPatchClustersClusterIdTopicsTopicNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClustersClusterIdTopicsTopicNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(params).topics(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchClustersClusterIdTopicsTopicName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchClustersClusterIdTopicsTopicNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNameConfigsQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/configs',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdTopicsTopicNameConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNameConfigsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNameConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNameConfigsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNameConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNameConfigsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClustersClusterIdTopicsTopicNameConfigsAlterMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/topics/{topic_name}/configs:alter', 'POST'] as const
}

export function getPostClustersClusterIdTopicsTopicNameConfigsAlterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdTopicsTopicNameConfigsAlterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        ['configs:alter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdTopicsTopicNameConfigsAlter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['configs:alter']['post']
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
  const mutationDefaults = getPostClustersClusterIdTopicsTopicNameConfigsAlterMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNameConfigsNameQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/configs/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getClustersClusterIdTopicsTopicNameConfigsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsNameQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNameConfigsNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .configs(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNameConfigsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNameConfigsNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNameConfigsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNameConfigsNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutClustersClusterIdTopicsTopicNameConfigsNameMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/topics/{topic_name}/configs/{name}', 'PUT'] as const
}

export function getPutClustersClusterIdTopicsTopicNameConfigsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClustersClusterIdTopicsTopicNameConfigsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .configs(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClustersClusterIdTopicsTopicNameConfigsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['put']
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
  const mutationDefaults = getPutClustersClusterIdTopicsTopicNameConfigsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteClustersClusterIdTopicsTopicNameConfigsNameMutationKey() {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/configs/{name}',
    'DELETE',
  ] as const
}

export function getDeleteClustersClusterIdTopicsTopicNameConfigsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersClusterIdTopicsTopicNameConfigsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .configs(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersClusterIdTopicsTopicNameConfigsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']
            >['delete']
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
  const mutationDefaults = getDeleteClustersClusterIdTopicsTopicNameConfigsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
    >['offset']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/offset',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['offset']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['offset']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
    >['offset']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['offset']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .partitions(params3)
        .offset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['offset']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['offset']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['offset']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
      >['offset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['offset']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['offset']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['offset']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
      >['offset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNamePartitionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .partitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNamePartitions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNamePartitions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .partitions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNamePartitionsPartitionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNamePartitionsPartitionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsPartitionsReassignmentQueryKey(
  params: Parameters<typeof client.clusters>[0],
) {
  return ['clusters', '/clusters/{cluster_id}/topics/-/partitions/-/reassignment', params] as const
}

export function getClustersClusterIdTopicsPartitionsReassignmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<
    ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.clusters
          >['topics']['-']['partitions']['-']['reassignment']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsPartitionsReassignmentQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsPartitionsReassignmentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics['-'].partitions['-'].reassignment.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsPartitionsReassignment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.clusters
              >['topics']['-']['partitions']['-']['reassignment']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsPartitionsReassignmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsPartitionsReassignmentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsPartitionsReassignment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.clusters
              >['topics']['-']['partitions']['-']['reassignment']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsPartitionsReassignmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsPartitionsReassignmentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/-/reassignment',
    params,
    params2,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.clusters>['topics']
        >['partitions']['-']['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.clusters>['topics']
        >['partitions']['-']['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.clusters>['topics']
    >['partitions']['-']['reassignment']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.clusters>['topics']
          >['partitions']['-']['reassignment']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .partitions['-'].reassignment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNamePartitionsReassignment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.clusters>['topics']
        >['partitions']['-']['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.clusters>['topics']
        >['partitions']['-']['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.clusters>['topics']
              >['partitions']['-']['reassignment']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']
      >['partitions']['-']['reassignment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNamePartitionsReassignment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.clusters>['topics']
        >['partitions']['-']['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.clusters>['topics']
        >['partitions']['-']['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.clusters>['topics']
              >['partitions']['-']['reassignment']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.clusters>['topics']
      >['partitions']['-']['reassignment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/reassignment',
    params,
    params2,
    params3,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
    >['reassignment']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['reassignment']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .partitions(params3)
        .reassignment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['reassignment']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
      >['reassignment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['reassignment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['reassignment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['reassignment']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
      >['reassignment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/replicas',
    params,
    params2,
    params3,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
    >['replicas']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['replicas']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .partitions(params3)
        .replicas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['replicas']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
      >['replicas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
              >['replicas']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
      >['replicas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
  >[0],
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/replicas/{broker_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['replicas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['replicas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
            >['replicas']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey
    >
  >({
    queryKey: getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .partitions(params3)
        .replicas(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['replicas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['replicas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
                >['replicas']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['replicas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
          >['replicas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
                >['replicas']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
        >['replicas']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsConfigsQueryKey(
  params: Parameters<typeof client.clusters>[0],
) {
  return ['clusters', '/clusters/{cluster_id}/topics/-/configs', params] as const
}

export function getClustersClusterIdTopicsConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIdTopicsConfigsQueryKey>
  >({
    queryKey: getClustersClusterIdTopicsConfigsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .topics['-'].configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClustersClusterIdTopicsConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClustersClusterIdTopicsConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClustersClusterIdTopicsConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClustersClusterIdTopicsConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClustersClusterIdTopicsConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClustersClusterIdTopicsTopicNameRecordsMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/topics/{topic_name}/records', 'POST'] as const
}

export function getPostClustersClusterIdTopicsTopicNameRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdTopicsTopicNameRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        .records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdTopicsTopicNameRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']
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
  const mutationDefaults = getPostClustersClusterIdTopicsTopicNameRecordsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClustersClusterIdTopicsTopicNameRecordsBatchMutationKey() {
  return ['clusters', '/clusters/{cluster_id}/topics/{topic_name}/records:batch', 'POST'] as const
}

export function getPostClustersClusterIdTopicsTopicNameRecordsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersClusterIdTopicsTopicNameRecordsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .topics(params2)
        ['records:batch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersClusterIdTopicsTopicNameRecordsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['topics']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.clusters>['topics']>['records:batch']['post']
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
  const mutationDefaults = getPostClustersClusterIdTopicsTopicNameRecordsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
