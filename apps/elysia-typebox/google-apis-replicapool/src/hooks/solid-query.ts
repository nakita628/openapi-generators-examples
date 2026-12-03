import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getProjectNameKey() {
  return ['{projectName}'] as const
}

export function getProjectNameZonesZonePoolsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{projectName}', '/{projectName}/zones/{zone}/pools', params, params2, keyArgs] as const
}

export function getProjectNameZonesZonePoolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectNameZonesZonePoolsQueryKey>
  >({
    queryKey: getProjectNameZonesZonePoolsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectNameZonesZonePools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectNameZonesZonePoolsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectNameZonesZonePoolsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectNameZonesZonePoolsMutationKey() {
  return ['{projectName}', '/{projectName}/zones/{zone}/pools', 'POST'] as const
}

export function getPostProjectNameZonesZonePoolsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectNameZonesZonePoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).zones(params2).pools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectNameZonesZonePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[1]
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
    const mutationDefaults = getPostProjectNameZonesZonePoolsMutationOptions<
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

export function getProjectNameZonesZonePoolsPoolNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
) {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectNameZonesZonePoolsPoolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectNameZonesZonePoolsPoolNameQueryKey>
  >({
    queryKey: getProjectNameZonesZonePoolsPoolNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectNameZonesZonePoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectNameZonesZonePoolsPoolNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectNameZonesZonePoolsPoolNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectNameZonesZonePoolsPoolNameMutationKey() {
  return ['{projectName}', '/{projectName}/zones/{zone}/pools/{poolName}', 'POST'] as const
}

export function getPostProjectNameZonesZonePoolsPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectNameZonesZonePoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).zones(params2).pools(params3).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectNameZonesZonePoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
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
    const mutationDefaults = getPostProjectNameZonesZonePoolsPoolNameMutationOptions<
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

export function getProjectNameZonesZonePoolsPoolNameReplicasQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectNameZonesZonePoolsPoolNameReplicasQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectNameZonesZonePoolsPoolNameReplicasQueryKey>
  >({
    queryKey: getProjectNameZonesZonePoolsPoolNameReplicasQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools(params3)
        .replicas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectNameZonesZonePoolsPoolNameReplicas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['zones']>['pools']
                >['replicas']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectNameZonesZonePoolsPoolNameReplicasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectNameZonesZonePoolsPoolNameReplicasQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
) {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameQueryKey>
  >({
    queryKey: getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools(params3)
        .replicas(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectNameZonesZonePoolsPoolNameReplicasReplicaName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameMutationKey() {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}',
    'POST',
  ] as const
}

export function getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools(params3)
        .replicas(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectNameZonesZonePoolsPoolNameReplicasReplicaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['post']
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
      getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartMutationKey() {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}/restart',
    'POST',
  ] as const
}

export function getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['restart']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['restart']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['restart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools(params3)
        .replicas(params4)
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
                >['restart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['restart']['post']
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
      getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProjectNameZonesZonePoolsPoolNameResizeMutationKey() {
  return ['{projectName}', '/{projectName}/zones/{zone}/pools/{poolName}/resize', 'POST'] as const
}

export function getPostProjectNameZonesZonePoolsPoolNameResizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectNameZonesZonePoolsPoolNameResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools(params3)
        .resize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectNameZonesZonePoolsPoolNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['zones']>['pools']
                >['resize']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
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
    const mutationDefaults = getPostProjectNameZonesZonePoolsPoolNameResizeMutationOptions<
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

export function getPostProjectNameZonesZonePoolsPoolNameUpdateTemplateMutationKey() {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/updateTemplate',
    'POST',
  ] as const
}

export function getPostProjectNameZonesZonePoolsPoolNameUpdateTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['zones']>['pools']
        >['updateTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['zones']>['pools']
          >['updateTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['zones']>['pools']
        >['updateTemplate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['zones']>['pools']
        >['updateTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectNameZonesZonePoolsPoolNameUpdateTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .zones(params2)
        .pools(params3)
        .updateTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectNameZonesZonePoolsPoolNameUpdateTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['zones']>['pools']
        >['updateTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['zones']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['zones']>['pools']
                >['updateTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['zones']>['pools']
              >['updateTemplate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['zones']>['pools']
              >['updateTemplate']['post']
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
    const mutationDefaults = getPostProjectNameZonesZonePoolsPoolNameUpdateTemplateMutationOptions<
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
