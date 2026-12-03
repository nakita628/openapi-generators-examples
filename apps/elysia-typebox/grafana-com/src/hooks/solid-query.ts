import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getInstancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(options?: Parameters<typeof client.instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesQueryKey>
  >({
    queryKey: getInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstances<
  TData = Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.instances.post>[0]
            options: Parameters<typeof client.instances.post>[1]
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
    const mutationDefaults = getPostInstancesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesInstanceIdQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}', params, keyArgs] as const
}

export function getInstancesInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdQueryKey>
  >({
    queryKey: getInstancesInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesInstanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostInstancesInstanceIdMutationKey() {
  return ['instances', '/instances/{instanceId}', 'POST'] as const
}

export function getPostInstancesInstanceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesInstanceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstancesInstanceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesInstanceIdPluginsQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}/plugins', params, keyArgs] as const
}

export function getInstancesInstanceIdPluginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdPluginsQueryKey>
  >({
    queryKey: getInstancesInstanceIdPluginsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .plugins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdPlugins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesInstanceIdPluginsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdPluginsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).plugins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesInstanceIdPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesInstanceIdPluginsMutationOptions<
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

export function getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
) {
  return ['instances', '/instances/{instanceId}/plugins/{pluginSlugOrId}', params, params2] as const
}

export function getInstancesInstanceIdPluginsPluginSlugOrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey>
  >({
    queryKey: getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .plugins(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdPluginsPluginSlugOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesInstanceIdPluginsPluginSlugOrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdPluginsPluginSlugOrIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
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
      const { data, error } = await client.instances(params).plugins(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesInstanceIdPluginsPluginSlugOrIdMutationOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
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
      const { data, error } = await client.instances(params).plugins(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstancesInstanceIdPluginsPluginSlugOrIdMutationOptions<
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

export function getInstancesInstanceIdReadinessQueryKey(
  params: Parameters<typeof client.instances>[0],
) {
  return ['instances', '/instances/{instanceId}/readiness', params] as const
}

export function getInstancesInstanceIdReadinessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['readiness']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdReadinessQueryKey>
  >({
    queryKey: getInstancesInstanceIdReadinessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .readiness.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdReadiness<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesInstanceIdReadinessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['readiness']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdReadinessQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrgStackRegionsQueryKey(
  options?: Parameters<(typeof client)['org-stack-regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org-stack-regions', '/org-stack-regions', keyArgs] as const
}

export function getOrgStackRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['org-stack-regions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgStackRegionsQueryKey>
  >({
    queryKey: getOrgStackRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['org-stack-regions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOrgStackRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgStackRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['org-stack-regions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrgStackRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOrgsOrgSlugOrIdBilledUsageQueryKey(
  params: Parameters<typeof client.orgs>[0],
  options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{orgSlugOrId}/billed-usage', params, keyArgs] as const
}

export function getOrgsOrgSlugOrIdBilledUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsOrgSlugOrIdBilledUsageQueryKey>
  >({
    queryKey: getOrgsOrgSlugOrIdBilledUsageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        ['billed-usage'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsOrgSlugOrIdBilledUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsOrgSlugOrIdBilledUsageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrgsOrgSlugOrIdBilledUsageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey(
  params: Parameters<typeof client.orgs>[0],
) {
  return ['orgs', '/orgs/{orgSlugOrId}/billed-usage-history', params] as const
}

export function getOrgsOrgSlugOrIdBilledUsageHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['billed-usage-history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey>
  >({
    queryKey: getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        ['billed-usage-history'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsOrgSlugOrIdBilledUsageHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsOrgSlugOrIdBilledUsageHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['billed-usage-history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrgsOrgSlugOrIdBilledUsageHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrgsOrgSlugInstancesQueryKey(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{orgSlug}/instances', params, keyArgs] as const
}

export function getOrgsOrgSlugInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsOrgSlugInstancesQueryKey>
  >({
    queryKey: getOrgsOrgSlugInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsOrgSlugInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsOrgSlugInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrgsOrgSlugInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrgsSlugOrIdQueryKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{slugOrId}', params] as const
}

export function getOrgsSlugOrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsSlugOrIdQueryKey>
  >({
    queryKey: getOrgsSlugOrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsSlugOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsSlugOrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrgsSlugOrIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOrgsSlugOrIdCheckVisibilityQueryKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{slugOrId}/check-visibility', params] as const
}

export function getOrgsSlugOrIdCheckVisibilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['check-visibility']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsSlugOrIdCheckVisibilityQueryKey>
  >({
    queryKey: getOrgsSlugOrIdCheckVisibilityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        ['check-visibility'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsSlugOrIdCheckVisibility<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsSlugOrIdCheckVisibilityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['check-visibility']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrgsSlugOrIdCheckVisibilityQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrgsSlugOrIdMembersQueryKey(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{slugOrId}/members', params, keyArgs] as const
}

export function getOrgsSlugOrIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsSlugOrIdMembersQueryKey>
  >({
    queryKey: getOrgsSlugOrIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsSlugOrIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsSlugOrIdMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrgsSlugOrIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.orgs>[0]) {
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
      const { data, error } = await client.orgs(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsSlugOrIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrgsSlugOrIdMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrgsSlugOrIdMembersUsernameOrIdQueryKey(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
) {
  return ['orgs', '/orgs/{slugOrId}/members/{usernameOrId}', params, params2] as const
}

export function getOrgsSlugOrIdMembersUsernameOrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsSlugOrIdMembersUsernameOrIdQueryKey>
  >({
    queryKey: getOrgsSlugOrIdMembersUsernameOrIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsSlugOrIdMembersUsernameOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orgs>[0],
  params2: () => Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsSlugOrIdMembersUsernameOrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrgsSlugOrIdMembersUsernameOrIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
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
      const { data, error } = await client.orgs(params).members(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsSlugOrIdMembersUsernameOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orgs>[0],
  params2: () => Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrgsSlugOrIdMembersUsernameOrIdMutationOptions<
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
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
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
      const { data, error } = await client.orgs(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrgsSlugOrIdMembersUsernameOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orgs>[0],
  params2: () => Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrgsSlugOrIdMembersUsernameOrIdMutationOptions<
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

export function getOrgsSlugOrIdSettingsQueryKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{slugOrId}/settings', params] as const
}

export function getOrgsSlugOrIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsSlugOrIdSettingsQueryKey>
  >({
    queryKey: getOrgsSlugOrIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrgsSlugOrIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrgsSlugOrIdSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrgsSlugOrIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.orgs>[0]) {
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
      const { data, error } = await client.orgs(params).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsSlugOrIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orgs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrgsSlugOrIdSettingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPluginsMarketplaceLicensesRenew<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPluginsMarketplaceLicensesRenewMutationOptions<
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

export function getPluginsSlugQueryKey(
  params: Parameters<typeof client.plugins>[0],
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins/{slug}', params, keyArgs] as const
}

export function getPluginsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsSlugQueryKey>
  >({
    queryKey: getPluginsSlugQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plugins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.plugins>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStackRegionsQueryKey(
  options?: Parameters<(typeof client)['stack-regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stack-regions', '/stack-regions', keyArgs] as const
}

export function getStackRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['stack-regions']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStackRegionsQueryKey>
  >({
    queryKey: getStackRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['stack-regions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStackRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStackRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stack-regions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStackRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStackRegionsClosestQueryKey(
  options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stack-regions', '/stack-regions/closest', keyArgs] as const
}

export function getStackRegionsClosestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStackRegionsClosestQueryKey>
  >({
    queryKey: getStackRegionsClosestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['stack-regions'].closest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStackRegionsClosest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStackRegionsClosestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStackRegionsClosestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1AccesspoliciesQueryKey(
  options: Parameters<typeof client.v1.accesspolicies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies', keyArgs] as const
}

export function getV1AccesspoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accesspolicies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>['error'], null>,
>(options: Parameters<typeof client.v1.accesspolicies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccesspoliciesQueryKey>
  >({
    queryKey: getV1AccesspoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.accesspolicies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Accesspolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accesspolicies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accesspolicies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1AccesspoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.accesspolicies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1AccesspoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostV1Accesspolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AccesspoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1AccesspoliciesConfigQueryKey(
  options: Parameters<typeof client.v1.accesspolicies.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies/config', keyArgs] as const
}

export function getV1AccesspoliciesConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>['error'], null>,
>(options: Parameters<typeof client.v1.accesspolicies.config.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccesspoliciesConfigQueryKey>
  >({
    queryKey: getV1AccesspoliciesConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.accesspolicies.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1AccesspoliciesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1AccesspoliciesConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.accesspolicies.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1AccesspoliciesConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1AccesspoliciesIdQueryKey(
  params: Parameters<typeof client.v1.accesspolicies>[0],
  options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies/{id}', params, keyArgs] as const
}

export function getV1AccesspoliciesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accesspolicies>[0],
  options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccesspoliciesIdQueryKey>
  >({
    queryKey: getV1AccesspoliciesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accesspolicies(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1AccesspoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.accesspolicies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1AccesspoliciesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1AccesspoliciesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.v1.accesspolicies>[0]) {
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
      const { data, error } = await client.v1.accesspolicies(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.accesspolicies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AccesspoliciesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.v1.accesspolicies>[0]) {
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
      const { data, error } = await client.v1.accesspolicies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.accesspolicies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1AccesspoliciesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1TokensQueryKey(options: Parameters<typeof client.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens', keyArgs] as const
}

export function getV1TokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(options: Parameters<typeof client.v1.tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TokensQueryKey>
  >({
    queryKey: getV1TokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tokens.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1TokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.tokens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1TokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.tokens.post>[0]
            options: Parameters<typeof client.v1.tokens.post>[1]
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
    const mutationDefaults = getPostV1TokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1TokensIdQueryKey(
  params: Parameters<typeof client.v1.tokens>[0],
  options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens/{id}', params, keyArgs] as const
}

export function getV1TokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TokensIdQueryKey>
  >({
    queryKey: getV1TokensIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tokens(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1TokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.tokens>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1TokensIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1TokensIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1TokensIdMutationKey() {
  return ['v1', '/v1/tokens/{id}', 'POST'] as const
}

export function getPostV1TokensIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tokens>[0]) {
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
      const { data, error } = await client.v1.tokens(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TokensId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.tokens>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1TokensIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.v1.tokens>[0]) {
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
      const { data, error } = await client.v1.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.tokens>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1TokensIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesInstanceIdConnectionsQueryKey(
  params: Parameters<typeof client.instances>[0],
) {
  return ['instances', '/instances/{instanceId}/connections', params] as const
}

export function getInstancesInstanceIdConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdConnectionsQueryKey>
  >({
    queryKey: getInstancesInstanceIdConnectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesInstanceIdConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['connections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdConnectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1StacksQueryKey(options: Parameters<typeof client.v1.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stacks', keyArgs] as const
}

export function getV1StacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.get>>['error'], null>,
>(options: Parameters<typeof client.v1.stacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1StacksQueryKey>
  >({
    queryKey: getV1StacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.stacks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Stacks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1StacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.stacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1StacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostV1Stacks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stacks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.stacks.post>[0]
            options?: Parameters<typeof client.v1.stacks.post>[1]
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
    const mutationDefaults = getPostV1StacksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostV1StacksCheckUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1StacksCheckUrlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1StacksIdOrSlugQueryKey(params: Parameters<typeof client.v1.stacks>[0]) {
  return ['v1', '/v1/stacks/{idOrSlug}', params] as const
}

export function getV1StacksIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: Parameters<ReturnType<typeof client.v1.stacks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StacksIdOrSlugQueryKey>
  >({
    queryKey: getV1StacksIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .stacks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1StacksIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1StacksIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stacks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1StacksIdOrSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1StacksIdOrSlugMutationKey() {
  return ['v1', '/v1/stacks/{idOrSlug}', 'POST'] as const
}

export function getPostV1StacksIdOrSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.stacks>[0]) {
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
      const { data, error } = await client.v1.stacks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1StacksIdOrSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1StacksIdOrSlugMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.v1.stacks>[0]) {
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
      const { data, error } = await client.v1.stacks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1StacksIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1StacksIdOrSlugMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1StacksIdOrSlugConnectionsQueryKey(
  params: Parameters<typeof client.v1.stacks>[0],
) {
  return ['v1', '/v1/stacks/{idOrSlug}/connections', params] as const
}

export function getV1StacksIdOrSlugConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: Parameters<ReturnType<typeof client.v1.stacks>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StacksIdOrSlugConnectionsQueryKey>
  >({
    queryKey: getV1StacksIdOrSlugConnectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .stacks(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1StacksIdOrSlugConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1StacksIdOrSlugConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stacks>['connections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1StacksIdOrSlugConnectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1StacksIdOrSlugReadinessQueryKey(
  params: Parameters<typeof client.v1.stacks>[0],
) {
  return ['v1', '/v1/stacks/{idOrSlug}/readiness', params] as const
}

export function getV1StacksIdOrSlugReadinessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: Parameters<ReturnType<typeof client.v1.stacks>['readiness']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StacksIdOrSlugReadinessQueryKey>
  >({
    queryKey: getV1StacksIdOrSlugReadinessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .stacks(params)
        .readiness.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1StacksIdOrSlugReadiness<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1StacksIdOrSlugReadinessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stacks>['readiness']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1StacksIdOrSlugReadinessQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).api.serviceaccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesInstanceIdApiServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesInstanceIdApiServiceaccountsMutationOptions<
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

export function getInstancesInstanceIdApiServiceaccountsSearchQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<
    ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/search',
    params,
    keyArgs,
  ] as const
}

export function getInstancesInstanceIdApiServiceaccountsSearchQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<
    ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdApiServiceaccountsSearchQueryKey>
  >({
    queryKey: getInstancesInstanceIdApiServiceaccountsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .api.serviceaccounts.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdApiServiceaccountsSearch<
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
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesInstanceIdApiServiceaccountsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdApiServiceaccountsSearchQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
) {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}',
    params,
    params2,
  ] as const
}

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey>
  >({
    queryKey: getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .api.serviceaccounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdApiServiceaccountsServiceAccountId<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdApiServiceaccountsServiceAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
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
        .instances(params)
        .api.serviceaccounts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancesInstanceIdApiServiceaccountsServiceAccountId<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdMutationOptions<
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

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
) {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    params,
    params2,
  ] as const
}

export function getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey>
  >({
    queryKey: getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .api.serviceaccounts(params2)
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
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
        .instances(params)
        .api.serviceaccounts(params2)
        .tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensMutationOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
  >[0],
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
        .instances(params)
        .api.serviceaccounts(params2)
        .tokens(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdMutationOptions<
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

export function getInstancesInstanceIdUsersQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}/users', params, keyArgs] as const
}

export function getInstancesInstanceIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesInstanceIdUsersQueryKey>
  >({
    queryKey: getInstancesInstanceIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesInstanceIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesInstanceIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesInstanceIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
