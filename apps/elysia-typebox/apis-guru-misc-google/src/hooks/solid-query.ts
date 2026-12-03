import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getPostV3AccountHotelsSetLiveOnGoogleMutationKey() {
  return ['v3', '/v3/{account}/hotels:setLiveOnGoogle', 'POST'] as const
}

export function getPostV3AccountHotelsSetLiveOnGoogleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3AccountHotelsSetLiveOnGoogleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params)['hotels:setLiveOnGoogle'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3AccountHotelsSetLiveOnGoogle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[1]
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
    const mutationDefaults = getPostV3AccountHotelsSetLiveOnGoogleMutationOptions<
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

export function getV3NameQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}', params, keyArgs] as const
}

export function getV3NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3NameQueryKey>
  >({
    queryKey: getV3NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'DELETE'] as const
}

export function getDeleteV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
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
    const mutationDefaults = getDeleteV3NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'PATCH'] as const
}

export function getPatchV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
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
    const mutationDefaults = getPatchV3NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3NameFreeBookingLinksReportViewsQueryQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/freeBookingLinksReportViews:query', params, keyArgs] as const
}

export function getV3NameFreeBookingLinksReportViewsQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3NameFreeBookingLinksReportViewsQueryQueryKey>
  >({
    queryKey: getV3NameFreeBookingLinksReportViewsQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        ['freeBookingLinksReportViews:query'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV3NameFreeBookingLinksReportViewsQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3NameFreeBookingLinksReportViewsQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3NameFreeBookingLinksReportViewsQueryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV3NameParticipationReportViewsQueryQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/participationReportViews:query', params, keyArgs] as const
}

export function getV3NameParticipationReportViewsQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3NameParticipationReportViewsQueryQueryKey>
  >({
    queryKey: getV3NameParticipationReportViewsQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        ['participationReportViews:query'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3NameParticipationReportViewsQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3NameParticipationReportViewsQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3NameParticipationReportViewsQueryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3NamePropertyPerformanceReportViewsQueryQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<
    ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/propertyPerformanceReportViews:query', params, keyArgs] as const
}

export function getV3NamePropertyPerformanceReportViewsQueryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<
    ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3NamePropertyPerformanceReportViewsQueryQueryKey>
  >({
    queryKey: getV3NamePropertyPerformanceReportViewsQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        ['propertyPerformanceReportViews:query'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV3NamePropertyPerformanceReportViewsQuery<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3NamePropertyPerformanceReportViewsQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3NamePropertyPerformanceReportViewsQueryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV3ParentAccountLinksQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/accountLinks', params] as const
}

export function getV3ParentAccountLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentAccountLinksQueryKey>
  >({
    queryKey: getV3ParentAccountLinksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .accountLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentAccountLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentAccountLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentAccountLinksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV3ParentAccountLinksMutationKey() {
  return ['v3', '/v3/{parent}/accountLinks', 'POST'] as const
}

export function getPostV3ParentAccountLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentAccountLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).accountLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3ParentAccountLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[1]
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
    const mutationDefaults = getPostV3ParentAccountLinksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3ParentBrandsQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/brands', params] as const
}

export function getV3ParentBrandsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentBrandsQueryKey>
  >({
    queryKey: getV3ParentBrandsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .brands.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentBrands<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentBrandsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3ParentBrandsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV3ParentBrandsMutationKey() {
  return ['v3', '/v3/{parent}/brands', 'POST'] as const
}

export function getPostV3ParentBrandsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['brands']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['brands']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentBrandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).brands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3ParentBrands<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['brands']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['brands']['post']>[1]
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
    const mutationDefaults = getPostV3ParentBrandsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3ParentHotelViewsQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/hotelViews', params, keyArgs] as const
}

export function getV3ParentHotelViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentHotelViewsQueryKey>
  >({
    queryKey: getV3ParentHotelViewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .hotelViews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentHotelViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentHotelViewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentHotelViewsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3ParentHotelViewsSummarizeQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/hotelViews:summarize', params] as const
}

export function getV3ParentHotelViewsSummarizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentHotelViewsSummarizeQueryKey>
  >({
    queryKey: getV3ParentHotelViewsSummarizeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        ['hotelViews:summarize'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentHotelViewsSummarize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentHotelViewsSummarizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentHotelViewsSummarizeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3ParentIconsQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/icons', params] as const
}

export function getV3ParentIconsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentIconsQueryKey>
  >({
    queryKey: getV3ParentIconsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .icons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentIcons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentIconsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3ParentIconsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV3ParentIconsMutationKey() {
  return ['v3', '/v3/{parent}/icons', 'POST'] as const
}

export function getPostV3ParentIconsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['icons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['icons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentIconsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).icons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3ParentIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['icons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['icons']['post']>[1]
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
    const mutationDefaults = getPostV3ParentIconsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV3ParentListingsVerifyMutationKey() {
  return ['v3', '/v3/{parent}/listings:verify', 'POST'] as const
}

export function getPostV3ParentListingsVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentListingsVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params)['listings:verify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3ParentListingsVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[1]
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
    const mutationDefaults = getPostV3ParentListingsVerifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3ParentPriceAccuracyViewsQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/priceAccuracyViews', params] as const
}

export function getV3ParentPriceAccuracyViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentPriceAccuracyViewsQueryKey>
  >({
    queryKey: getV3ParentPriceAccuracyViewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .priceAccuracyViews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentPriceAccuracyViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentPriceAccuracyViewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentPriceAccuracyViewsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3ParentPriceAccuracyViewsSummarizeQueryKey(
  params: Parameters<typeof client.v3>[0],
) {
  return ['v3', '/v3/{parent}/priceAccuracyViews:summarize', params] as const
}

export function getV3ParentPriceAccuracyViewsSummarizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentPriceAccuracyViewsSummarizeQueryKey>
  >({
    queryKey: getV3ParentPriceAccuracyViewsSummarizeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        ['priceAccuracyViews:summarize'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentPriceAccuracyViewsSummarize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentPriceAccuracyViewsSummarizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentPriceAccuracyViewsSummarizeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3ParentPriceCoverageViewsQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/priceCoverageViews', params] as const
}

export function getV3ParentPriceCoverageViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentPriceCoverageViewsQueryKey>
  >({
    queryKey: getV3ParentPriceCoverageViewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .priceCoverageViews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentPriceCoverageViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentPriceCoverageViewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentPriceCoverageViewsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3ParentPriceCoverageViewsLatestQueryKey(
  params: Parameters<typeof client.v3>[0],
) {
  return ['v3', '/v3/{parent}/priceCoverageViews:latest', params] as const
}

export function getV3ParentPriceCoverageViewsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentPriceCoverageViewsLatestQueryKey>
  >({
    queryKey: getV3ParentPriceCoverageViewsLatestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        ['priceCoverageViews:latest'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentPriceCoverageViewsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentPriceCoverageViewsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentPriceCoverageViewsLatestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3ParentReconciliationReportsQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/reconciliationReports', params, keyArgs] as const
}

export function getV3ParentReconciliationReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentReconciliationReportsQueryKey>
  >({
    queryKey: getV3ParentReconciliationReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .reconciliationReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentReconciliationReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentReconciliationReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3ParentReconciliationReportsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV3ParentReconciliationReportsMutationKey() {
  return ['v3', '/v3/{parent}/reconciliationReports', 'POST'] as const
}

export function getPostV3ParentReconciliationReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentReconciliationReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).reconciliationReports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3ParentReconciliationReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[1]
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
    const mutationDefaults = getPostV3ParentReconciliationReportsMutationOptions<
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

export function getPostV3ParentReconciliationReportsValidateMutationKey() {
  return ['v3', '/v3/{parent}/reconciliationReports:validate', 'POST'] as const
}

export function getPostV3ParentReconciliationReportsValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v3>['reconciliationReports:validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentReconciliationReportsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3(params)
        ['reconciliationReports:validate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3ParentReconciliationReportsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v3>['reconciliationReports:validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v3>['reconciliationReports:validate']['post']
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
    const mutationDefaults = getPostV3ParentReconciliationReportsValidateMutationOptions<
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
