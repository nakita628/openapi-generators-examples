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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client
        .v3(toValue(params))
        ['hotels:setLiveOnGoogle'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3AccountHotelsSetLiveOnGoogle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3AccountHotelsSetLiveOnGoogleMutationOptions<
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

export function getV3NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}', toValue(params), keyArgs] as const
}

export function getV3NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'DELETE'] as const
}

export function getDeleteV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client.v3(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'PATCH'] as const
}

export function getPatchV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client.v3(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3NameFreeBookingLinksReportViewsQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/freeBookingLinksReportViews:query', toValue(params), keyArgs] as const
}

export function getV3NameFreeBookingLinksReportViewsQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3NameFreeBookingLinksReportViewsQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        ['freeBookingLinksReportViews:query'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV3NameFreeBookingLinksReportViewsQuery<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3NameFreeBookingLinksReportViewsQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV3NameFreeBookingLinksReportViewsQueryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          ['freeBookingLinksReportViews:query'].get({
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

export function getV3NameParticipationReportViewsQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/participationReportViews:query', toValue(params), keyArgs] as const
}

export function getV3NameParticipationReportViewsQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3NameParticipationReportViewsQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        ['participationReportViews:query'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3NameParticipationReportViewsQuery<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3NameParticipationReportViewsQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV3NameParticipationReportViewsQueryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          ['participationReportViews:query'].get({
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

export function getV3NamePropertyPerformanceReportViewsQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/{name}/propertyPerformanceReportViews:query',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV3NamePropertyPerformanceReportViewsQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV3NamePropertyPerformanceReportViewsQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        ['propertyPerformanceReportViews:query'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV3NamePropertyPerformanceReportViewsQuery<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3NamePropertyPerformanceReportViewsQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV3NamePropertyPerformanceReportViewsQueryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          ['propertyPerformanceReportViews:query'].get({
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

export function getV3ParentAccountLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/accountLinks', toValue(params)] as const
}

export function getV3ParentAccountLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentAccountLinksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .accountLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentAccountLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentAccountLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentAccountLinksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .accountLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client.v3(toValue(params)).accountLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentAccountLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ParentAccountLinksMutationOptions<TError, TOnMutateResult>(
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

export function getV3ParentBrandsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/brands', toValue(params)] as const
}

export function getV3ParentBrandsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentBrandsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .brands.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentBrands<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentBrandsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentBrandsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .brands.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client.v3(toValue(params)).brands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentBrands<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ParentBrandsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3ParentHotelViewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/hotelViews', toValue(params), keyArgs] as const
}

export function getV3ParentHotelViewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentHotelViewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .hotelViews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentHotelViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentHotelViewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentHotelViewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .hotelViews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ParentHotelViewsSummarizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/hotelViews:summarize', toValue(params)] as const
}

export function getV3ParentHotelViewsSummarizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentHotelViewsSummarizeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        ['hotelViews:summarize'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentHotelViewsSummarize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentHotelViewsSummarizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentHotelViewsSummarizeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          ['hotelViews:summarize'].get({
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

export function getV3ParentIconsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/icons', toValue(params)] as const
}

export function getV3ParentIconsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentIconsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .icons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentIcons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentIconsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentIconsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .icons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client.v3(toValue(params)).icons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ParentIconsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client
        .v3(toValue(params))
        ['listings:verify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentListingsVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ParentListingsVerifyMutationOptions<TError, TOnMutateResult>(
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

export function getV3ParentPriceAccuracyViewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/priceAccuracyViews', toValue(params)] as const
}

export function getV3ParentPriceAccuracyViewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentPriceAccuracyViewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .priceAccuracyViews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentPriceAccuracyViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentPriceAccuracyViewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentPriceAccuracyViewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .priceAccuracyViews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ParentPriceAccuracyViewsSummarizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/priceAccuracyViews:summarize', toValue(params)] as const
}

export function getV3ParentPriceAccuracyViewsSummarizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentPriceAccuracyViewsSummarizeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        ['priceAccuracyViews:summarize'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentPriceAccuracyViewsSummarize<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentPriceAccuracyViewsSummarizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentPriceAccuracyViewsSummarizeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          ['priceAccuracyViews:summarize'].get({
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

export function getV3ParentPriceCoverageViewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/priceCoverageViews', toValue(params)] as const
}

export function getV3ParentPriceCoverageViewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentPriceCoverageViewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .priceCoverageViews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentPriceCoverageViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentPriceCoverageViewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentPriceCoverageViewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .priceCoverageViews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ParentPriceCoverageViewsLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
) {
  return ['v3', '/v3/{parent}/priceCoverageViews:latest', toValue(params)] as const
}

export function getV3ParentPriceCoverageViewsLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentPriceCoverageViewsLatestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        ['priceCoverageViews:latest'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentPriceCoverageViewsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentPriceCoverageViewsLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentPriceCoverageViewsLatestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          ['priceCoverageViews:latest'].get({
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

export function getV3ParentReconciliationReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/reconciliationReports', toValue(params), keyArgs] as const
}

export function getV3ParentReconciliationReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentReconciliationReportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .reconciliationReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentReconciliationReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentReconciliationReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentReconciliationReportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .reconciliationReports.get({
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

export function getPostV3ParentReconciliationReportsMutationKey() {
  return ['v3', '/v3/{parent}/reconciliationReports', 'POST'] as const
}

export function getPostV3ParentReconciliationReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
      const { data, error } = await client
        .v3(toValue(params))
        .reconciliationReports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentReconciliationReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ParentReconciliationReportsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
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
        .v3(toValue(params))
        ['reconciliationReports:validate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentReconciliationReportsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ParentReconciliationReportsValidateMutationOptions<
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
