import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1NameQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}', params, keyArgs] as const
}

export function getV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameQueryKey>
  >({
    queryKey: getV1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PUT'] as const
}

export function getPutV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['put']>[1]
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
    const mutationDefaults = getPutV1NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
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
    const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function getPatchV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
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
    const mutationDefaults = getPatchV1NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1NameLocationsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}/locations', params, keyArgs] as const
}

export function getV1NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameLocationsQueryKey>
  >({
    queryKey: getV1NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['locations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1NameLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['locations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NameLocationsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1NameOperationsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}/operations', params, keyArgs] as const
}

export function getV1NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameOperationsQueryKey>
  >({
    queryKey: getV1NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['operations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1NameOperationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['operations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NameOperationsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1ParentActionsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/actions', params, keyArgs] as const
}

export function getV1ParentActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentActionsQueryKey>
  >({
    queryKey: getV1ParentActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentActionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1ParentAssetsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/assets', params, keyArgs] as const
}

export function getV1ParentAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentAssetsQueryKey>
  >({
    queryKey: getV1ParentAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['assets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentAssetsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ParentAssetsMutationKey() {
  return ['v1', '/v1/{parent}/assets', 'POST'] as const
}

export function getPostV1ParentAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['assets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['assets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['assets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['assets']['post']>[1]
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
    const mutationDefaults = getPostV1ParentAssetsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentAttributesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/attributes', params, keyArgs] as const
}

export function getV1ParentAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentAttributesQueryKey>
  >({
    queryKey: getV1ParentAttributesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['attributes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentAttributesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ParentAttributesMutationKey() {
  return ['v1', '/v1/{parent}/attributes', 'POST'] as const
}

export function getPostV1ParentAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['attributes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['attributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['attributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['attributes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['attributes']['post']>[1]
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
    const mutationDefaults = getPostV1ParentAttributesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentContentQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/content', params, keyArgs] as const
}

export function getV1ParentContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentContentQueryKey>
  >({
    queryKey: getV1ParentContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentContentQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ParentContentMutationKey() {
  return ['v1', '/v1/{parent}/content', 'POST'] as const
}

export function getPostV1ParentContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['content']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['content']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['content']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['content']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['content']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['content']['post']>[1]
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
    const mutationDefaults = getPostV1ParentContentMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentContentitemsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['contentitems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/contentitems', params, keyArgs] as const
}

export function getV1ParentContentitemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['contentitems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentContentitemsQueryKey>
  >({
    queryKey: getV1ParentContentitemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .contentitems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentContentitems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentContentitemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['contentitems']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentContentitemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ParentContentitemsMutationKey() {
  return ['v1', '/v1/{parent}/contentitems', 'POST'] as const
}

export function getPostV1ParentContentitemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['contentitems']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['contentitems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentContentitemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).contentitems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentContentitems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['contentitems']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['contentitems']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['contentitems']['post']>[1]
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
    const mutationDefaults = getPostV1ParentContentitemsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentDataAttributeBindingsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/dataAttributeBindings', params, keyArgs] as const
}

export function getV1ParentDataAttributeBindingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentDataAttributeBindingsQueryKey>
  >({
    queryKey: getV1ParentDataAttributeBindingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .dataAttributeBindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentDataAttributeBindings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentDataAttributeBindingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['dataAttributeBindings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentDataAttributeBindingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ParentDataAttributeBindingsMutationKey() {
  return ['v1', '/v1/{parent}/dataAttributeBindings', 'POST'] as const
}

export function getPostV1ParentDataAttributeBindingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDataAttributeBindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).dataAttributeBindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentDataAttributeBindings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['dataAttributeBindings']['post']>[1]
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
    const mutationDefaults = getPostV1ParentDataAttributeBindingsMutationOptions<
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

export function getV1ParentDataScansQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dataScans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/dataScans', params, keyArgs] as const
}

export function getV1ParentDataScansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dataScans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentDataScansQueryKey>
  >({
    queryKey: getV1ParentDataScansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .dataScans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentDataScans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentDataScansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['dataScans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentDataScansQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ParentDataScansMutationKey() {
  return ['v1', '/v1/{parent}/dataScans', 'POST'] as const
}

export function getPostV1ParentDataScansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['dataScans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['dataScans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDataScansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).dataScans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentDataScans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dataScans']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['dataScans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['dataScans']['post']>[1]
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
    const mutationDefaults = getPostV1ParentDataScansMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentDataTaxonomiesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dataTaxonomies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/dataTaxonomies', params, keyArgs] as const
}

export function getV1ParentDataTaxonomiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dataTaxonomies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentDataTaxonomiesQueryKey>
  >({
    queryKey: getV1ParentDataTaxonomiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .dataTaxonomies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentDataTaxonomies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentDataTaxonomiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['dataTaxonomies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentDataTaxonomiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ParentDataTaxonomiesMutationKey() {
  return ['v1', '/v1/{parent}/dataTaxonomies', 'POST'] as const
}

export function getPostV1ParentDataTaxonomiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['dataTaxonomies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['dataTaxonomies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDataTaxonomiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).dataTaxonomies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentDataTaxonomies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dataTaxonomies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['dataTaxonomies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['dataTaxonomies']['post']>[1]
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
    const mutationDefaults = getPostV1ParentDataTaxonomiesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentEntitiesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/entities', params, keyArgs] as const
}

export function getV1ParentEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['entities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentEntitiesQueryKey>
  >({
    queryKey: getV1ParentEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .entities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentEntitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['entities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentEntitiesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ParentEntitiesMutationKey() {
  return ['v1', '/v1/{parent}/entities', 'POST'] as const
}

export function getPostV1ParentEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['entities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['entities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['entities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['entities']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['entities']['post']>[1]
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
    const mutationDefaults = getPostV1ParentEntitiesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentEnvironmentsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/environments', params, keyArgs] as const
}

export function getV1ParentEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['environments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentEnvironmentsQueryKey>
  >({
    queryKey: getV1ParentEnvironmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentEnvironmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['environments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentEnvironmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ParentEnvironmentsMutationKey() {
  return ['v1', '/v1/{parent}/environments', 'POST'] as const
}

export function getPostV1ParentEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['environments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['environments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['environments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['environments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['environments']['post']>[1]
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
    const mutationDefaults = getPostV1ParentEnvironmentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentJobsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/jobs', params, keyArgs] as const
}

export function getV1ParentJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['jobs']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentJobsQueryKey>
  >({
    queryKey: getV1ParentJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['jobs']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentJobsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1ParentLakesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['lakes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/lakes', params, keyArgs] as const
}

export function getV1ParentLakesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['lakes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentLakesQueryKey>
  >({
    queryKey: getV1ParentLakesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .lakes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentLakes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentLakesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['lakes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentLakesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ParentLakesMutationKey() {
  return ['v1', '/v1/{parent}/lakes', 'POST'] as const
}

export function getPostV1ParentLakesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['lakes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['lakes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentLakesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).lakes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentLakes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['lakes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['lakes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['lakes']['post']>[1]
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
    const mutationDefaults = getPostV1ParentLakesMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentPartitionsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['partitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/partitions', params, keyArgs] as const
}

export function getV1ParentPartitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['partitions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentPartitionsQueryKey>
  >({
    queryKey: getV1ParentPartitionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .partitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentPartitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentPartitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['partitions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentPartitionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ParentPartitionsMutationKey() {
  return ['v1', '/v1/{parent}/partitions', 'POST'] as const
}

export function getPostV1ParentPartitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['partitions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['partitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentPartitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).partitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentPartitions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['partitions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['partitions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['partitions']['post']>[1]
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
    const mutationDefaults = getPostV1ParentPartitionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentSessionsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/sessions', params, keyArgs] as const
}

export function getV1ParentSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentSessionsQueryKey>
  >({
    queryKey: getV1ParentSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['sessions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentSessionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1ParentTasksQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/tasks', params, keyArgs] as const
}

export function getV1ParentTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentTasksQueryKey>
  >({
    queryKey: getV1ParentTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentTasksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ParentTasksMutationKey() {
  return ['v1', '/v1/{parent}/tasks', 'POST'] as const
}

export function getPostV1ParentTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['tasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['tasks']['post']>[1]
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
    const mutationDefaults = getPostV1ParentTasksMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ParentZonesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['zones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/zones', params, keyArgs] as const
}

export function getV1ParentZonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['zones']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentZonesQueryKey>
  >({
    queryKey: getV1ParentZonesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .zones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentZones<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentZonesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['zones']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ParentZonesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ParentZonesMutationKey() {
  return ['v1', '/v1/{parent}/zones', 'POST'] as const
}

export function getPostV1ParentZonesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['zones']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['zones']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).zones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentZones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['zones']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['zones']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['zones']['post']>[1]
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
    const mutationDefaults = getPostV1ParentZonesMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
