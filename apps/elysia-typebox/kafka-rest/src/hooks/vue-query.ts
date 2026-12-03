import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getClustersKey() {
  return ['clusters'] as const
}

export function getClustersQueryKey() {
  return ['clusters', '/clusters'] as const
}

export function getClustersQueryOptions(options?: Parameters<typeof client.clusters.get>[0]) {
  return {
    queryKey: getClustersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClusters<
  TData = Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
          ReturnType<typeof getClustersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClustersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clusters.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{cluster_id}', toValue(params)] as const
}

export function getClustersClusterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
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
      const { data, error } = await client
        .clusters(toValue(params))
        ['acls:batch'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['acls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{cluster_id}/acls', toValue(params), keyArgs] as const
}

export function getClustersClusterIdAclsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['acls']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdAclsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .acls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['acls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdAclsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdAclsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .acls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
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
      const { data, error } = await client.clusters(toValue(params)).acls.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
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
      const { data, error } = await client.clusters(toValue(params)).acls.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{cluster_id}/broker-configs', toValue(params)] as const
}

export function getClustersClusterIdBrokerConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['broker-configs']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdBrokerConfigsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['broker-configs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['broker-configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdBrokerConfigsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdBrokerConfigsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['broker-configs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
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
        .clusters(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/broker-configs/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdBrokerConfigsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdBrokerConfigsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['broker-configs'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['broker-configs']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdBrokerConfigsNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdBrokerConfigsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['broker-configs'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0]>,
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
        .clusters(toValue(params))
        ['broker-configs'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0]>,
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
        .clusters(toValue(params))
        ['broker-configs'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['broker-configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getClustersClusterIdBrokersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{cluster_id}/brokers', toValue(params)] as const
}

export function getClustersClusterIdBrokersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['brokers']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdBrokersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .brokers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['brokers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdBrokersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdBrokersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .brokers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersBrokerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdBrokersBrokerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdBrokersBrokerIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .brokers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdBrokersBrokerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdBrokersBrokerIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .brokers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{cluster_id}/brokers/-/configs', toValue(params)] as const
}

export function getClustersClusterIdBrokersConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdBrokersConfigsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .brokers['-'].configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.clusters>['brokers']['-']['configs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdBrokersConfigsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdBrokersConfigsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .brokers['-'].configs.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdBrokersBrokerIdConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}/configs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdBrokersBrokerIdConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdBrokersBrokerIdConfigsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .brokers(toValue(params2))
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdBrokersBrokerIdConfigsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .brokers(toValue(params2))
          .configs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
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
        .clusters(toValue(params))
        .brokers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}/configs/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getClustersClusterIdBrokersBrokerIdConfigsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .brokers(toValue(params2))
        .configs(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdBrokersBrokerIdConfigsNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .brokers(toValue(params2))
          .configs(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0]
  >,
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
        .clusters(toValue(params))
        .brokers(toValue(params2))
        .configs(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']
              >['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0]
  >,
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
        .clusters(toValue(params))
        .brokers(toValue(params2))
        .configs(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['brokers']>['configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/brokers/{broker_id}/partition-replicas',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['brokers']>['partition-replicas']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .brokers(toValue(params2))
        ['partition-replicas'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['brokers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.clusters>['brokers']
                >['partition-replicas']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.clusters>['brokers']
                >['partition-replicas']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdBrokersBrokerIdPartitionReplicasQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .brokers(toValue(params2))
          ['partition-replicas'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{cluster_id}/consumer-groups', toValue(params)] as const
}

export function getClustersClusterIdConsumerGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['consumer-groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdConsumerGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdConsumerGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdConsumerGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        .consumers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.clusters>['consumer-groups']
                >['consumers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.clusters>['consumer-groups']
                >['consumers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          .consumers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lag-summary',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lag-summary']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        ['lag-summary'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          ['lag-summary'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lags',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        .lags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdLagsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          .lags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
      >['partitions']
    >[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lags/{topic_name}/partitions/{partition_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
      >['partitions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
      >['partitions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        .lags(toValue(params3))
        .partitions(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['lags']
      >['partitions']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          .lags(toValue(params3))
          .partitions(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        .consumers(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          .consumers(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}/assignments',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
    >['assignments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        .consumers(toValue(params3))
        .assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          .consumers(toValue(params3))
          .assignments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']
      >['partitions']
    >[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}/assignments/{topic_name}/partitions/{partition_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']
      >['partitions']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['consumer-groups'](toValue(params2))
        .consumers(toValue(params3))
        .assignments(toValue(params4))
        .partitions(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['consumer-groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
      >['assignments']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['consumer-groups']>['consumers']
        >['assignments']
      >['partitions']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['consumer-groups'](toValue(params2))
          .consumers(toValue(params3))
          .assignments(toValue(params4))
          .partitions(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{cluster_id}/topics', toValue(params)] as const
}

export function getClustersClusterIdTopicsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['topics']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdTopicsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['topics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdTopicsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdTopicsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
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
      const { data, error } = await client.clusters(toValue(params)).topics.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getClustersClusterIdTopicsTopicNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdTopicsTopicNameQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdTopicsTopicNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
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
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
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
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['topics']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/configs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdTopicsTopicNameConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdTopicsTopicNameConfigsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdTopicsTopicNameConfigsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .configs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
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
        .clusters(toValue(params))
        .topics(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/configs/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getClustersClusterIdTopicsTopicNameConfigsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNameConfigsNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .configs(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdTopicsTopicNameConfigsNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNameConfigsNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .configs(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0]
  >,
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
        .clusters(toValue(params))
        .topics(toValue(params2))
        .configs(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']
                >['put']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0]
  >,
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
        .clusters(toValue(params))
        .topics(toValue(params2))
        .configs(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
    >['offset']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .partitions(toValue(params3))
        .offset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .partitions(toValue(params3))
          .offset.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNamePartitionsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .partitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNamePartitionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .partitions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .partitions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNamePartitionsPartitionIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .partitions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsPartitionsReassignmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/-/partitions/-/reassignment',
    toValue(params),
  ] as const
}

export function getClustersClusterIdTopicsPartitionsReassignmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<
    ReturnType<typeof client.clusters>['topics']['-']['partitions']['-']['reassignment']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdTopicsPartitionsReassignmentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics['-'].partitions['-'].reassignment.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getClustersClusterIdTopicsPartitionsReassignmentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdTopicsPartitionsReassignmentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics['-'].partitions['-'].reassignment.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/-/reassignment',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.clusters>['topics']
    >['partitions']['-']['reassignment']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .partitions['-'].reassignment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNamePartitionsReassignmentQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .partitions['-'].reassignment.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/reassignment',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
    >['reassignment']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .partitions(toValue(params3))
        .reassignment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .partitions(toValue(params3))
          .reassignment.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/replicas',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']
    >['replicas']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .partitions(toValue(params3))
        .replicas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .partitions(toValue(params3))
          .replicas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
    >[0]
  >,
) {
  return [
    'clusters',
    '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/replicas/{broker_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics(toValue(params2))
        .partitions(toValue(params3))
        .replicas(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['topics']>['partitions']>['replicas']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics(toValue(params2))
          .partitions(toValue(params3))
          .replicas(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIdTopicsConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{cluster_id}/topics/-/configs', toValue(params)] as const
}

export function getClustersClusterIdTopicsConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIdTopicsConfigsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .topics['-'].configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.clusters>['topics']['-']['configs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIdTopicsConfigsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIdTopicsConfigsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .topics['-'].configs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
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
        .clusters(toValue(params))
        .topics(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['topics']>['records']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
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
        .clusters(toValue(params))
        .topics(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['topics']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
