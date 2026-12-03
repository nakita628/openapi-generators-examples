import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1betaNameQueryKey(params: Parameters<typeof client.v1beta>[0]) {
  return ['v1beta', '/v1beta/{name}', params] as const
}

export function getV1betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaNameQueryKey>
  >({
    queryKey: getV1betaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1betaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'DELETE'] as const
}

export function getDeleteV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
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
    const mutationDefaults = getDeleteV1betaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'PATCH'] as const
}

export function getPatchV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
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
    const mutationDefaults = getPatchV1betaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1betaNameOperationsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{name}/operations', params, keyArgs] as const
}

export function getV1betaNameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaNameOperationsQueryKey>
  >({
    queryKey: getV1betaNameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaNameOperationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['operations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaNameOperationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1betaParentWorkstationClustersQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstationClusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/workstationClusters', params, keyArgs] as const
}

export function getV1betaParentWorkstationClustersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstationClusters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentWorkstationClustersQueryKey>
  >({
    queryKey: getV1betaParentWorkstationClustersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .workstationClusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentWorkstationClusters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentWorkstationClustersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['workstationClusters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentWorkstationClustersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1betaParentWorkstationClustersMutationKey() {
  return ['v1beta', '/v1beta/{parent}/workstationClusters', 'POST'] as const
}

export function getPostV1betaParentWorkstationClustersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['workstationClusters']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['workstationClusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentWorkstationClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).workstationClusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaParentWorkstationClusters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationClusters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['workstationClusters']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['workstationClusters']['post']>[1]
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
    const mutationDefaults = getPostV1betaParentWorkstationClustersMutationOptions<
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

export function getV1betaParentWorkstationConfigsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/workstationConfigs', params, keyArgs] as const
}

export function getV1betaParentWorkstationConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentWorkstationConfigsQueryKey>
  >({
    queryKey: getV1betaParentWorkstationConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .workstationConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentWorkstationConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentWorkstationConfigsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentWorkstationConfigsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1betaParentWorkstationConfigsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/workstationConfigs', 'POST'] as const
}

export function getPostV1betaParentWorkstationConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentWorkstationConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).workstationConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaParentWorkstationConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs']['post']>[1]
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
    const mutationDefaults = getPostV1betaParentWorkstationConfigsMutationOptions<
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

export function getV1betaParentWorkstationConfigsListUsableQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/workstationConfigs:listUsable', params, keyArgs] as const
}

export function getV1betaParentWorkstationConfigsListUsableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentWorkstationConfigsListUsableQueryKey>
  >({
    queryKey: getV1betaParentWorkstationConfigsListUsableQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        ['workstationConfigs:listUsable'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentWorkstationConfigsListUsable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentWorkstationConfigsListUsableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta>['workstationConfigs:listUsable']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentWorkstationConfigsListUsableQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1betaParentWorkstationsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/workstations', params, keyArgs] as const
}

export function getV1betaParentWorkstationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentWorkstationsQueryKey>
  >({
    queryKey: getV1betaParentWorkstationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .workstations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentWorkstations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentWorkstationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['workstations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentWorkstationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1betaParentWorkstationsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/workstations', 'POST'] as const
}

export function getPostV1betaParentWorkstationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['workstations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['workstations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentWorkstationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).workstations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaParentWorkstations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['workstations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['workstations']['post']>[1]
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
    const mutationDefaults = getPostV1betaParentWorkstationsMutationOptions<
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

export function getV1betaParentWorkstationsListUsableQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/workstations:listUsable', params, keyArgs] as const
}

export function getV1betaParentWorkstationsListUsableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentWorkstationsListUsableQueryKey>
  >({
    queryKey: getV1betaParentWorkstationsListUsableQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        ['workstations:listUsable'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentWorkstationsListUsable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentWorkstationsListUsableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['workstations:listUsable']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentWorkstationsListUsableQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
