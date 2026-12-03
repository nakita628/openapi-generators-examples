import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function usePostV3AccountHotelsSetLiveOnGoogle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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

export function useV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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

export function usePatchV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameFreeBookingLinksReportViewsQueryQueryKey>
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
      ...getV3NameFreeBookingLinksReportViewsQueryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3NameFreeBookingLinksReportViewsQuery<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameFreeBookingLinksReportViewsQueryQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV3NameFreeBookingLinksReportViewsQueryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameParticipationReportViewsQueryQueryKey>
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
      ...getV3NameParticipationReportViewsQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3NameParticipationReportViewsQuery<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameParticipationReportViewsQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3NameParticipationReportViewsQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3NamePropertyPerformanceReportViewsQueryQueryKey>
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
      ...getV3NamePropertyPerformanceReportViewsQueryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3NamePropertyPerformanceReportViewsQuery<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3NamePropertyPerformanceReportViewsQueryQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV3NamePropertyPerformanceReportViewsQueryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentAccountLinksQueryKey>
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
      ...getV3ParentAccountLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ParentAccountLinks<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentAccountLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ParentAccountLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostV3ParentAccountLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ParentBrandsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ParentBrands<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ParentBrandsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function usePostV3ParentBrands<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentHotelViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ParentHotelViewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ParentHotelViews<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentHotelViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ParentHotelViewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentHotelViewsSummarizeQueryKey>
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
      ...getV3ParentHotelViewsSummarizeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ParentHotelViewsSummarize<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentHotelViewsSummarizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ParentHotelViewsSummarizeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentIconsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ParentIconsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ParentIcons<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentIconsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ParentIconsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function usePostV3ParentIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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

export function usePostV3ParentListingsVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceAccuracyViewsQueryKey>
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
      ...getV3ParentPriceAccuracyViewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ParentPriceAccuracyViews<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceAccuracyViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ParentPriceAccuracyViewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceAccuracyViewsSummarizeQueryKey>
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
      ...getV3ParentPriceAccuracyViewsSummarizeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ParentPriceAccuracyViewsSummarize<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceAccuracyViewsSummarizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ParentPriceAccuracyViewsSummarizeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceCoverageViewsQueryKey>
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
      ...getV3ParentPriceCoverageViewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ParentPriceCoverageViews<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceCoverageViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ParentPriceCoverageViewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceCoverageViewsLatestQueryKey>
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
      ...getV3ParentPriceCoverageViewsLatestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ParentPriceCoverageViewsLatest<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentPriceCoverageViewsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ParentPriceCoverageViewsLatestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentReconciliationReportsQueryKey>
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
      ...getV3ParentReconciliationReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ParentReconciliationReports<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentReconciliationReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ParentReconciliationReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostV3ParentReconciliationReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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

export function usePostV3ParentReconciliationReportsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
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
