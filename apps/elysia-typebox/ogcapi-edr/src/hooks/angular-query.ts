import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getConformanceKey() {
  return ['conformance'] as const
}

export function getIndexQueryKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getConformanceQueryKey() {
  return ['conformance', '/conformance'] as const
}

export function getConformanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conformance.get>>['error'], null>,
>(options?: Parameters<typeof client.conformance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conformance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConformanceQueryKey>
  >({
    queryKey: getConformanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conformance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConformance<
  TData = Extract<Awaited<ReturnType<typeof client.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conformance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conformance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conformance.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConformanceQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collectionId}', params] as const
}

export function getCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getCollectionsCollectionIdPositionQueryKey(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['position']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/position', params, keyArgs] as const
}

export function getCollectionsCollectionIdPositionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['position']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdPositionQueryKey>
  >({
    queryKey: getCollectionsCollectionIdPositionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .position.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdPosition<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdPositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['position']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCollectionsCollectionIdPositionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdPositionMutationKey() {
  return ['collections', '/collections/{collectionId}/position', 'POST'] as const
}

export function getPostCollectionsCollectionIdPositionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['position']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['position']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).position.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdPosition<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['position']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['position']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdPositionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdRadiusQueryKey(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['radius']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/radius', params, keyArgs] as const
}

export function getCollectionsCollectionIdRadiusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['radius']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdRadiusQueryKey>
  >({
    queryKey: getCollectionsCollectionIdRadiusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .radius.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdRadius<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdRadiusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['radius']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCollectionsCollectionIdRadiusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdRadiusMutationKey() {
  return ['collections', '/collections/{collectionId}/radius', 'POST'] as const
}

export function getPostCollectionsCollectionIdRadiusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['radius']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['radius']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).radius.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdRadius<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['radius']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['radius']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdRadiusMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdAreaQueryKey(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['area']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/area', params, keyArgs] as const
}

export function getCollectionsCollectionIdAreaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['area']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdAreaQueryKey>
  >({
    queryKey: getCollectionsCollectionIdAreaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .area.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdAreaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['area']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCollectionsCollectionIdAreaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdAreaMutationKey() {
  return ['collections', '/collections/{collectionId}/area', 'POST'] as const
}

export function getPostCollectionsCollectionIdAreaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['area']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['area']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdAreaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).area.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdArea<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['area']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['area']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdAreaMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdCubeQueryKey(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['cube']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/cube', params, keyArgs] as const
}

export function getCollectionsCollectionIdCubeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['cube']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdCubeQueryKey>
  >({
    queryKey: getCollectionsCollectionIdCubeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .cube.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdCube<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdCubeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['cube']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCollectionsCollectionIdCubeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdCubeMutationKey() {
  return ['collections', '/collections/{collectionId}/cube', 'POST'] as const
}

export function getPostCollectionsCollectionIdCubeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['cube']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['cube']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCubeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).cube.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdCube<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['cube']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['cube']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdCubeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdTrajectoryQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collectionId}/trajectory', params] as const
}

export function getCollectionsCollectionIdTrajectoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['trajectory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdTrajectoryQueryKey>
  >({
    queryKey: getCollectionsCollectionIdTrajectoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .trajectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdTrajectory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdTrajectoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['trajectory']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdTrajectoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdTrajectoryMutationKey() {
  return ['collections', '/collections/{collectionId}/trajectory', 'POST'] as const
}

export function getPostCollectionsCollectionIdTrajectoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdTrajectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).trajectory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdTrajectory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdTrajectoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdCorridorQueryKey(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['corridor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/corridor', params, keyArgs] as const
}

export function getCollectionsCollectionIdCorridorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['corridor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdCorridorQueryKey>
  >({
    queryKey: getCollectionsCollectionIdCorridorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .corridor.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdCorridor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdCorridorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['corridor']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCollectionsCollectionIdCorridorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdCorridorMutationKey() {
  return ['collections', '/collections/{collectionId}/corridor', 'POST'] as const
}

export function getPostCollectionsCollectionIdCorridorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCorridorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).corridor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdCorridor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdCorridorMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdItemsQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collectionId}/items', params] as const
}

export function getCollectionsCollectionIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
  >({
    queryKey: getCollectionsCollectionIdItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdItemsMutationKey() {
  return ['collections', '/collections/{collectionId}/items', 'POST'] as const
}

export function getPostCollectionsCollectionIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['items']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdItemsItemIdQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['items']>[0],
) {
  return ['collections', '/collections/{collectionId}/items/{itemId}', params, params2] as const
}

export function getCollectionsCollectionIdItemsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdItemsItemIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdItemsItemIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdItemsItemIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdItemsItemIdMutationKey() {
  return ['collections', '/collections/{collectionId}/items/{itemId}', 'POST'] as const
}

export function getPostCollectionsCollectionIdItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).items(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdItemsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collectionId}/instances', params] as const
}

export function getCollectionsCollectionIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['instances']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/position',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .position.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdPosition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdPositionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/position',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .position.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/radius',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .radius.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdRadius<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdRadiusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/radius',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .radius.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdRadius<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/area',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .area.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdArea<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdAreaQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationKey() {
  return ['collections', '/collections/{collectionId}/instances/{instanceId}/area', 'POST'] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .area.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdArea<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/cube',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .cube.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdCube<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdCubeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationKey() {
  return ['collections', '/collections/{collectionId}/instances/{instanceId}/cube', 'POST'] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .cube.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdCube<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/trajectory',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .trajectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdTrajectory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/trajectory',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .trajectory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdTrajectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/corridor',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .corridor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdCorridor<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdCorridorQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/corridor',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .corridor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdCorridor<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdLocationsQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collectionId}/locations', params] as const
}

export function getCollectionsCollectionIdLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLocationsQueryKey>
  >({
    queryKey: getCollectionsCollectionIdLocationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['locations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLocationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdLocationsMutationKey() {
  return ['collections', '/collections/{collectionId}/locations', 'POST'] as const
}

export function getPostCollectionsCollectionIdLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['locations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['locations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['locations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['locations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdLocationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdLocationsLocationIdQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['locations']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/locations/{locationId}',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdLocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['locations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLocationsLocationIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdLocationsLocationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .locations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['locations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLocationsLocationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdLocationsLocationIdMutationKey() {
  return ['collections', '/collections/{collectionId}/locations/{locationId}', 'POST'] as const
}

export function getPostCollectionsCollectionIdLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['locations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .locations(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdLocationsLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['locations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.collections>['locations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['locations']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdLocationsLocationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdLocations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdLocationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdLocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
  >[0],
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .locations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .instances(params2)
        .locations(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['instances']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
