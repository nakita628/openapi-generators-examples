import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnalyzeLocationKey() {
  return ['analyze-location'] as const
}

export function getEntitiesKey() {
  return ['entities'] as const
}

export function getEntityFacetsKey() {
  return ['entity-facets'] as const
}

export function getLocationsKey() {
  return ['locations'] as const
}

export function getRefreshKey() {
  return ['refresh'] as const
}

export function getValidateEntityKey() {
  return ['validate-entity'] as const
}

export function getPostRefreshMutationKey() {
  return ['refresh', '/refresh', 'POST'] as const
}

export function getPostRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.refresh.post>[0]
      options?: Parameters<typeof client.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.refresh.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.refresh.post>[0]
            options?: Parameters<typeof client.refresh.post>[1]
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
    const mutationDefaults = getPostRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEntitiesQueryKey(options?: Parameters<typeof client.entities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities', keyArgs] as const
}

export function getEntitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesQueryKey>
  >({
    queryKey: getEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntities<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEntitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEntitiesByUidUidQueryKey(
  params: Parameters<(typeof client.entities)['by-uid']>[0],
) {
  return ['entities', '/entities/by-uid/{uid}', params] as const
}

export function getEntitiesByUidUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['by-uid']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['by-uid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesByUidUidQueryKey>
  >({
    queryKey: getEntitiesByUidUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['by-uid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntitiesByUidUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['by-uid']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntitiesByUidUidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['by-uid']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesByUidUidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteEntitiesByUidUidMutationKey() {
  return ['entities', '/entities/by-uid/{uid}', 'DELETE'] as const
}

export function getDeleteEntitiesByUidUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.entities)['by-uid']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.entities)['by-uid']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.entities)['by-uid']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEntitiesByUidUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities['by-uid'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEntitiesByUidUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.entities)['by-uid']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['by-uid']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.entities)['by-uid']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.entities)['by-uid']>['delete']>[1]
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
    const mutationDefaults = getDeleteEntitiesByUidUidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEntitiesByNameKindNamespaceNameQueryKey(
  params: Parameters<(typeof client.entities)['by-name']>[0],
  params2: Parameters<ReturnType<(typeof client.entities)['by-name']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>[0],
) {
  return [
    'entities',
    '/entities/by-name/{kind}/{namespace}/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getEntitiesByNameKindNamespaceNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['by-name']>[0],
  params2: Parameters<ReturnType<(typeof client.entities)['by-name']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesByNameKindNamespaceNameQueryKey>
  >({
    queryKey: getEntitiesByNameKindNamespaceNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['by-name'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntitiesByNameKindNamespaceName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['by-name']>[0],
  params2: () => Parameters<ReturnType<(typeof client.entities)['by-name']>>[0],
  params3: () => Parameters<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntitiesByNameKindNamespaceNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesByNameKindNamespaceNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEntitiesByNameKindNamespaceNameAncestryQueryKey(
  params: Parameters<(typeof client.entities)['by-name']>[0],
  params2: Parameters<ReturnType<(typeof client.entities)['by-name']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>[0],
) {
  return [
    'entities',
    '/entities/by-name/{kind}/{namespace}/{name}/ancestry',
    params,
    params2,
    params3,
  ] as const
}

export function getEntitiesByNameKindNamespaceNameAncestryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['ancestry']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['ancestry']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['by-name']>[0],
  params2: Parameters<ReturnType<(typeof client.entities)['by-name']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['ancestry']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['ancestry']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesByNameKindNamespaceNameAncestryQueryKey>
  >({
    queryKey: getEntitiesByNameKindNamespaceNameAncestryQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['by-name'](params)(params2)(
        params3,
      ).ancestry.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntitiesByNameKindNamespaceNameAncestry<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['ancestry']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['ancestry']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['by-name']>[0],
  params2: () => Parameters<ReturnType<(typeof client.entities)['by-name']>>[0],
  params3: () => Parameters<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.entities)['by-name']>>
                >['ancestry']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntitiesByNameKindNamespaceNameAncestryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.entities)['by-name']>>>['ancestry']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesByNameKindNamespaceNameAncestryQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostEntitiesByRefsMutationKey() {
  return ['entities', '/entities/by-refs', 'POST'] as const
}

export function getPostEntitiesByRefsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['by-refs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['by-refs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.entities)['by-refs']['post']>[0]
      options?: Parameters<(typeof client.entities)['by-refs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesByRefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities['by-refs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEntitiesByRefs<
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['by-refs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['by-refs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.entities)['by-refs']['post']>[0]
            options?: Parameters<(typeof client.entities)['by-refs']['post']>[1]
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
    const mutationDefaults = getPostEntitiesByRefsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEntitiesByQueryQueryKey(
  options?: Parameters<(typeof client.entities)['by-query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/by-query', keyArgs] as const
}

export function getEntitiesByQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['by-query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['by-query']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.entities)['by-query']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['by-query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesByQueryQueryKey>
  >({
    queryKey: getEntitiesByQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['by-query'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntitiesByQuery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['by-query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['by-query']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['by-query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntitiesByQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['by-query']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesByQueryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEntitiesByQueryMutationKey() {
  return ['entities', '/entities/by-query', 'POST'] as const
}

export function getPostEntitiesByQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['by-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['by-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.entities)['by-query']['post']>[0]
      options?: Parameters<(typeof client.entities)['by-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesByQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities['by-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEntitiesByQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['by-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['by-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.entities)['by-query']['post']>[0]
            options?: Parameters<(typeof client.entities)['by-query']['post']>[1]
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
    const mutationDefaults = getPostEntitiesByQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEntityFacetsQueryKey(
  options: Parameters<(typeof client)['entity-facets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entity-facets', '/entity-facets', keyArgs] as const
}

export function getEntityFacetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['entity-facets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['entity-facets']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['entity-facets']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['entity-facets']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntityFacetsQueryKey>
  >({
    queryKey: getEntityFacetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['entity-facets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntityFacets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['entity-facets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['entity-facets']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['entity-facets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntityFacetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['entity-facets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEntityFacetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEntityFacetsMutationKey() {
  return ['entity-facets', '/entity-facets', 'POST'] as const
}

export function getPostEntityFacetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['entity-facets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['entity-facets']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['entity-facets']['post']>[0]
      options?: Parameters<(typeof client)['entity-facets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntityFacetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['entity-facets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEntityFacets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['entity-facets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['entity-facets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['entity-facets']['post']>[0]
            options?: Parameters<(typeof client)['entity-facets']['post']>[1]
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
    const mutationDefaults = getPostEntityFacetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLocationsQueryKey() {
  return ['locations', '/locations'] as const
}

export function getLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsQueryKey>
  >({
    queryKey: getLocationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocations<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLocationsMutationKey() {
  return ['locations', '/locations', 'POST'] as const
}

export function getPostLocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.locations.post>[0]
      options?: Parameters<typeof client.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.locations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.locations.post>[0]
            options?: Parameters<typeof client.locations.post>[1]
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
    const mutationDefaults = getPostLocationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLocationsByQueryMutationKey() {
  return ['locations', '/locations/by-query', 'POST'] as const
}

export function getPostLocationsByQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.locations)['by-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.locations)['by-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.locations)['by-query']['post']>[0]
      options?: Parameters<(typeof client.locations)['by-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocationsByQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations['by-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLocationsByQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.locations)['by-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.locations)['by-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.locations)['by-query']['post']>[0]
            options?: Parameters<(typeof client.locations)['by-query']['post']>[1]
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
    const mutationDefaults = getPostLocationsByQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLocationsIdQueryKey(params: Parameters<typeof client.locations>[0]) {
  return ['locations', '/locations/{id}', params] as const
}

export function getLocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.locations>[0],
  options?: Parameters<ReturnType<typeof client.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsIdQueryKey>
  >({
    queryKey: getLocationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.locations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutLocationsIdMutationKey() {
  return ['locations', '/locations/{id}', 'PUT'] as const
}

export function getPutLocationsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.locations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.locations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLocationsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.locations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.locations>['put']>[1]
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
    const mutationDefaults = getPutLocationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLocationsIdMutationKey() {
  return ['locations', '/locations/{id}', 'DELETE'] as const
}

export function getDeleteLocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.locations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.locations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.locations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.locations>['delete']>[1]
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
    const mutationDefaults = getDeleteLocationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLocationsByEntityKindNamespaceNameQueryKey(
  params: Parameters<(typeof client.locations)['by-entity']>[0],
  params2: Parameters<ReturnType<(typeof client.locations)['by-entity']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>[0],
) {
  return [
    'locations',
    '/locations/by-entity/{kind}/{namespace}/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getLocationsByEntityKindNamespaceNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.locations)['by-entity']>[0],
  params2: Parameters<ReturnType<(typeof client.locations)['by-entity']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsByEntityKindNamespaceNameQueryKey>
  >({
    queryKey: getLocationsByEntityKindNamespaceNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locations['by-entity'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocationsByEntityKindNamespaceName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.locations)['by-entity']>[0],
  params2: () => Parameters<ReturnType<(typeof client.locations)['by-entity']>>[0],
  params3: () => Parameters<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocationsByEntityKindNamespaceNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.locations)['by-entity']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLocationsByEntityKindNamespaceNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAnalyzeLocationMutationKey() {
  return ['analyze-location', '/analyze-location', 'POST'] as const
}

export function getPostAnalyzeLocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['analyze-location']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['analyze-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['analyze-location']['post']>[0]
      options?: Parameters<(typeof client)['analyze-location']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyzeLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['analyze-location'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnalyzeLocation<
  TError = Exclude<Awaited<ReturnType<(typeof client)['analyze-location']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['analyze-location']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['analyze-location']['post']>[0]
            options?: Parameters<(typeof client)['analyze-location']['post']>[1]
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
    const mutationDefaults = getPostAnalyzeLocationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostValidateEntityMutationKey() {
  return ['validate-entity', '/validate-entity', 'POST'] as const
}

export function getPostValidateEntityMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['validate-entity']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['validate-entity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['validate-entity']['post']>[0]
      options?: Parameters<(typeof client)['validate-entity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['validate-entity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostValidateEntity<
  TError = Exclude<Awaited<ReturnType<(typeof client)['validate-entity']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['validate-entity']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['validate-entity']['post']>[0]
            options?: Parameters<(typeof client)['validate-entity']['post']>[1]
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
    const mutationDefaults = getPostValidateEntityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
