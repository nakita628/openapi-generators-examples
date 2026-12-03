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

export function getInstancesKey() {
  return ['instances'] as const
}

export function getOrgStackRegionsKey() {
  return ['org-stack-regions'] as const
}

export function getOrgsKey() {
  return ['orgs'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getPluginsMarketplaceKey() {
  return ['plugins-marketplace'] as const
}

export function getStackRegionsKey() {
  return ['stack-regions'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getInstancesQueryKey(options?: Parameters<typeof client.instances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances', keyArgs] as const
}

export function getInstancesQueryOptions(options?: Parameters<typeof client.instances.get>[0]) {
  return {
    queryKey: getInstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInstances<
  TData = Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
          ReturnType<typeof getInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.instances.get({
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

export function getPostInstancesMutationKey() {
  return ['instances', '/instances', 'POST'] as const
}

export function getPostInstancesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.instances.post>[0]
      options: Parameters<typeof client.instances.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.instances.post>[0]
            options: Parameters<typeof client.instances.post>[1]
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
  const mutationDefaults = getPostInstancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstancesInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}', toValue(params), keyArgs] as const
}

export function getInstancesInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesInstanceIdMutationKey() {
  return ['instances', '/instances/{instanceId}', 'POST'] as const
}

export function getPostInstancesInstanceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instances>['post']>[0]
      options: Parameters<ReturnType<typeof client.instances>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.instances>['post']>[0]
            options: Parameters<ReturnType<typeof client.instances>['post']>[1]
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
  const mutationDefaults = getPostInstancesInstanceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteInstancesInstanceIdMutationKey() {
  return ['instances', '/instances/{instanceId}', 'DELETE'] as const
}

export function getDeleteInstancesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.instances>['delete']>[0]
      options: Parameters<ReturnType<typeof client.instances>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstancesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.instances>['delete']>[0]
            options: Parameters<ReturnType<typeof client.instances>['delete']>[1]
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
  const mutationDefaults = getDeleteInstancesInstanceIdMutationOptions<TError, TOnMutateResult>(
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

export function getInstancesInstanceIdPluginsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}/plugins', toValue(params), keyArgs] as const
}

export function getInstancesInstanceIdPluginsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesInstanceIdPluginsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .plugins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdPlugins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesInstanceIdPluginsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .plugins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesInstanceIdPluginsMutationKey() {
  return ['instances', '/instances/{instanceId}/plugins', 'POST'] as const
}

export function getPostInstancesInstanceIdPluginsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[0]
      options: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesInstanceIdPluginsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances(toValue(params)).plugins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesInstanceIdPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[0]
            options: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[1]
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
  const mutationDefaults = getPostInstancesInstanceIdPluginsMutationOptions<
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

export function getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['plugins']>[0]>,
) {
  return [
    'instances',
    '/instances/{instanceId}/plugins/{pluginSlugOrId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesInstanceIdPluginsPluginSlugOrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['plugins']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .plugins(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdPluginsPluginSlugOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['plugins']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .plugins(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesInstanceIdPluginsPluginSlugOrIdMutationKey() {
  return ['instances', '/instances/{instanceId}/plugins/{pluginSlugOrId}', 'POST'] as const
}

export function getPostInstancesInstanceIdPluginsPluginSlugOrIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['plugins']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesInstanceIdPluginsPluginSlugOrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .plugins(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['plugins']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.instances>['plugins']>['post']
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
  const mutationDefaults = getPostInstancesInstanceIdPluginsPluginSlugOrIdMutationOptions<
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

export function getDeleteInstancesInstanceIdPluginsPluginSlugOrIdMutationKey() {
  return ['instances', '/instances/{instanceId}/plugins/{pluginSlugOrId}', 'DELETE'] as const
}

export function getDeleteInstancesInstanceIdPluginsPluginSlugOrIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['plugins']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancesInstanceIdPluginsPluginSlugOrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .plugins(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['plugins']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']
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
  const mutationDefaults = getDeleteInstancesInstanceIdPluginsPluginSlugOrIdMutationOptions<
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

export function getInstancesInstanceIdReadinessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
) {
  return ['instances', '/instances/{instanceId}/readiness', toValue(params)] as const
}

export function getInstancesInstanceIdReadinessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['readiness']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesInstanceIdReadinessQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .readiness.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdReadiness<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdReadinessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['readiness']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesInstanceIdReadinessQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .readiness.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgStackRegionsQueryKey(
  options?: Parameters<(typeof client)['org-stack-regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org-stack-regions', '/org-stack-regions', keyArgs] as const
}

export function getOrgStackRegionsQueryOptions(
  options?: Parameters<(typeof client)['org-stack-regions']['get']>[0],
) {
  return {
    queryKey: getOrgStackRegionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['org-stack-regions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrgStackRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgStackRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['org-stack-regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrgStackRegionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['org-stack-regions'].get({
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

export function getOrgsOrgSlugOrIdBilledUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{orgSlugOrId}/billed-usage', toValue(params), keyArgs] as const
}

export function getOrgsOrgSlugOrIdBilledUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsOrgSlugOrIdBilledUsageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        ['billed-usage'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsOrgSlugOrIdBilledUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsOrgSlugOrIdBilledUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsOrgSlugOrIdBilledUsageQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          ['billed-usage'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
) {
  return ['orgs', '/orgs/{orgSlugOrId}/billed-usage-history', toValue(params)] as const
}

export function getOrgsOrgSlugOrIdBilledUsageHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['billed-usage-history']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        ['billed-usage-history'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsOrgSlugOrIdBilledUsageHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['billed-usage-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          ['billed-usage-history'].get({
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

export function getOrgsOrgSlugInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{orgSlug}/instances', toValue(params), keyArgs] as const
}

export function getOrgsOrgSlugInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsOrgSlugInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsOrgSlugInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsOrgSlugInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsOrgSlugInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgsSlugOrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
) {
  return ['orgs', '/orgs/{slugOrId}', toValue(params)] as const
}

export function getOrgsSlugOrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsSlugOrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsSlugOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsSlugOrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsSlugOrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgsSlugOrIdCheckVisibilityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
) {
  return ['orgs', '/orgs/{slugOrId}/check-visibility', toValue(params)] as const
}

export function getOrgsSlugOrIdCheckVisibilityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['check-visibility']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsSlugOrIdCheckVisibilityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        ['check-visibility'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsSlugOrIdCheckVisibility<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsSlugOrIdCheckVisibilityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['check-visibility']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsSlugOrIdCheckVisibilityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          ['check-visibility'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgsSlugOrIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{slugOrId}/members', toValue(params), keyArgs] as const
}

export function getOrgsSlugOrIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsSlugOrIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsSlugOrIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsSlugOrIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsSlugOrIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgsSlugOrIdMembersMutationKey() {
  return ['orgs', '/orgs/{slugOrId}/members', 'POST'] as const
}

export function getPostOrgsSlugOrIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orgs>['members']['post']>[0]
      options: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsSlugOrIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(toValue(params)).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgsSlugOrIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orgs>['members']['post']>[0]
            options: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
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
  const mutationDefaults = getPostOrgsSlugOrIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getOrgsSlugOrIdMembersUsernameOrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
) {
  return [
    'orgs',
    '/orgs/{slugOrId}/members/{usernameOrId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgsSlugOrIdMembersUsernameOrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsSlugOrIdMembersUsernameOrIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsSlugOrIdMembersUsernameOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsSlugOrIdMembersUsernameOrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsSlugOrIdMembersUsernameOrIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgsSlugOrIdMembersUsernameOrIdMutationKey() {
  return ['orgs', '/orgs/{slugOrId}/members/{usernameOrId}', 'POST'] as const
}

export function getPostOrgsSlugOrIdMembersUsernameOrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsSlugOrIdMembersUsernameOrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .members(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgsSlugOrIdMembersUsernameOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[1]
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
  const mutationDefaults = getPostOrgsSlugOrIdMembersUsernameOrIdMutationOptions<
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

export function getDeleteOrgsSlugOrIdMembersUsernameOrIdMutationKey() {
  return ['orgs', '/orgs/{slugOrId}/members/{usernameOrId}', 'DELETE'] as const
}

export function getDeleteOrgsSlugOrIdMembersUsernameOrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgsSlugOrIdMembersUsernameOrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgsSlugOrIdMembersUsernameOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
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
  const mutationDefaults = getDeleteOrgsSlugOrIdMembersUsernameOrIdMutationOptions<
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

export function getOrgsSlugOrIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
) {
  return ['orgs', '/orgs/{slugOrId}/settings', toValue(params)] as const
}

export function getOrgsSlugOrIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsSlugOrIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsSlugOrIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsSlugOrIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsSlugOrIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgsSlugOrIdSettingsMutationKey() {
  return ['orgs', '/orgs/{slugOrId}/settings', 'POST'] as const
}

export function getPostOrgsSlugOrIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[0]
      options: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsSlugOrIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(toValue(params)).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgsSlugOrIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[0]
            options: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[1]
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
  const mutationDefaults = getPostOrgsSlugOrIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getPostPluginsMarketplaceLicensesRenewMutationKey() {
  return ['plugins-marketplace', '/plugins-marketplace/licenses/renew', 'POST'] as const
}

export function getPostPluginsMarketplaceLicensesRenewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[0]
      options: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPluginsMarketplaceLicensesRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['plugins-marketplace'].licenses.renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPluginsMarketplaceLicensesRenew<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[0]
            options: Parameters<
              (typeof client)['plugins-marketplace']['licenses']['renew']['post']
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
  const mutationDefaults = getPostPluginsMarketplaceLicensesRenewMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPluginsSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins/{slug}', toValue(params), keyArgs] as const
}

export function getPluginsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  return {
    queryKey: computed(() => getPluginsSlugQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plugins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPluginsSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPluginsSlugQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plugins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStackRegionsQueryKey(
  options?: Parameters<(typeof client)['stack-regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stack-regions', '/stack-regions', keyArgs] as const
}

export function getStackRegionsQueryOptions(
  options?: Parameters<(typeof client)['stack-regions']['get']>[0],
) {
  return {
    queryKey: getStackRegionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['stack-regions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStackRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStackRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stack-regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStackRegionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['stack-regions'].get({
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

export function getStackRegionsClosestQueryKey(
  options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stack-regions', '/stack-regions/closest', keyArgs] as const
}

export function getStackRegionsClosestQueryOptions(
  options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0],
) {
  return {
    queryKey: getStackRegionsClosestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['stack-regions'].closest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStackRegionsClosest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStackRegionsClosestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStackRegionsClosestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['stack-regions'].closest.get({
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

export function getV1AccesspoliciesQueryKey(
  options: Parameters<typeof client.v1.accesspolicies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies', keyArgs] as const
}

export function getV1AccesspoliciesQueryOptions(
  options: Parameters<typeof client.v1.accesspolicies.get>[0],
) {
  return {
    queryKey: getV1AccesspoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accesspolicies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Accesspolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accesspolicies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accesspolicies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.accesspolicies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccesspoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.accesspolicies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccesspoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accesspolicies.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccesspoliciesMutationKey() {
  return ['v1', '/v1/accesspolicies', 'POST'] as const
}

export function getPostV1AccesspoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.accesspolicies.post>[0]
      options: Parameters<typeof client.v1.accesspolicies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccesspoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accesspolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Accesspolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accesspolicies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.accesspolicies.post>[0]
            options: Parameters<typeof client.v1.accesspolicies.post>[1]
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
  const mutationDefaults = getPostV1AccesspoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccesspoliciesConfigQueryKey(
  options: Parameters<typeof client.v1.accesspolicies.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies/config', keyArgs] as const
}

export function getV1AccesspoliciesConfigQueryOptions(
  options: Parameters<typeof client.v1.accesspolicies.config.get>[0],
) {
  return {
    queryKey: getV1AccesspoliciesConfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accesspolicies.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccesspoliciesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccesspoliciesConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.accesspolicies.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccesspoliciesConfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accesspolicies.config.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccesspoliciesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accesspolicies>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies/{id}', toValue(params), keyArgs] as const
}

export function getV1AccesspoliciesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accesspolicies>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccesspoliciesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accesspolicies(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccesspoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accesspolicies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccesspoliciesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccesspoliciesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accesspolicies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccesspoliciesIdMutationKey() {
  return ['v1', '/v1/accesspolicies/{id}', 'POST'] as const
}

export function getPostV1AccesspoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accesspolicies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccesspoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accesspolicies(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accesspolicies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[1]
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
  const mutationDefaults = getPostV1AccesspoliciesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AccesspoliciesIdMutationKey() {
  return ['v1', '/v1/accesspolicies/{id}', 'DELETE'] as const
}

export function getDeleteV1AccesspoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accesspolicies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccesspoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accesspolicies(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accesspolicies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AccesspoliciesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1TokensQueryKey(options: Parameters<typeof client.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens', keyArgs] as const
}

export function getV1TokensQueryOptions(options: Parameters<typeof client.v1.tokens.get>[0]) {
  return {
    queryKey: getV1TokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tokens.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tokens.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TokensMutationKey() {
  return ['v1', '/v1/tokens', 'POST'] as const
}

export function getPostV1TokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.tokens.post>[0]
      options: Parameters<typeof client.v1.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.tokens.post>[0]
            options: Parameters<typeof client.v1.tokens.post>[1]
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
  const mutationDefaults = getPostV1TokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TokensIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens/{id}', toValue(params), keyArgs] as const
}

export function getV1TokensIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TokensIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tokens(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TokensIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TokensIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TokensIdMutationKey() {
  return ['v1', '/v1/tokens/{id}', 'POST'] as const
}

export function getPostV1TokensIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tokens>['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.tokens>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokens(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokensId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tokens>['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.tokens>['post']>[1]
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
  const mutationDefaults = getPostV1TokensIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TokensIdMutationKey() {
  return ['v1', '/v1/tokens/{id}', 'DELETE'] as const
}

export function getDeleteV1TokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokens(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TokensIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstancesInstanceIdConnectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
) {
  return ['instances', '/instances/{instanceId}/connections', toValue(params)] as const
}

export function getInstancesInstanceIdConnectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['connections']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesInstanceIdConnectionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesInstanceIdConnectionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .connections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StacksQueryKey(options: Parameters<typeof client.v1.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stacks', keyArgs] as const
}

export function getV1StacksQueryOptions(options: Parameters<typeof client.v1.stacks.get>[0]) {
  return {
    queryKey: getV1StacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stacks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Stacks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
          ReturnType<typeof getV1StacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.stacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stacks.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1StacksMutationKey() {
  return ['v1', '/v1/stacks', 'POST'] as const
}

export function getPostV1StacksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.stacks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.stacks.post>[0]
      options?: Parameters<typeof client.v1.stacks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1StacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.stacks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Stacks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stacks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.stacks.post>[0]
            options?: Parameters<typeof client.v1.stacks.post>[1]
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
  const mutationDefaults = getPostV1StacksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1StacksCheckUrlMutationKey() {
  return ['v1', '/v1/stacks/checkUrl', 'POST'] as const
}

export function getPostV1StacksCheckUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.stacks.checkUrl.post>[0]
      options?: Parameters<typeof client.v1.stacks.checkUrl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1StacksCheckUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.stacks.checkUrl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1StacksCheckUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.stacks.checkUrl.post>[0]
            options?: Parameters<typeof client.v1.stacks.checkUrl.post>[1]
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
  const mutationDefaults = getPostV1StacksCheckUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1StacksIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
) {
  return ['v1', '/v1/stacks/{idOrSlug}', toValue(params)] as const
}

export function getV1StacksIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stacks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StacksIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .stacks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StacksIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StacksIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StacksIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .stacks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1StacksIdOrSlugMutationKey() {
  return ['v1', '/v1/stacks/{idOrSlug}', 'POST'] as const
}

export function getPostV1StacksIdOrSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.stacks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.stacks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1StacksIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.stacks(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1StacksIdOrSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.stacks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.stacks>['post']>[1]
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
  const mutationDefaults = getPostV1StacksIdOrSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1StacksIdOrSlugMutationKey() {
  return ['v1', '/v1/stacks/{idOrSlug}', 'DELETE'] as const
}

export function getDeleteV1StacksIdOrSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1StacksIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.stacks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1StacksIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[1]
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
  const mutationDefaults = getDeleteV1StacksIdOrSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1StacksIdOrSlugConnectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
) {
  return ['v1', '/v1/stacks/{idOrSlug}/connections', toValue(params)] as const
}

export function getV1StacksIdOrSlugConnectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stacks>['connections']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StacksIdOrSlugConnectionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .stacks(toValue(params))
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StacksIdOrSlugConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StacksIdOrSlugConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stacks>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StacksIdOrSlugConnectionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .stacks(toValue(params))
          .connections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StacksIdOrSlugReadinessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
) {
  return ['v1', '/v1/stacks/{idOrSlug}/readiness', toValue(params)] as const
}

export function getV1StacksIdOrSlugReadinessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stacks>['readiness']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StacksIdOrSlugReadinessQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .stacks(toValue(params))
        .readiness.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StacksIdOrSlugReadiness<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StacksIdOrSlugReadinessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stacks>['readiness']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StacksIdOrSlugReadinessQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .stacks(toValue(params))
          .readiness.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesInstanceIdApiServiceaccountsMutationKey() {
  return ['instances', '/instances/{instanceId}/api/serviceaccounts', 'POST'] as const
}

export function getPostInstancesInstanceIdApiServiceaccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesInstanceIdApiServiceaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .api.serviceaccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesInstanceIdApiServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.instances>['api']['serviceaccounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.instances>['api']['serviceaccounts']['post']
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
  const mutationDefaults = getPostInstancesInstanceIdApiServiceaccountsMutationOptions<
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

export function getInstancesInstanceIdApiServiceaccountsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<
    ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/search',
    toValue(params),
    keyArgs,
  ] as const
}

export function getInstancesInstanceIdApiServiceaccountsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<
    ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInstancesInstanceIdApiServiceaccountsSearchQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .api.serviceaccounts.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdApiServiceaccountsSearch<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdApiServiceaccountsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesInstanceIdApiServiceaccountsSearchQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .api.serviceaccounts.search.get({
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

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
) {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .api.serviceaccounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdApiServiceaccountsServiceAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .api.serviceaccounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdMutationKey() {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}',
    'DELETE',
  ] as const
}

export function getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .api.serviceaccounts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstancesInstanceIdApiServiceaccountsServiceAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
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
    getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdMutationOptions<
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

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
) {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .api.serviceaccounts(toValue(params2))
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['api']['serviceaccounts']
                >['tokens']['get']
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
                  ReturnType<typeof client.instances>['api']['serviceaccounts']
                >['tokens']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .api.serviceaccounts(toValue(params2))
          .tokens.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensMutationKey() {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    'POST',
  ] as const
}

export function getPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.instances>['api']['serviceaccounts']
          >['tokens']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .api.serviceaccounts(toValue(params2))
        .tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['api']['serviceaccounts']
                >['tokens']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.instances>['api']['serviceaccounts']
              >['tokens']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.instances>['api']['serviceaccounts']
              >['tokens']['post']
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
    getPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensMutationOptions<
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

export function getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdMutationKey() {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens/{tokenId}',
    'DELETE',
  ] as const
}

export function getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .api.serviceaccounts(toValue(params2))
        .tokens(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.instances>['api']['serviceaccounts']
                  >['tokens']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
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
  const mutationDefaults =
    getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdMutationOptions<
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

export function getInstancesInstanceIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}/users', toValue(params), keyArgs] as const
}

export function getInstancesInstanceIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesInstanceIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesInstanceIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesInstanceIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesInstanceIdUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
