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

export function getJobtemplatesKey() {
  return ['jobtemplates'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getVirtualclustersKey() {
  return ['virtualclusters'] as const
}

export function getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0]>,
) {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .jobruns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVirtualclustersVirtualClusterIdJobrunsJobRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .virtualclusters(toValue(params))
          .jobruns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationKey() {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    'DELETE',
  ] as const
}

export function getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .jobruns(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualclustersVirtualClusterIdJobrunsJobRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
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
  const mutationDefaults = getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationOptions<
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

export function getJobtemplatesQueryKey(options?: Parameters<typeof client.jobtemplates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobtemplates', '/jobtemplates', keyArgs] as const
}

export function getJobtemplatesQueryOptions(
  options?: Parameters<typeof client.jobtemplates.get>[0],
) {
  return {
    queryKey: getJobtemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobtemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJobtemplates<
  TData = Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
          ReturnType<typeof getJobtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobtemplates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJobtemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobtemplates.get({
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

export function getPostJobtemplatesMutationKey() {
  return ['jobtemplates', '/jobtemplates', 'POST'] as const
}

export function getPostJobtemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobtemplates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobtemplates.post>[0]
      options?: Parameters<typeof client.jobtemplates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobtemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobtemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.jobtemplates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.jobtemplates.post>[0]
            options?: Parameters<typeof client.jobtemplates.post>[1]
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
  const mutationDefaults = getPostJobtemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVirtualclustersVirtualClusterIdEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints',
    toValue(params),
    keyArgs,
  ] as const
}

export function getVirtualclustersVirtualClusterIdEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualclustersVirtualClusterIdEndpointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVirtualclustersVirtualClusterIdEndpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualclustersVirtualClusterIdEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVirtualclustersVirtualClusterIdEndpointsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .virtualclusters(toValue(params))
          .endpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVirtualclustersVirtualClusterIdEndpointsMutationKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}/endpoints', 'POST'] as const
}

export function getPostVirtualclustersVirtualClusterIdEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualclustersVirtualClusterIdEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualclustersVirtualClusterIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[1]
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
  const mutationDefaults = getPostVirtualclustersVirtualClusterIdEndpointsMutationOptions<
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

export function getVirtualclustersQueryKey(
  options?: Parameters<typeof client.virtualclusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualclusters', '/virtualclusters', keyArgs] as const
}

export function getVirtualclustersQueryOptions(
  options?: Parameters<typeof client.virtualclusters.get>[0],
) {
  return {
    queryKey: getVirtualclustersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualclusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVirtualclusters<
  TData = Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
          ReturnType<typeof getVirtualclustersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.virtualclusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVirtualclustersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualclusters.get({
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

export function getPostVirtualclustersMutationKey() {
  return ['virtualclusters', '/virtualclusters', 'POST'] as const
}

export function getPostVirtualclustersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.virtualclusters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.virtualclusters.post>[0]
      options?: Parameters<typeof client.virtualclusters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualclustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualclusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualclusters<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.virtualclusters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.virtualclusters.post>[0]
            options?: Parameters<typeof client.virtualclusters.post>[1]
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
  const mutationDefaults = getPostVirtualclustersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobtemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.jobtemplates>[0]>,
) {
  return ['jobtemplates', '/jobtemplates/{templateId}', toValue(params)] as const
}

export function getJobtemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobtemplates>[0]>,
  options?: Parameters<ReturnType<typeof client.jobtemplates>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobtemplatesTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobtemplates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobtemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobtemplates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobtemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobtemplates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobtemplatesTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobtemplates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteJobtemplatesTemplateIdMutationKey() {
  return ['jobtemplates', '/jobtemplates/{templateId}', 'DELETE'] as const
}

export function getDeleteJobtemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobtemplates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJobtemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobtemplates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteJobtemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobtemplates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[1]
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
  const mutationDefaults = getDeleteJobtemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0]>,
) {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .endpoints(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVirtualclustersVirtualClusterIdEndpointsEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .virtualclusters(toValue(params))
          .endpoints(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationKey() {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    'DELETE',
  ] as const
}

export function getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .endpoints(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualclustersVirtualClusterIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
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
  const mutationDefaults =
    getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationOptions<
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

export function getVirtualclustersVirtualClusterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
) {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}', toValue(params)] as const
}

export function getVirtualclustersVirtualClusterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: Parameters<ReturnType<typeof client.virtualclusters>['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualclustersVirtualClusterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVirtualclustersVirtualClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualclustersVirtualClusterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualclusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVirtualclustersVirtualClusterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .virtualclusters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVirtualclustersVirtualClusterIdMutationKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}', 'DELETE'] as const
}

export function getDeleteVirtualclustersVirtualClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualclustersVirtualClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualclusters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualclustersVirtualClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[1]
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
  const mutationDefaults = getDeleteVirtualclustersVirtualClusterIdMutationOptions<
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

export function getVirtualclustersVirtualClusterIdJobrunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns',
    toValue(params),
    keyArgs,
  ] as const
}

export function getVirtualclustersVirtualClusterIdJobrunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualclustersVirtualClusterIdJobrunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .jobruns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVirtualclustersVirtualClusterIdJobruns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualclustersVirtualClusterIdJobrunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVirtualclustersVirtualClusterIdJobrunsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .virtualclusters(toValue(params))
          .jobruns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVirtualclustersVirtualClusterIdJobrunsMutationKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}/jobruns', 'POST'] as const
}

export function getPostVirtualclustersVirtualClusterIdJobrunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualclustersVirtualClusterIdJobrunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .virtualclusters(toValue(params))
        .jobruns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualclustersVirtualClusterIdJobruns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualclusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[1]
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
  const mutationDefaults = getPostVirtualclustersVirtualClusterIdJobrunsMutationOptions<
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
