import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1beta2Key() {
  return ['v1beta2'] as const
}

export function getV1beta2NameQueryKey(params: Parameters<typeof client.v1beta2>[0]) {
  return ['v1beta2', '/v1beta2/{name}', params] as const
}

export function getV1beta2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2NameQueryKey>
  >({
    queryKey: getV1beta2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1beta2NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1beta2NameMutationKey() {
  return ['v1beta2', '/v1beta2/{name}', 'DELETE'] as const
}

export function getDeleteV1beta2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1beta2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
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
    const mutationDefaults = getDeleteV1beta2NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1beta2NameMutationKey() {
  return ['v1beta2', '/v1beta2/{name}', 'PATCH'] as const
}

export function getPatchV1beta2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1beta2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta2>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['patch']>[1]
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
    const mutationDefaults = getPatchV1beta2NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1beta2NameLocationsQueryKey(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta2', '/v1beta2/{name}/locations', params, keyArgs] as const
}

export function getV1beta2NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2NameLocationsQueryKey>
  >({
    queryKey: getV1beta2NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['locations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2NameLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['locations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta2NameLocationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta2NameOperationsQueryKey(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta2', '/v1beta2/{name}/operations', params, keyArgs] as const
}

export function getV1beta2NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2NameOperationsQueryKey>
  >({
    queryKey: getV1beta2NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['operations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2NameOperationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['operations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta2NameOperationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta2ParentInstancesQueryKey(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta2', '/v1beta2/{parent}/instances', params, keyArgs] as const
}

export function getV1beta2ParentInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2ParentInstancesQueryKey>
  >({
    queryKey: getV1beta2ParentInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2ParentInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2ParentInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta2ParentInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1beta2ParentInstancesMutationKey() {
  return ['v1beta2', '/v1beta2/{parent}/instances', 'POST'] as const
}

export function getPostV1beta2ParentInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta2>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta2ParentInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(params).instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta2ParentInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['instances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta2>['instances']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['instances']['post']>[1]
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
    const mutationDefaults = getPostV1beta2ParentInstancesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
